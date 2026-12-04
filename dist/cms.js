import { Ai as e, Di as t, Fi as n, Gi as r, I as i, Ki as a, Ln as o, Oi as s, R as c, Rn as l, Ur as ee, Yi as u, ai as te, ga as d, ki as ne, qi as re, qr as ie, ur as ae, xa as oe, y as f, ya as p } from "./src-DlodlvXL.js";
import { a as m, i as h, n as g } from "./Loading-DsPriS-4.js";
import { Fragment as se, computed as _, createBlock as v, createCommentVNode as y, createElementBlock as b, createElementVNode as x, createTextVNode as S, createVNode as C, defineComponent as w, inject as T, mergeProps as E, nextTick as D, normalizeClass as O, onBeforeUnmount as ce, onMounted as le, openBlock as k, provide as A, reactive as ue, ref as j, renderList as de, resolveDynamicComponent as M, toDisplayString as N, unref as P, vModelRadio as fe, vModelSelect as F, vModelText as pe, vShow as I, watch as L, withCtx as R, withDirectives as z, withKeys as B, withModifiers as me } from "vue";
//#region src/cms/runtime.ts
var V = Symbol("MmCms");
function H() {
	let e = T(V);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function he(e) {
	H().registerBeforeLeave?.(e);
}
//#endregion
//#region src/cms/site-transport.ts
function U(e, t, n) {
	let r = !0, i = n, a = () => {
		if (!r) throw Error("站点已切换，请重新操作");
	};
	function o(e, t) {
		if (a(), t && !i) throw Error("请选择已初始化的站点");
		if (i === null) throw Error("该站点尚未初始化内容空间");
		if (e.data instanceof FormData) {
			let t = new FormData();
			return e.data.forEach((e, n) => t.append(n, e)), i && t.set("space_id", i), {
				...e,
				data: t
			};
		}
		let n = { ...e.params };
		return i ? n.space_id = i : delete n.space_id, {
			...e,
			params: n
		};
	}
	function s(e, n, r) {
		if (a(), n.signal?.aborted) throw new DOMException("Aborted", "AbortError");
		let o = e?.cms_context;
		if (!o) {
			if (!r && i === void 0) throw Error("内容接口未返回站点信息，请刷新或更新服务");
			return e;
		}
		if (i !== void 0 && o.space_id !== i) throw Error("站点已切换，请重新操作");
		return i = o.space_id, t(o), e;
	}
	return {
		request: {
			get(t, n) {
				return e.request.get(o(t, !1), n).then((e) => s(e, t, !1));
			},
			post(t, n) {
				return e.request.post(o(t, !0), n).then((e) => s(e, t, !0));
			}
		},
		invalidate: () => {
			r = !1;
		}
	};
}
//#endregion
//#region src/cms/views/content/components/CategoryTreeName.vue?vue&type=script&setup=true&lang.ts
var W = ["aria-expanded", "aria-label"], G = {
	key: 1,
	class: "spacer",
	"aria-hidden": "true"
}, K = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(e) {
		return (t, n) => (k(), b("div", { class: O(["category-name", { child: e.child }]) }, [e.branch ? (k(), b("button", {
			key: 0,
			type: "button",
			"aria-expanded": e.expanded,
			"aria-label": (e.expanded ? "收起" : "展开") + e.name,
			onClick: n[0] ||= me((e) => t.$emit("toggle"), ["stop"])
		}, [C(P(g), {
			name: e.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, W)) : (k(), b("span", G)), x("span", null, N(e.name), 1)], 2));
	}
}), [["__scopeId", "data-v-dd16b37d"]]);
//#endregion
//#region src/cms/views/content/categoryTree.ts
async function q(e, t) {
	let n = await e(1, 100), r = [...n.lists];
	for (let i = 2; i <= Math.ceil(n.count / 100); i++) t.throwIfAborted(), r.push(...(await e(i, 100)).lists);
	return {
		rows: r,
		total: r.length
	};
}
function J(e) {
	let t = j(/* @__PURE__ */ new Set()), n = _(() => {
		let t = [], n = /* @__PURE__ */ new Map(), r = new Set(e.value.map((e) => e.id));
		for (let i of e.value) {
			let e = String(i.parent_id ?? "");
			!e || !r.has(e) ? t.push(i) : (n.has(e) || n.set(e, []), n.get(e).push(i));
		}
		return {
			roots: t,
			children: n
		};
	}), r = _(() => n.value.roots.flatMap((e) => [e, ...t.value.has(e.id) ? n.value.children.get(e.id) ?? [] : []])), i = _(() => n.value.children.size > 0 && [...n.value.children.keys()].every((e) => t.value.has(e)));
	function a(e) {
		t.value.has(e) ? t.value.delete(e) : t.value.add(e);
	}
	function o() {
		t.value = i.value ? /* @__PURE__ */ new Set() : new Set(n.value.children.keys());
	}
	return {
		visibleRows: r,
		expanded: t,
		groups: n,
		allExpanded: i,
		toggle: a,
		toggleAll: o
	};
}
//#endregion
//#region src/cms/views/content/cmsSources.ts
function ge() {
	return H().mode === "white_label" ? [] : [{
		key: "cms_source_name",
		dataIndex: "cms_source_name",
		title: "来源昵称",
		width: 160
	}, {
		key: "cms_source_type",
		dataIndex: "cms_source_type",
		title: "来源类型",
		width: 100
	}];
}
function Y(e, t) {
	let n = H().mode === "platform", r = ue(n ? [{
		key: "cms_source_type",
		label: "来源类型",
		type: "segmented",
		width: 200,
		defaultValue: "",
		options: [
			{
				label: "全部",
				value: ""
			},
			{
				label: "平台",
				value: "platform"
			},
			{
				label: "白标",
				value: "white_label"
			}
		]
	}, {
		key: "cms_tenant_id",
		label: "白标昵称",
		type: "select",
		width: 180,
		defaultValue: "",
		filterable: !0,
		placeholder: "搜索白标昵称",
		options: [{
			label: "全部白标",
			value: ""
		}]
	}] : []), i, a, o = !1, s = (e) => [String(e.cms_source_type || ""), String(e.cms_tenant_id || "")], c = (e, t) => e[0] === t[0] && e[1] === t[1], l = (e) => {
		for (let t of [
			"parent_id",
			"category_id",
			"scene_id",
			"issue_category_id"
		]) t in e && (e[t] = "");
	};
	async function ee() {
		if (o) return;
		a?.abort();
		let s = a = new AbortController(), c = n ? {
			cms_source_type: String(i?.value.cms_source_type || ""),
			cms_tenant_id: String(i?.value.cms_tenant_id || "")
		} : {};
		try {
			let n = await e(s.signal, c);
			if (o || s.signal.aborted) return;
			let a = r[1];
			a?.type === "select" && (a.options = [{
				label: "全部白标",
				value: ""
			}, ...n.cms_source_options || []], a.disabled = i?.value.cms_source_type === "platform"), t?.(n);
		} catch {
			!o && !s.signal.aborted && r[1]?.type === "select" && (r[1].disabled = !0);
		}
	}
	le(() => {
		if (n || t) return ee();
	}), ce(() => {
		o = !0, a?.abort();
	});
	function u(e) {
		if (!n) return e;
		let t = e.filters;
		i = t;
		let a = s(t.value), u = (e) => {
			let t = { ...e };
			return t.cms_source_type === "platform" && (t.cms_tenant_id = ""), c(a, s(t)) || l(t), t;
		}, te = (n = t.value) => {
			let r = u(n);
			a = s(r), e.query(r);
		}, d = (n) => {
			e.reset(n === void 0 ? void 0 : u(n)), a = s(t.value);
		};
		return L(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), L([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), ee(), D(() => {
				!o && !c(a, s(t.value)) && te();
			});
		}), {
			...e,
			query: te,
			reset: d,
			proTableBindings: _(() => ({
				...e.proTableBindings.value,
				onQuery: te,
				onReset: d
			}))
		};
	}
	return {
		fields: r,
		bindTable: u,
		loadMetadata: ee
	};
}
//#endregion
//#region src/cms/components/source-type-tag/index.vue
var _e = /* @__PURE__ */ w({
	__name: "index",
	props: { sourceType: { default: "merchant" } },
	setup(e) {
		let t = e, n = {
			merchant: "商户",
			white_label: "白标",
			platform: "平台"
		}, r = {
			merchant: "primary",
			white_label: "info",
			platform: "success"
		}, i = _(() => t.sourceType ? n[t.sourceType] : "-"), a = _(() => t.sourceType ? r[t.sourceType] : "default");
		return (e, t) => (k(), v(P(oe), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: R(() => [S(N(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function ve() {
	let e = H().request, t = "/cms/news", n = (n, r = {}) => e.get({
		url: `${t}/metadata`,
		params: r,
		signal: n
	}), r = (n, r, i) => e.get({
		url: `${t}/${n}`,
		params: r,
		signal: i
	}), i = (n, r, i) => e.get({
		url: `${t}/${n}/detail`,
		params: { id: r },
		signal: i
	}), a = (n, r) => e.post({
		url: `${t}/${n}/${r.id ? "edit" : "create"}`,
		params: r
	}, { isOpenRetry: !1 }), o = (n, r, i) => e.post({
		url: `${t}/${n}/delete`,
		params: {
			id: r,
			row_version: i
		}
	}, { isOpenRetry: !1 }), s = f(e, `${t}/upload`), c = [
		{
			label: "草稿",
			value: "draft"
		},
		{
			label: "定时发布",
			value: "scheduled"
		},
		{
			label: "已发布",
			value: "published"
		}
	];
	function l(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function ee(e) {
		if (e && typeof e == "object") {
			let t = e;
			return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
		}
		return "操作失败，请稍后重试";
	}
	return {
		getNewsMetadata: n,
		getNewsList: r,
		getNewsDetail: i,
		saveNews: a,
		deleteNews: o,
		uploadNewsCover: s,
		newsPublishStates: c,
		newsCategoryLabel: l,
		newsError: ee
	};
}
//#endregion
//#region src/cms/views/content/news/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var X = ["aria-checked", "disabled"], ye = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (k(), b("button", {
			type: "button",
			role: "switch",
			class: O(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, N(e.modelValue ? "已启用" : "已停用"), 1)], 10, X));
	}
}), [["__scopeId", "data-v-8b527db1"]]), be = { class: "news-categories" }, xe = ["aria-busy"], Z = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Se = { class: "taxonomy-editor__field" }, Ce = { class: "taxonomy-editor__row" }, Q = "分类", we = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { newsError: t, deleteNews: r, getNewsMetadata: i, getNewsList: a, getNewsDetail: s, saveNews: c } = ve(), { hasPermission: ie } = H(), { formatDateTime: ae } = H(), f = (e) => ie([`cms_news_category:${e}`]), h = j(), se = j(), w = Y(i, (e) => {
			h.value = e;
		}), T = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "分类ID",
				width: 220
			},
			{
				key: "parent_id",
				dataIndex: "parent_id",
				title: "父分类",
				width: 180,
				formatter: (e) => h.value?.categories.find((t) => t.id === e)?.name || "一级分类"
			},
			{
				key: "news_count",
				dataIndex: "news_count",
				title: "新闻数量",
				width: 100
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 80
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 100
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 150
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: ae
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], D = [
			...w.fields,
			{
				key: "code",
				label: "分类ID",
				type: "keyword",
				width: 200,
				placeholder: "分类ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "分类名称",
				type: "keyword",
				width: 200,
				placeholder: "分类名称",
				defaultValue: ""
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "segmented",
				width: 200,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			}
		], { proTableBindings: O, rows: le, reload: A } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, signal: t, reason: n }) => {
				let r = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), i = await q((e, n) => a("categories", {
					...r,
					page_no: e,
					page_size: n
				}, t), t);
				return !t.aborted && (n === "query" || n === "reset") && (M.value = Object.keys(r).length ? new Set(i.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), i;
			}
		})), { visibleRows: de, expanded: M, groups: fe, allExpanded: F, toggle: pe, toggleAll: I } = J(le), L = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), z = ue(L()), B = j(!1), V = j(!1), he = j(!1), U = j(!1), W = j(!1), G = j(""), X = j(!1), we = j(""), Te = j(!1), $ = _(() => !f(z.id ? "edit" : "add")), Ee = _(() => he.value || U.value), De = "", Oe;
		async function ke(e) {
			Oe?.abort(), Oe = new AbortController();
			let n = Oe;
			Object.assign(z, L(), { id: e || "" }), we.value = "", W.value = !1, G.value = "", X.value = !1, B.value = !0, V.value = !0, De = JSON.stringify(z);
			try {
				if (se.value = await i(n.signal, { cms_source_type: "platform" }), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (se.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Object.assign(z, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				}), De = JSON.stringify(z);
			} catch (e) {
				n.signal.aborted || (X.value = !0, we.value = t(e));
			} finally {
				n.signal.aborted || (V.value = !1);
			}
		}
		function Ae() {
			return Ee.value ? !1 : !V.value && !X.value && JSON.stringify(z) !== De ? (Te.value = !0, !1) : (Oe?.abort(), !0);
		}
		function je() {
			Ee.value || (Oe?.abort(), B.value = !1);
		}
		function Me() {
			Te.value = !1, B.value = !1;
		}
		async function Ne() {
			if (!($.value || Ee.value || V.value || X.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					we.value = "请填写分类名称和排序";
					return;
				}
				he.value = !0, we.value = "";
				try {
					await c("categories", {
						name: z.name,
						parent_id: z.parent_id || null,
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), B.value = !1, d.success("保存成功"), await Promise.all([A(), Le()]);
				} catch (e) {
					we.value = t(e);
				} finally {
					he.value = !1;
				}
			}
		}
		function Pe() {
			!z.id || !f("delete") || Ee.value || V.value || X.value || (G.value = "", W.value = !0);
		}
		async function Fe() {
			if (!(!W.value || !z.id || !f("delete") || Ee.value || V.value || X.value)) {
				U.value = !0, G.value = "";
				try {
					await r("categories", z.id, z.row_version), W.value = !1, B.value = !1, d.success("分类已删除"), await Promise.all([A(), Le()]);
				} catch (e) {
					G.value = t(e);
				} finally {
					U.value = !1;
				}
			}
		}
		let Ie = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== z.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Le = w.loadMetadata;
		return ce(() => {
			Oe?.abort();
		}), (e, t) => (k(), b("div", be, [
			C(P(ee), E(P(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Q}管理`,
				data: P(de),
				"show-pagination": !1
			}), {
				"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [f("add") ? (k(), v(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => ke()
				}, {
					icon: R(() => [C(P(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [S("新增" + N(Q))]),
					_: 1
				})) : y("", !0), C(P(p), {
					size: "sm",
					disabled: !P(fe).children.size,
					onClick: P(I)
				}, {
					icon: R(() => [C(P(g), {
						name: P(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [S(" " + N(P(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [C(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(fe).children.has(e.id),
					expanded: P(M).has(e.id),
					onToggle: (t) => P(pe)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [C(P(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Q}` : `${Q}详情`,
					"aria-label": `编辑${Q}`,
					onClick: (t) => ke(e.id)
				}, {
					default: R(() => [C(P(g), {
						name: f("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16, ["aria-label", "data"]),
			C(P(u), {
				modelValue: B.value,
				"onUpdate:modelValue": t[5] ||= (e) => B.value = e,
				title: `${z.id ? "编辑" : "新增"}新闻${Q}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ae
			}, {
				footer: R(() => [
					z.id && f("delete") ? (k(), v(P(p), {
						key: 0,
						variant: "danger",
						disabled: V.value || X.value || Ee.value,
						onClick: Pe
					}, {
						icon: R(() => [C(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [t[11] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						disabled: Ee.value,
						onClick: je
					}, {
						default: R(() => [...t[12] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					$.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						variant: "primary",
						loading: he.value,
						disabled: V.value || X.value || U.value,
						onClick: Ne
					}, {
						default: R(() => [S("保存" + N(Q))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": V.value
				}, [
					V.value ? (k(), b("div", Z, [C(P(g), {
						name: "loader-circle",
						class: "news-spin",
						size: 24
					}), x("span", null, "正在读取" + N(Q) + "...")])) : y("", !0),
					we.value ? (k(), v(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: we.value
					}, null, 8, ["description"])) : y("", !0),
					!V.value && !X.value ? (k(), v(P(l), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: me(Ne, ["prevent"])
					}, {
						default: R(() => [
							z.id ? (k(), v(P(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: R(() => [C(P(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(P(o), {
								label: `${Q}名称`,
								required: ""
							}, {
								default: R(() => [C(P(m), {
									modelValue: z.name,
									"onUpdate:modelValue": t[1] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: $.value || Ee.value,
									"aria-label": `${Q}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(P(o), { label: "父分类" }, {
								default: R(() => [x("div", Se, [C(P(re), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => z.parent_id = e,
									options: Ie.value,
									disabled: $.value || Ee.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[10] ||= x("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							x("div", Ce, [C(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [C(P(ne), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": t[3] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: $.value || Ee.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(P(o), { label: "启用状态" }, {
								default: R(() => [C(ye, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": t[4] ||= (e) => z.is_enabled = e,
									disabled: $.value || Ee.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, xe)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(P(u), {
				modelValue: W.value,
				"onUpdate:modelValue": t[7] ||= (e) => W.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !U.value
			}, {
				footer: R(() => [C(P(p), {
					disabled: U.value,
					onClick: t[6] ||= (e) => W.value = !1
				}, {
					default: R(() => [...t[13] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "danger",
					loading: U.value,
					onClick: Fe
				}, {
					default: R(() => [...t[14] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [x("p", null, "确认删除分类“" + N(z.name) + "”？有关联新闻或子分类的分类无法删除。", 1), G.value ? (k(), v(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: G.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(P(u), {
				modelValue: Te.value,
				"onUpdate:modelValue": t[9] ||= (e) => Te.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: t[8] ||= (e) => Te.value = !1 }, {
					default: R(() => [...t[15] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: Me
				}, {
					default: R(() => [...t[16] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-ae27f13a"]]), Te = {
	news: "新闻",
	help: "文章",
	announcement: "公告"
}, $ = [
	"category_id",
	"title",
	"body_html",
	"sort_order",
	"summary",
	"seo_description",
	"cover_url",
	"content_source",
	"author_name",
	"is_enabled",
	"scheduled_local",
	"search_keywords",
	"helpful_enabled",
	"related_content_ids"
];
function Ee(e, t, n, r, i = Date.now()) {
	let a = {}, o = Te[n];
	e.title.trim() || (a.title = `请填写${o}标题`);
	for (let [t, n, r] of [
		[
			"title",
			255,
			`${o}标题`
		],
		[
			"summary",
			1e4,
			"摘要"
		],
		[
			"body_html",
			1e6,
			"正文"
		],
		[
			"seo_description",
			2e3,
			"SEO 描述"
		],
		[
			"cover_url",
			2048,
			"封面地址"
		],
		[
			"content_source",
			160,
			"内容来源"
		],
		[
			"author_name",
			120,
			"作者署名"
		],
		[
			"search_keywords",
			2e3,
			"搜索关键词"
		]
	]) [...e[t] || ""].length > n && (a[t] = `${r}不能超过 ${n} 个字符`);
	if ((e.sort_order === null || !Number.isInteger(e.sort_order) || e.sort_order < 0 || e.sort_order > 2147483647) && (a.sort_order = "请填写 0–2147483647 之间的整数"), e.cover_url) {
		let t = !/[\x00-\x20\\]/.test(e.cover_url);
		if (!(e.cover_url.startsWith("/") && !e.cover_url.startsWith("//"))) try {
			t &&= /^https?:\/\//i.test(e.cover_url) && ["http:", "https:"].includes(new URL(e.cover_url).protocol);
		} catch {
			t = !1;
		}
		t || (a.cover_url = "封面地址必须为 HTTP(S) 或站内绝对路径");
	}
	let s = t.find((t) => t.id === e.category_id);
	if (e.category_id && !s && (a.category_id = "所选分类已不可用，请重新选择"), n !== "announcement" && s && s.parent_id == null && (a.category_id = `${o}只能选择二级分类`), r !== "draft" && (e.category_id ? s && !s.effective_enabled && (a.category_id = `发布${o}的分类及父分类必须已启用`) : a.category_id = `请选择${o}分类`, e.body_html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&nbsp;|&#0*(?:160|9|10|13|32);|&#x0*(?:a0|9|a|d|20);/gi, " ").trim() || (a.body_html = `请填写${o}正文`)), (e.related_content_ids?.length || 0) > 20 && (a.related_content_ids = `相关${o}最多选择 20 篇`), r === "scheduled") {
		let t = new Date(e.scheduled_local).getTime();
		(!Number.isFinite(t) || t <= i) && (a.scheduled_local = "计划发布时间必须晚于当前时间");
	}
	return a;
}
function De(e, t) {
	let n = {}, r = [], i = Te[t], a = {
		[`${i}标题不能为空`]: "title",
		[`发布${i}必须选择分类`]: "category_id",
		[`${i}只能选择二级分类`]: "category_id",
		[`发布${i}的分类及父分类必须已启用`]: "category_id",
		[`发布${i}需要填写正文`]: "body_html",
		"封面地址必须为 HTTP(S) 或站内绝对路径": "cover_url",
		计划发布时间必须晚于当前时间: "scheduled_local"
	}, o = e && typeof e == "object" ? e : {};
	for (let [e, i] of Object.entries(o.errors || {})) {
		let o = e.split(".")[0], s = o === "scheduled_at" ? "scheduled_local" : o;
		for (let o of Array.isArray(i) ? i : [i]) {
			if (typeof o != "string" || !o) continue;
			let i = $.includes(s) ? s : e === t ? a[o] : void 0;
			i ? n[i] ||= o : r.push(o);
		}
	}
	return {
		fields: n,
		general: r.join("；") || (Object.keys(n).length ? "" : o.msg || o.message || "操作失败，请稍后重试")
	};
}
//#endregion
//#region src/cms/views/content/useArticleValidation.ts
function Oe(e, t, n, r) {
	let i = j(), a = j(), o = j(null), s = j(Date.now()), c = ue({}), l = j(""), ee = Object.fromEntries($.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), u = _(() => o.value ? Ee(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), te = _(() => ({
		...c,
		...u.value
	})), d = _(() => Object.keys(te.value).length);
	for (let t of $) L(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function ne() {
		te.value.seo_description && a.value?.focus();
	}
	async function re() {
		await D();
		let e = [...i.value?.querySelectorAll("[data-prop]") || []].find((e) => te.value[e.dataset.prop]);
		if (!e && te.value.seo_description) {
			r.value ? ne() : r.value = !0;
			return;
		}
		e && (e.scrollIntoView({
			block: "center",
			behavior: "auto"
		}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
	}
	async function ie(e) {
		o.value = e === "draft" ? "draft" : "publish", s.value = Date.now(), l.value = "";
		for (let e of $) delete c[e];
		return d.value ? (await re(), !1) : !0;
	}
	function ae(e) {
		let t = De(e, n);
		Object.assign(c, t.fields), l.value = t.general;
	}
	return {
		editorRoot: i,
		seoInput: a,
		fieldRules: ee,
		fieldErrors: te,
		pendingCount: d,
		saveError: l,
		validateSave: ie,
		setSaveFailure: ae,
		focusFirstError: re,
		focusSeoError: ne
	};
}
//#endregion
//#region src/cms/views/content/news/list/ArticleEditor.vue?vue&type=script&setup=true&lang.ts
var ke = ["aria-busy"], Ae = { class: "article-editor__header" }, je = { class: "article-editor__heading" }, Me = { class: "article-editor__commands" }, Ne = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Pe = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Fe = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Ie = {
	key: 1,
	class: "article-editor__failure"
}, Le = {
	key: 0,
	class: "article-editor__error"
}, Re = { class: "article-editor__body" }, ze = { class: "article-editor__settings" }, Be = { class: "article-editor__content" }, Ve = ["aria-invalid", "disabled"], He = ["aria-invalid", "disabled"], Ue = {
	class: "news-delete-dialog__icon",
	"aria-hidden": "true"
}, We = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { newsError: a, newsCategoryLabel: s, deleteNews: c, getNewsDetail: ee, getNewsMetadata: te, saveNews: ie, uploadNewsCover: ae } = ve(), { hasPermission: oe } = H(), f = t, h = r, w = j(!0), T = j(!1), E = j(!1), D = j(""), O = j(!1), A = j(!1), de = j(!1), M = j(!1), fe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = j(), I = j("draft"), L = j(!1), B = _(() => oe(["cms_news:publish"])), V = _(() => !oe([`cms_news:${f.articleId ? "edit" : "add"}`]) || !B.value && I.value !== "draft"), U = _(() => oe(["cms_news:delete"]) && (B.value || I.value === "draft"));
		async function W() {
			if (!(!U.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await c("articles", K.id, K.row_version), Te = JSON.stringify(K), d.success("新闻已删除"), h("saved");
				} catch (e) {
					D.value = a(e), M.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let G = _(() => V.value || T.value), K = ue({
			id: "",
			row_version: "",
			title: "",
			category_id: "",
			summary: "",
			body_html: "",
			seo_description: "",
			cover_url: "",
			content_source: "",
			author_name: "",
			sort_order: 10,
			is_enabled: !0,
			scheduled_local: ""
		}), { editorRoot: q, seoInput: J, fieldRules: ge, fieldErrors: Y, pendingCount: _e, saveError: X, validateSave: be, setSaveFailure: xe, focusFirstError: Z, focusSeoError: Se } = Oe(K, () => F.value?.categories || [], "news", O), Ce = _(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Q = _(() => F.value?.categories.find((e) => e.id === K.category_id && e.parent_id == null)), we = _({
			get: () => Q.value ? "" : K.category_id,
			set: (e) => {
				K.category_id = e;
			}
		}), Te = "", $;
		function Ee(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function De() {
			$?.abort(), $ = new AbortController();
			let e = $;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (F.value = await te(e.signal, { cms_source_type: "platform" }), f.articleId) {
					let t = await ee("articles", f.articleId, e.signal);
					if (F.value = await te(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(K, { [e]: t[e] });
					K.category_id = t.category_id || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) K[e] = t[e] || "";
					K.scheduled_local = t.publish_status === "scheduled" ? Ee(t.scheduled_at) : "", I.value = t.publish_status;
				}
				Te = JSON.stringify(K);
			} catch (t) {
				e.signal.aborted || (D.value = a(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let We = () => !w.value && !E.value && Te !== JSON.stringify(K);
		function Ge() {
			We() ? A.value = !0 : h("close");
		}
		function Ke() {
			I.value === "draft" ? Je("draft") : de.value = !0;
		}
		function qe() {
			de.value = !1, Je("draft");
		}
		async function Je(e) {
			if (G.value || w.value || E.value || L.value || (D.value = "", !await be(e))) return;
			let t = K.scheduled_local ? new Date(K.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ie("articles", {
					...K,
					id: K.id || void 0,
					row_version: K.id ? K.row_version : void 0,
					category_id: K.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Te = JSON.stringify(K), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), h("saved");
			} catch (e) {
				xe(e);
			} finally {
				T.value = !1;
			}
			_e.value && await Z();
		}
		function Ye(e) {
			D.value = a(e);
		}
		let Xe = (e) => {
			We() && (e.preventDefault(), e.returnValue = "");
		};
		return he(() => !T.value && !L.value && (!We() || window.confirm("新闻有未保存的修改，确定离开？"))), le(() => {
			De(), window.addEventListener("beforeunload", Xe);
		}), ce(() => {
			$?.abort(), window.removeEventListener("beforeunload", Xe);
		}), (r, a) => (k(), b("section", {
			ref_key: "editorRoot",
			ref: q,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", Ae, [
				C(P(p), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: T.value || L.value,
					onClick: Ge
				}, {
					default: R(() => [C(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", je, [x("h2", null, N(t.articleId ? "编辑新闻" : "新增新闻"), 1), x("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				x("div", Me, [
					t.articleId && U.value ? (k(), v(P(p), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value || L.value,
						onClick: a[0] ||= (e) => M.value = !0
					}, {
						default: R(() => [...a[28] ||= [S("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => O.value = !0
					}, {
						icon: R(() => [C(P(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [a[29] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					V.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || L.value,
						onClick: Ke
					}, {
						icon: R(() => [C(P(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [a[30] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(X) ? (k(), b("span", Ne, N(P(X)), 1)) : y("", !0),
					!V.value && P(_e) ? (k(), b("span", Pe, "还有 " + N(P(_e)) + " 项待完善", 1)) : y("", !0),
					!V.value && B.value ? (k(), v(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || L.value,
						loading: T.value,
						onClick: a[2] ||= (e) => Je(K.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [C(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [S(N(K.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (k(), b("div", Fe, [C(P(g), {
				name: "loader-circle",
				class: "news-spin",
				size: 28
			}), a[31] ||= x("span", null, "正在读取新闻资料...", -1)])) : E.value ? (k(), b("div", Ie, [C(P(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(P(p), { onClick: De }, {
				default: R(() => [...a[32] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (k(), b(se, { key: 2 }, [D.value ? (k(), b("div", Le, [C(P(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Re, [x("aside", ze, [C(P(l), {
				model: K,
				rules: P(ge),
				"label-position": "top",
				onSubmit: a[12] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "新闻分类",
						prop: "category_id",
						error: P(Y).category_id,
						required: ""
					}, {
						default: R(() => [C(P(re), {
							modelValue: we.value,
							"onUpdate:modelValue": a[3] ||= (e) => we.value = e,
							options: Ce.value,
							placeholder: Q.value ? "原分类：" + Q.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: G.value,
							"aria-label": "新闻分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("h3", null, "新闻设置", -1),
					C(P(o), {
						label: "新闻封面",
						prop: "cover_url",
						error: P(Y).cover_url
					}, {
						default: R(() => [C(e, {
							modelValue: K.cover_url,
							"onUpdate:modelValue": a[4] ||= (e) => K.cover_url = e,
							label: "新闻封面",
							disabled: G.value,
							upload: P(ae),
							onBusyChange: a[5] ||= (e) => L.value = e,
							onStart: a[6] ||= (e) => D.value = "",
							onError: Ye
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(Y).content_source
					}, {
						default: R(() => [C(P(m), {
							modelValue: K.content_source,
							"onUpdate:modelValue": a[7] ||= (e) => K.content_source = e,
							maxlength: 160,
							disabled: G.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(Y).author_name
					}, {
						default: R(() => [C(P(m), {
							modelValue: K.author_name,
							"onUpdate:modelValue": a[8] ||= (e) => K.author_name = e,
							maxlength: 120,
							disabled: G.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(Y).sort_order
					}, {
						default: R(() => [C(P(ne), {
							modelValue: K.sort_order,
							"onUpdate:modelValue": a[9] ||= (e) => K.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= x("h3", null, "发布设置", -1),
					C(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(Y).is_enabled
					}, {
						default: R(() => [C(ye, {
							modelValue: K.is_enabled,
							"onUpdate:modelValue": a[10] ||= (e) => K.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(Y).scheduled_local
					}, {
						default: R(() => [C(P(m), {
							modelValue: K.scheduled_local,
							"onUpdate:modelValue": a[11] ||= (e) => K.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !B.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[35] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", Be, [C(P(l), {
				model: K,
				rules: P(ge),
				"label-position": "top",
				onSubmit: a[16] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "标题",
						prop: "title",
						error: P(Y).title,
						required: ""
					}, {
						default: R(() => [C(P(m), {
							modelValue: K.title,
							"onUpdate:modelValue": a[13] ||= (e) => K.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(Y).summary
					}, {
						default: R(() => [z(x("textarea", {
							"onUpdate:modelValue": a[14] ||= (e) => K.summary = e,
							"aria-invalid": !!P(Y).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-label": "新闻摘要"
						}, null, 8, Ve), [[pe, K.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(Y).body_html
					}, {
						default: R(() => [C(P(i), {
							modelValue: K.body_html,
							"onUpdate:modelValue": a[15] ||= (e) => K.body_html = e,
							readonly: V.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": R(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(ae),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: Ye
							}, null, 8, [
								"model-value",
								"upload",
								"onUpdate:modelValue",
								"onBusyChange"
							])]),
							_: 1
						}, 8, [
							"modelValue",
							"readonly",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])])])], 64)),
			C(P(u), {
				modelValue: O.value,
				"onUpdate:modelValue": a[20] ||= (e) => O.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [C(P(p), {
					variant: "primary",
					onClick: a[19] ||= (e) => O.value = !1
				}, {
					default: R(() => [...a[36] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [C(P(l), {
					model: K,
					rules: P(ge),
					"label-position": "top",
					onSubmit: a[18] ||= me(() => {}, ["prevent"])
				}, {
					default: R(() => [C(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(Y).seo_description
					}, {
						default: R(() => [z(x("textarea", {
							ref_key: "seoInput",
							ref: J,
							"onUpdate:modelValue": a[17] ||= (e) => K.seo_description = e,
							"aria-invalid": !!P(Y).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-label": "SEO 描述"
						}, null, 8, He), [[pe, K.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: M.value,
				"onUpdate:modelValue": a[22] ||= (e) => M.value = e,
				title: "确认删除",
				subtitle: `操作对象：${K.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": R(() => [x("span", Ue, [C(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [C(P(p), {
					disabled: T.value,
					onClick: a[21] ||= (e) => M.value = !1
				}, {
					default: R(() => [...a[37] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "warning",
					loading: T.value,
					onClick: W
				}, {
					default: R(() => [...a[38] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [C(P(n), {
					class: "news-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这条新闻吗？删除后将不再展示，请谨慎操作。"
				})]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			C(P(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[25] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[23] ||= (e) => A.value = !1 }, {
					default: R(() => [...a[39] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: a[24] ||= (e) => h("close")
				}, {
					default: R(() => [...a[40] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[27] ||= (e) => de.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[26] ||= (e) => de.value = !1 }, {
					default: R(() => [...a[41] ||= [S("取消", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: qe
				}, {
					default: R(() => [...a[42] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, ke));
	}
}), [["__scopeId", "data-v-33394e7e"]]), Ge = { class: "news-articles" }, Ke = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: n, getNewsList: r, getNewsMetadata: i } = ve(), { hasPermission: a } = H(), { formatDateTime: o } = H(), s = j(!1), c = j(), l = (e) => a([`cms_news:${e}`]), u = j(), d = Y(i, (e) => {
			u.value = e;
		}), ne = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "新闻ID",
				width: 220
			},
			{
				key: "title",
				dataIndex: "title",
				title: "新闻标题",
				width: 240,
				hideable: !1
			},
			{
				key: "category_id",
				dataIndex: "category_id",
				title: "新闻分类",
				width: 220,
				formatter: (e) => n(u.value, e)
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 70
			},
			{
				key: "publish_status",
				title: "发布状态",
				width: 100
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 85
			},
			{
				key: "publish_time",
				title: "发布时间",
				width: 180
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 130
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: o
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], re = _(() => [
			...d.fields,
			{
				key: "code",
				label: "新闻ID",
				type: "keyword",
				width: 170,
				placeholder: "新闻ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "新闻标题",
				type: "keyword",
				width: 200,
				placeholder: "新闻标题",
				defaultValue: ""
			},
			{
				key: "category_id",
				label: "新闻分类",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...(u.value?.categories || []).map((e) => ({
					label: n(u.value, e.id),
					value: e.id
				}))]
			},
			{
				key: "publish_status",
				label: "发布状态",
				type: "select",
				width: 150,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...t]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "select",
				width: 130,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			},
			{
				key: "publish_range",
				label: "发布时间",
				type: "date-range",
				width: 240,
				defaultValue: null
			}
		]), { proTableBindings: ie, reload: ae } = d.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: re,
			request: async ({ filters: e, page: t, pageSize: n, signal: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), o = e.publish_range;
				Array.isArray(o) && o.length === 2 && (a.published_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), a.published_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await r("articles", {
					...a,
					page_no: t,
					page_size: n
				}, i);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), f = d.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, ae(), f();
		}
		return (e, n) => (k(), b("div", Ge, [s.value ? (k(), v(We, {
			key: 0,
			"article-id": c.value,
			onClose: n[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : y("", !0), z(C(P(ee), E(P(ie), {
			"auto-refreshable": !1,
			columns: ne,
			"row-key": "id",
			"fill-height": "",
			"columns-configurable": "",
			"show-cell-title": "",
			"aria-label": "新闻列表",
			"page-sizes": [
				20,
				50,
				100
			]
		}), {
			"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), v(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: R(() => [C(P(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [n[2] ||= S("新增新闻", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [S(N(P(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [S(N(P(o)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [C(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": l("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [C(P(g), {
					name: l("edit") ? "square-pen" : "panel-right-open",
					size: 15
				}, null, 8, ["name"])]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]),
			_: 1
		}, 16), [[I, !s.value]])]));
	}
}), [["__scopeId", "data-v-15e6f2c5"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function qe() {
	let e = H().request, t = "/cms/academy";
	return {
		getAcademyMetadata: (n, r = {}) => e.get({
			url: `${t}/metadata`,
			params: r,
			signal: n
		}),
		getAcademyList: (n, r, i) => e.get({
			url: `${t}/${n}`,
			params: r,
			signal: i
		}),
		getAcademyDetail: (n, r, i) => e.get({
			url: `${t}/${n}/detail`,
			params: { id: r },
			signal: i
		}),
		saveAcademy: (n, r) => e.post({
			url: `${t}/${n}/${r.id ? "edit" : "create"}`,
			params: r
		}, { isOpenRetry: !1 }),
		uploadAcademyCover: f(e, "/cms/academy/upload"),
		deleteAcademyCourse: (n) => e.post({
			url: `${t}/courses/delete`,
			params: n
		}, { isOpenRetry: !1 }),
		deleteAcademyCategory: (n) => e.post({
			url: `${t}/categories/delete`,
			params: n
		}, { isOpenRetry: !1 }),
		academyDifficulties: [
			{
				label: "新手",
				value: 1
			},
			{
				label: "中级",
				value: 2
			},
			{
				label: "进阶",
				value: 3
			}
		],
		academyPublishStates: [
			{
				label: "草稿",
				value: "draft"
			},
			{
				label: "定时发布",
				value: "scheduled"
			},
			{
				label: "已发布",
				value: "published"
			}
		],
		academyError: (e) => {
			if (e && typeof e == "object") {
				let t = e;
				return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
			}
			return "操作失败，请稍后重试";
		}
	};
}
//#endregion
//#region src/cms/views/content/academy/categories/CategoryTable.vue?vue&type=script&setup=true&lang.ts
var Je = ["aria-busy"], Ye = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Xe = { class: "taxonomy-editor__row" }, Ze = "分类", Qe = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CategoryTable",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: r } = H(), { academyDifficulties: i, academyError: a, getAcademyList: s, getAcademyMetadata: c, getAcademyDetail: re, saveAcademy: ie, deleteAcademyCategory: f } = qe(), h = (e) => t([`cms_academy_category:${e}`]), w = Y(c), T = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "分类ID",
				width: 220
			},
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210
			},
			{
				key: "course_count",
				dataIndex: "course_count",
				title: "课程数量",
				width: 100
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 80
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 100
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 150
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: r
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], D = [
			...w.fields,
			{
				key: "code",
				label: "分类ID",
				type: "keyword",
				width: 200,
				placeholder: "分类ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "分类名称",
				type: "keyword",
				width: 200,
				placeholder: "分类名称",
				defaultValue: ""
			},
			{
				key: "difficulty_level",
				label: "难度范围",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...i]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "segmented",
				width: 200,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			}
		], { proTableBindings: O, reload: le, currentPage: A, pageSize: de, total: M } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), a = await s("categories", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: a.lists,
					total: a.count
				};
			}
		})), fe = () => ({
			id: "",
			row_version: "",
			name: "",
			difficulty_levels: [
				1,
				2,
				3
			],
			sort_order: 10,
			is_enabled: !0
		}), F = ue(fe()), pe = j(!1), I = j(!1), L = j(!1), z = j(!1), B = j(!1), V = j(""), he = j(!1), U = j(""), W = j(!1), G = _(() => !h(F.id ? "edit" : "add")), K = _(() => L.value || z.value), q = "", J;
		async function ve(e) {
			J?.abort(), J = new AbortController();
			let t = J;
			if (Object.assign(F, fe(), { id: e || "" }), U.value = "", B.value = !1, V.value = "", he.value = !1, pe.value = !0, I.value = !!e, q = JSON.stringify(F), e) try {
				let n = await re("categories", e, t.signal);
				if (t.signal.aborted) return;
				Object.assign(F, {
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					difficulty_levels: n.difficulty_levels || [
						1,
						2,
						3
					],
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), q = JSON.stringify(F);
			} catch (e) {
				t.signal.aborted || (he.value = !0, U.value = a(e));
			} finally {
				t.signal.aborted || (I.value = !1);
			}
		}
		function X() {
			return K.value ? !1 : !I.value && !he.value && JSON.stringify(F) !== q ? (W.value = !0, !1) : (J?.abort(), !0);
		}
		function ye() {
			K.value || (J?.abort(), pe.value = !1);
		}
		function be() {
			W.value = !1, pe.value = !1;
		}
		async function xe() {
			if (!(G.value || K.value || I.value || he.value)) {
				if (!F.name.trim() || F.sort_order === null) {
					U.value = "请填写名称和排序";
					return;
				}
				L.value = !0, U.value = "";
				try {
					await ie("categories", {
						...F,
						id: F.id || void 0,
						row_version: F.id ? F.row_version : void 0
					}), pe.value = !1, d.success("保存成功"), await le();
				} catch (e) {
					U.value = a(e);
				} finally {
					L.value = !1;
				}
			}
		}
		function Z() {
			!F.id || !h("delete") || K.value || I.value || he.value || (V.value = "", B.value = !0);
		}
		async function Se() {
			if (!(!B.value || !F.id || !h("delete") || K.value || I.value || he.value)) {
				z.value = !0, V.value = "";
				try {
					await f({
						id: F.id,
						row_version: F.row_version
					}), B.value = !1, pe.value = !1, d.success("分类已删除"), await le(), A.value = Math.min(A.value, Math.max(1, Math.ceil(M.value / de.value)));
				} catch (e) {
					V.value = a(e);
				} finally {
					z.value = !1;
				}
			}
		}
		return ce(() => J?.abort()), (e, t) => (k(), b(se, null, [
			C(P(ee), E(P(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Ze}管理`,
				"page-sizes": [
					20,
					50,
					100
				]
			}), {
				"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [h("add") ? (k(), v(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => ve()
				}, {
					icon: R(() => [C(P(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [S("新增" + N(Ze))]),
					_: 1
				})) : y("", !0)]),
				"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [C(P(p), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${Ze}` : `${Ze}详情`,
					"aria-label": `编辑${Ze}`,
					onClick: (t) => ve(e.id)
				}, {
					default: R(() => [C(P(g), {
						name: h("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16, ["aria-label"]),
			C(P(u), {
				modelValue: pe.value,
				"onUpdate:modelValue": t[4] ||= (e) => pe.value = e,
				title: `${F.id ? "编辑" : "新增"}课程${Ze}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": X
			}, {
				footer: R(() => [
					F.id && h("delete") ? (k(), v(P(p), {
						key: 0,
						variant: "danger",
						disabled: I.value || he.value || K.value,
						onClick: Z
					}, {
						icon: R(() => [C(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [t[9] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						disabled: K.value,
						onClick: ye
					}, {
						default: R(() => [...t[10] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						variant: "primary",
						loading: L.value,
						disabled: I.value || he.value || z.value,
						onClick: xe
					}, {
						default: R(() => [S("保存" + N(Ze))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": I.value
				}, [
					I.value ? (k(), b("div", Ye, [C(P(g), {
						name: "loader-circle",
						class: "academy-spin",
						size: 24
					}), x("span", null, "正在读取" + N(Ze) + "...")])) : y("", !0),
					U.value ? (k(), v(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: U.value
					}, null, 8, ["description"])) : y("", !0),
					!I.value && !he.value ? (k(), v(P(l), {
						key: 2,
						model: F,
						"label-position": "top",
						onSubmit: me(xe, ["prevent"])
					}, {
						default: R(() => [C(P(o), {
							label: `${Ze}名称`,
							required: ""
						}, {
							default: R(() => [C(P(m), {
								modelValue: F.name,
								"onUpdate:modelValue": t[1] ||= (e) => F.name = e,
								maxlength: 120,
								disabled: G.value || K.value,
								"aria-label": `${Ze}名称`
							}, null, 8, [
								"modelValue",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"]), x("div", Xe, [C(P(o), {
							label: "前端排序",
							required: ""
						}, {
							default: R(() => [C(P(ne), {
								modelValue: F.sort_order,
								"onUpdate:modelValue": t[2] ||= (e) => F.sort_order = e,
								min: 0,
								max: 2147483647,
								precision: 0,
								disabled: G.value || K.value,
								"aria-label": "前端排序"
							}, null, 8, ["modelValue", "disabled"])]),
							_: 1
						}), C(P(o), { label: "启用状态" }, {
							default: R(() => [C(P(ae), {
								modelValue: F.is_enabled,
								"onUpdate:modelValue": t[3] ||= (e) => F.is_enabled = e,
								disabled: G.value || K.value,
								label: "已启用",
								"aria-label": "启用状态"
							}, null, 8, ["modelValue", "disabled"])]),
							_: 1
						})])]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, Je)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(P(u), {
				modelValue: B.value,
				"onUpdate:modelValue": t[6] ||= (e) => B.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !z.value
			}, {
				footer: R(() => [C(P(p), {
					disabled: z.value,
					onClick: t[5] ||= (e) => B.value = !1
				}, {
					default: R(() => [...t[11] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "danger",
					loading: z.value,
					onClick: Se
				}, {
					default: R(() => [...t[12] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [x("p", null, "确认删除分类“" + N(F.name) + "”？有关联课程的分类无法删除。", 1), V.value ? (k(), v(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: V.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(P(u), {
				modelValue: W.value,
				"onUpdate:modelValue": t[8] ||= (e) => W.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: t[7] ||= (e) => W.value = !1 }, {
					default: R(() => [...t[13] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: be
				}, {
					default: R(() => [...t[14] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-e36abb56"]]), $e = { class: "academy-categories" }, et = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		return (e, t) => (k(), b("div", $e, [C(Qe)]));
	}
}), [["__scopeId", "data-v-8f5e5114"]]), tt = [
	"category_ids",
	"cover_url",
	"difficulty_level",
	"sort_order",
	"is_enabled",
	"scheduled_local",
	"title",
	"summary",
	"body_html",
	"seo_description"
];
function nt(e) {
	if (/[\x00-\x20\\]/.test(e)) return !1;
	if (e.startsWith("/") && !e.startsWith("//")) return !0;
	try {
		let t = new URL(e);
		return /^https?:\/\//i.test(e) && ["http:", "https:"].includes(t.protocol);
	} catch {
		return !1;
	}
}
function rt(e) {
	return e.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&nbsp;|&#0*(?:160|9|10|13|32);|&#x0*(?:a0|9|a|d|20);/gi, " ").trim().length > 0;
}
function it(e, t, n, r = Date.now()) {
	let i = {}, a = n !== "draft";
	e.title.trim() || (i.title = "请填写课程标题");
	for (let [t, n, r] of [
		[
			"title",
			255,
			"课程标题"
		],
		[
			"summary",
			1e4,
			"摘要"
		],
		[
			"body_html",
			1e6,
			"正文"
		],
		[
			"seo_description",
			2e3,
			"SEO 描述"
		],
		[
			"cover_url",
			2048,
			"封面地址"
		]
	]) [...e[t]].length > n && (i[t] = `${r}不能超过 ${n} 个字符`);
	(e.sort_order === null || !Number.isInteger(e.sort_order) || e.sort_order < 0 || e.sort_order > 2147483647) && (i.sort_order = "请填写 0–2147483647 之间的整数"), e.cover_url && !nt(e.cover_url) && (i.cover_url = "封面地址必须为 HTTP(S) 或站内绝对路径");
	let o = e.category_ids.map((e) => t.find((t) => t.id === e));
	if (a && !o.length ? i.category_ids = "请选择课程分类" : o.some((e) => !e) ? i.category_ids = "所选分类已不可用，请重新选择" : a && o.some((e) => !e?.is_enabled) ? i.category_ids = "发布课程必须选择已启用的分类" : o.length > 50 && (i.category_ids = "最多选择 50 个课程分类"), a && !e.difficulty_level ? i.difficulty_level = "请选择课程难度" : e.difficulty_level !== "" && ![
		1,
		2,
		3
	].includes(e.difficulty_level) && (i.difficulty_level = "请选择有效的课程难度"), a && !rt(e.body_html) && (i.body_html = "请填写课程正文"), n === "scheduled") {
		let t = new Date(e.scheduled_local).getTime();
		(!Number.isFinite(t) || t <= r) && (i.scheduled_local = "计划发布时间必须晚于当前时间");
	}
	return i;
}
var at = {
	课程标题不能为空: "title",
	"封面地址必须为 HTTP(S) 或站内绝对路径": "cover_url",
	计划发布时间必须晚于当前时间: "scheduled_local",
	发布课程必须选择分类: "category_ids",
	所选分类不存在或不属于当前学院模板: "category_ids",
	"发布课程必须选择已启用的分类，存在已停用分类": "category_ids",
	发布课程需要填写正文和课程难度: "body_html"
};
function ot(e) {
	let t = {}, n = [], r = e && typeof e == "object" ? e : {};
	for (let [e, i] of Object.entries(r.errors || {})) {
		let r = e.split(".")[0], a = r === "scheduled_at" ? "scheduled_local" : r;
		for (let r of Array.isArray(i) ? i : [i]) {
			if (typeof r != "string" || !r) continue;
			let i = tt.includes(a) ? a : e === "academy" ? at[r] : void 0;
			i ? t[i] ||= r : n.push(r);
		}
	}
	return {
		fields: t,
		general: n.join("；") || (Object.keys(t).length ? "" : r.msg || r.message || "操作失败，请稍后重试")
	};
}
//#endregion
//#region src/cms/views/content/academy/courses/CourseEditor.vue?vue&type=script&setup=true&lang.ts
var st = ["aria-busy"], ct = { class: "course-editor__header" }, lt = { class: "course-editor__heading" }, ut = { class: "course-editor__commands" }, dt = {
	key: 2,
	class: "course-editor__save-error",
	role: "alert"
}, ft = {
	key: 3,
	class: "course-editor__publish-actions"
}, pt = {
	key: 0,
	class: "course-editor__pending",
	role: "status",
	"aria-live": "polite"
}, mt = {
	key: 0,
	class: "course-editor__loading",
	role: "status"
}, ht = {
	key: 1,
	class: "course-editor__failure"
}, gt = {
	key: 2,
	class: "course-editor__body"
}, _t = { class: "course-editor__settings" }, vt = { class: "course-editor__content" }, yt = ["disabled", "aria-invalid"], bt = ["disabled", "aria-invalid"], xt = {
	class: "course-delete-dialog__icon",
	"aria-hidden": "true"
}, St = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = H(), { academyDifficulties: s, academyError: c, deleteAcademyCourse: ee, getAcademyDetail: te, getAcademyMetadata: ie, saveAcademy: oe, uploadAcademyCover: f } = qe(), h = t, se = r, w = j(!0), T = j(!1), E = j(!1), O = j(""), A = j(!1), de = j(!1), M = j(!1), fe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = j(), I = j("draft"), B = j(!1), V = j(!1), U = j(""), W = _(() => a(["cms_academy:publish"])), G = _(() => !!h.courseId && a(["cms_academy:delete"]) && (W.value || I.value === "draft")), K = _(() => !a([`cms_academy:${h.courseId ? "edit" : "add"}`]) || !W.value && I.value !== "draft"), q = _(() => K.value || T.value), J = ue({
			id: "",
			row_version: "",
			title: "",
			category_ids: [],
			summary: "",
			body_html: "",
			seo_description: "",
			cover_url: "",
			difficulty_level: 1,
			sort_order: 10,
			is_enabled: !0,
			scheduled_local: ""
		}), ge = j(), Y = j(), _e = j(null), ve = j(Date.now()), X = ue({}), ye = j(""), be = Object.fromEntries(tt.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), xe = _(() => _e.value ? it(J, F.value?.categories || [], _e.value === "draft" ? "draft" : J.scheduled_local ? "scheduled" : "published", ve.value) : {}), Z = _(() => ({
			...X,
			...xe.value
		})), Se = _(() => Object.keys(Z.value).length);
		for (let e of tt) L(() => J[e], () => {
			delete X[e], ye.value = "", ve.value = Date.now();
		}, { deep: !0 });
		function Ce() {
			Z.value.seo_description && Y.value?.focus();
		}
		async function Q() {
			await D();
			let e = [...ge.value?.querySelectorAll("[data-prop]") || []].find((e) => Z.value[e.dataset.prop]);
			if (!e && Z.value.seo_description) {
				A.value ? Ce() : A.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let we = _(() => (F.value?.categories || []).map((e) => ({
			label: e.name + (e.is_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.is_enabled
		}))), Te = "", $;
		function Ee(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function De() {
			$?.abort(), $ = new AbortController();
			let e = $;
			w.value = !0, E.value = !1, O.value = "";
			try {
				if (F.value = await ie(e.signal, { cms_source_type: "platform" }), h.courseId) {
					let t = await te("courses", h.courseId, e.signal);
					if (F.value = await ie(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"category_ids",
						"sort_order",
						"is_enabled"
					]) Object.assign(J, { [e]: t[e] });
					J.difficulty_level = t.difficulty_level || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url"
					]) J[e] = t[e] || "";
					J.scheduled_local = t.publish_status === "scheduled" ? Ee(t.scheduled_at) : "", I.value = t.publish_status;
				}
				Te = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (O.value = c(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Oe = () => !w.value && !E.value && Te !== JSON.stringify(J);
		function ke() {
			Oe() ? de.value = !0 : se("close");
		}
		function Ae() {
			I.value === "draft" ? Me("draft") : M.value = !0;
		}
		function je() {
			M.value = !1, Me("draft");
		}
		async function Me(e) {
			if (q.value || w.value || E.value || B.value) return;
			_e.value = e === "draft" ? "draft" : "publish", ve.value = Date.now(), ye.value = "";
			for (let e of tt) delete X[e];
			if (Se.value) {
				await Q();
				return;
			}
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			T.value = !0, O.value = "";
			try {
				await oe("courses", {
					...J,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					difficulty_level: J.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Te = JSON.stringify(J), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), se("saved");
			} catch (e) {
				let t = ot(e);
				Object.assign(X, t.fields), ye.value = t.general;
			} finally {
				T.value = !1;
			}
			Se.value && await Q();
		}
		function Ne() {
			U.value = "", V.value = !0;
		}
		async function Pe() {
			if (!(!G.value || w.value || E.value || T.value || B.value)) {
				T.value = !0, U.value = "";
				try {
					await ee({
						id: J.id,
						row_version: J.row_version
					}), Te = JSON.stringify(J), V.value = !1, d.success("课程已删除"), se("saved");
				} catch (e) {
					U.value = c(e);
				} finally {
					T.value = !1;
				}
			}
		}
		function Fe(e) {
			X.cover_url = c(e);
		}
		function Ie() {
			delete X.cover_url;
		}
		let Le = (e) => {
			Oe() && (e.preventDefault(), e.returnValue = "");
		};
		return he(() => !T.value && !B.value && (!Oe() || window.confirm("课程有未保存的修改，确定离开？"))), le(() => {
			De(), window.addEventListener("beforeunload", Le);
		}), ce(() => {
			$?.abort(), window.removeEventListener("beforeunload", Le);
		}), (r, a) => (k(), b("section", {
			ref_key: "editorRoot",
			ref: ge,
			class: "course-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", ct, [
				C(P(p), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: T.value || B.value,
					onClick: ke
				}, {
					default: R(() => [C(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", lt, [x("h2", null, N(t.courseId ? "编辑课程" : "新增课程"), 1), x("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				x("div", ut, [
					G.value ? (k(), v(P(p), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: w.value || E.value || T.value || B.value,
						onClick: Ne
					}, {
						default: R(() => [...a[26] ||= [S("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[0] ||= (e) => A.value = !0
					}, {
						icon: R(() => [C(P(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [a[27] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					K.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || B.value,
						onClick: Ae
					}, {
						icon: R(() => [C(P(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [a[28] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					ye.value ? (k(), b("span", dt, N(ye.value), 1)) : y("", !0),
					K.value ? y("", !0) : (k(), b("div", ft, [Se.value ? (k(), b("span", pt, "还有 " + N(Se.value) + " 项待完善", 1)) : y("", !0), W.value ? (k(), v(P(p), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || B.value,
						loading: T.value,
						onClick: a[1] ||= (e) => Me(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [C(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [S(N(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)]))
				])
			]),
			w.value ? (k(), b("div", mt, [C(P(g), {
				name: "loader-circle",
				class: "academy-spin",
				size: 28
			}), a[29] ||= x("span", null, "正在读取课程资料...", -1)])) : E.value ? (k(), b("div", ht, [C(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), C(P(p), { onClick: De }, {
				default: R(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (k(), b("div", gt, [x("aside", _t, [C(P(l), {
				model: J,
				rules: P(be),
				"label-position": "top",
				onSubmit: a[10] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "课程分类",
						prop: "category_ids",
						error: Z.value.category_ids,
						required: ""
					}, {
						default: R(() => [C(P(re), {
							modelValue: J.category_ids,
							"onUpdate:modelValue": a[2] ||= (e) => J.category_ids = e,
							options: we.value,
							multiple: "",
							filterable: "",
							clearable: "",
							disabled: q.value,
							"aria-label": "课程分类"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[32] ||= x("h3", null, "课程设置", -1),
					C(P(o), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Z.value.cover_url
					}, {
						default: R(() => [C(e, {
							modelValue: J.cover_url,
							"onUpdate:modelValue": a[3] ||= (e) => J.cover_url = e,
							label: "课程封面",
							disabled: q.value,
							upload: P(f),
							onBusyChange: a[4] ||= (e) => B.value = e,
							onStart: a[5] ||= (e) => O.value = "",
							onError: Fe,
							onSuccess: Ie
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), a[31] ||= x("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Z.value.difficulty_level
					}, {
						default: R(() => [C(P(re), {
							modelValue: J.difficulty_level,
							"onUpdate:modelValue": a[6] ||= (e) => J.difficulty_level = e,
							options: P(s),
							disabled: q.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: Z.value.sort_order
					}, {
						default: R(() => [C(P(ne), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: q.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("h3", null, "发布设置", -1),
					C(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: Z.value.is_enabled
					}, {
						default: R(() => [C(P(ae), {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => J.is_enabled = e,
							disabled: q.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Z.value.scheduled_local
					}, {
						default: R(() => [C(P(m), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": a[9] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: q.value || !W.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", vt, [C(P(l), {
				model: J,
				rules: P(be),
				"label-position": "top",
				onSubmit: a[14] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "标题",
						prop: "title",
						error: Z.value.title,
						required: ""
					}, {
						default: R(() => [C(P(m), {
							modelValue: J.title,
							"onUpdate:modelValue": a[11] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: q.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "摘要",
						prop: "summary",
						error: Z.value.summary
					}, {
						default: R(() => [z(x("textarea", {
							"onUpdate:modelValue": a[12] ||= (e) => J.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: q.value,
							"aria-invalid": !!Z.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, yt), [[pe, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "正文",
						prop: "body_html",
						error: Z.value.body_html
					}, {
						default: R(() => [C(P(i), {
							modelValue: J.body_html,
							"onUpdate:modelValue": a[13] ||= (e) => J.body_html = e,
							readonly: K.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": R(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(f),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: Fe
							}, null, 8, [
								"model-value",
								"upload",
								"onUpdate:modelValue",
								"onBusyChange"
							])]),
							_: 1
						}, 8, [
							"modelValue",
							"readonly",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])])])),
			C(P(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[18] ||= (e) => A.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: Ce
			}, {
				footer: R(() => [C(P(p), {
					variant: "primary",
					onClick: a[17] ||= (e) => A.value = !1
				}, {
					default: R(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [C(P(l), {
					model: J,
					rules: P(be),
					"label-position": "top",
					onSubmit: a[16] ||= me(() => {}, ["prevent"])
				}, {
					default: R(() => [C(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Z.value.seo_description
					}, {
						default: R(() => [z(x("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": a[15] ||= (e) => J.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: q.value,
							"aria-invalid": !!Z.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, bt), [[pe, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: V.value,
				"onUpdate:modelValue": a[20] ||= (e) => V.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": R(() => [x("span", xt, [C(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [C(P(p), {
					disabled: T.value,
					onClick: a[19] ||= (e) => V.value = !1
				}, {
					default: R(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "warning",
					loading: T.value,
					onClick: Pe
				}, {
					default: R(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [C(P(n), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), U.value ? (k(), v(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: U.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			C(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[23] ||= (e) => de.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[21] ||= (e) => de.value = !1 }, {
					default: R(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: a[22] ||= (e) => se("close")
				}, {
					default: R(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: M.value,
				"onUpdate:modelValue": a[25] ||= (e) => M.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[24] ||= (e) => M.value = !1 }, {
					default: R(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: je
				}, {
					default: R(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, st));
	}
}), [["__scopeId", "data-v-9c3b17b7"]]), Ct = { class: "academy-courses" }, wt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { academyDifficulties: r, academyPublishStates: i, getAcademyList: a, getAcademyMetadata: o } = qe(), s = j(!1), c = j(), l = (e) => t([`cms_academy:${e}`]), u = j(), d = Y(o, (e) => {
			u.value = e;
		}), ne = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "课程ID",
				width: 220
			},
			{
				key: "title",
				dataIndex: "title",
				title: "课程标题",
				width: 240,
				hideable: !1
			},
			{
				key: "categories",
				dataIndex: "categories",
				title: "课程分类",
				width: 220,
				formatter: (e) => (e || []).map((e) => e.name).join(" / ") || "-"
			},
			{
				key: "difficulty_level",
				dataIndex: "difficulty_level",
				title: "难度",
				width: 70,
				formatter: (e) => r.find((t) => t.value === Number(e))?.label || "-"
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 70
			},
			{
				key: "publish_status",
				title: "发布状态",
				width: 100
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 85
			},
			{
				key: "publish_time",
				title: "发布时间",
				width: 180
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 130
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: n
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], re = _(() => [
			...d.fields,
			{
				key: "code",
				label: "课程ID",
				type: "keyword",
				width: 170,
				placeholder: "课程ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "课程标题",
				type: "keyword",
				width: 200,
				placeholder: "课程标题",
				defaultValue: ""
			},
			{
				key: "category_id",
				label: "课程分类",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...(u.value?.categories || []).map((e) => ({
					label: e.name,
					value: e.id
				}))]
			},
			{
				key: "difficulty_level",
				label: "难度",
				type: "select",
				width: 120,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...r]
			},
			{
				key: "publish_status",
				label: "发布状态",
				type: "select",
				width: 150,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...i]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "select",
				width: 130,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			},
			{
				key: "publish_range",
				label: "发布时间",
				type: "date-range",
				width: 240,
				defaultValue: null
			}
		]), { proTableBindings: ie, reload: ae } = d.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: re,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), o = e.publish_range;
				Array.isArray(o) && o.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await a("courses", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), f = d.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, ae(), f();
		}
		return (e, t) => (k(), b("div", Ct, [s.value ? (k(), v(St, {
			key: 0,
			"course-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["course-id"])) : y("", !0), z(C(P(ee), E(P(ie), {
			"auto-refreshable": !1,
			columns: ne,
			"row-key": "id",
			"fill-height": "",
			"columns-configurable": "",
			"show-cell-title": "",
			"aria-label": "课程列表",
			"page-sizes": [
				20,
				50,
				100
			]
		}), {
			"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), v(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: R(() => [C(P(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [t[2] ||= S("新增课程", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [S(N(P(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [S(N(P(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [C(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑课程" : "课程详情",
				"aria-label": l("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [C(P(g), {
					name: l("edit") ? "square-pen" : "panel-right-open",
					size: 15
				}, null, 8, ["name"])]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]),
			_: 1
		}, 16), [[I, !s.value]])]));
	}
}), [["__scopeId", "data-v-8efe9924"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Tt() {
	let e = H().request, t = "/cms/help", n = (n, r = {}) => e.get({
		url: `${t}/metadata`,
		params: r,
		signal: n
	}), r = (n, r, i) => e.get({
		url: `${t}/${n}`,
		params: r,
		signal: i
	}), i = (n, r, i) => e.get({
		url: `${t}/${n}/detail`,
		params: { id: r },
		signal: i
	}), a = (n, r) => e.post({
		url: `${t}/${n}/${r.id ? "edit" : "create"}`,
		params: r
	}, { isOpenRetry: !1 }), o = (n, r, i) => e.post({
		url: `${t}/${n}/delete`,
		params: {
			id: r,
			row_version: i
		}
	}, { isOpenRetry: !1 }), s = f(e, "/cms/help/categories/upload"), c = f(e, "/cms/help/upload"), l = [
		{
			label: "草稿",
			value: "draft"
		},
		{
			label: "定时发布",
			value: "scheduled"
		},
		{
			label: "已发布",
			value: "published"
		}
	];
	function ee(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function u(e) {
		if (e && typeof e == "object") {
			let t = e;
			return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
		}
		return "操作失败，请稍后重试";
	}
	return {
		getHelpMetadata: n,
		getHelpList: r,
		getHelpDetail: i,
		saveHelp: a,
		deleteHelp: o,
		uploadHelpCategoryImage: s,
		uploadHelpCover: c,
		helpPublishStates: l,
		helpCategoryLabel: ee,
		helpError: u
	};
}
//#endregion
//#region src/cms/views/content/help/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var Et = ["aria-checked", "disabled"], Dt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (k(), b("button", {
			type: "button",
			role: "switch",
			class: O(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, N(e.modelValue ? "已启用" : "已停用"), 1)], 10, Et));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Ot = { class: "help-categories" }, kt = ["aria-busy"], At = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, jt = { class: "taxonomy-editor__field" }, Mt = { class: "taxonomy-editor__row" }, Nt = "分类", Pt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { helpError: t, deleteHelp: r, getHelpMetadata: i, getHelpList: a, getHelpDetail: s, saveHelp: c } = Tt(), { hasPermission: ie } = H(), { formatDateTime: ae } = H(), f = (e) => ie([`cms_help_category:${e}`]), h = j(), se = j(), w = Y(i, (e) => {
			h.value = e;
		}), T = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "分类ID",
				width: 220
			},
			{
				key: "parent_id",
				dataIndex: "parent_id",
				title: "父分类",
				width: 180,
				formatter: (e) => h.value?.categories.find((t) => t.id === e)?.name || "一级分类"
			},
			{
				key: "help_count",
				dataIndex: "help_count",
				title: "文章数量",
				width: 100
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 80
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 100
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 150
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: ae
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], D = _(() => [
			...w.fields,
			{
				key: "code",
				label: "分类ID",
				type: "keyword",
				width: 200,
				placeholder: "分类ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "分类名称",
				type: "keyword",
				width: 200,
				placeholder: "分类名称",
				defaultValue: ""
			},
			{
				key: "parent_id",
				label: "父级分类",
				type: "select",
				width: 180,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...(h.value?.categories || []).filter((e) => !e.parent_id).map((e) => ({
					label: e.name,
					value: e.id
				}))]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "segmented",
				width: 200,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			}
		]), { proTableBindings: O, rows: le, reload: A } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, signal: t, reason: n }) => {
				let r = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), i = await q((e, n) => a("categories", {
					...r,
					page_no: e,
					page_size: n
				}, t), t);
				return !t.aborted && (n === "query" || n === "reset") && (M.value = Object.keys(r).length ? new Set(i.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), i;
			}
		})), { visibleRows: de, expanded: M, groups: fe, allExpanded: F, toggle: pe, toggleAll: I } = J(le), L = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			show_on_vip_page: !1,
			sort_order: 10,
			is_enabled: !0
		}), z = ue(L()), B = j(!1), V = j(!1), he = j(!1), U = j(!1), W = j(!1), G = j(""), ve = j(!1), X = j(""), ye = _(() => !f(z.id ? "edit" : "add")), be = _(() => he.value || U.value), xe;
		async function Z(e) {
			xe?.abort(), xe = new AbortController();
			let n = xe;
			Object.assign(z, L(), { id: e || "" }), X.value = "", W.value = !1, G.value = "", ve.value = !1, B.value = !0, V.value = !0;
			try {
				if (se.value = await i(n.signal, { cms_source_type: "platform" }), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (se.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Object.assign(z, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					show_on_vip_page: t.show_on_vip_page ?? !1,
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				});
			} catch (e) {
				n.signal.aborted || (ve.value = !0, X.value = t(e));
			} finally {
				n.signal.aborted || (V.value = !1);
			}
		}
		function Se() {
			return be.value ? !1 : (xe?.abort(), !0);
		}
		function Ce() {
			Se() && (B.value = !1);
		}
		async function Q() {
			if (!(ye.value || be.value || V.value || ve.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					X.value = "请填写分类名称和排序";
					return;
				}
				he.value = !0, X.value = "";
				try {
					await c("categories", {
						name: z.name,
						parent_id: z.parent_id || null,
						show_on_vip_page: !z.parent_id && z.show_on_vip_page,
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), B.value = !1, d.success("保存成功"), await Promise.all([A(), Ee()]);
				} catch (e) {
					X.value = t(e);
				} finally {
					he.value = !1;
				}
			}
		}
		function we() {
			!z.id || !f("delete") || be.value || V.value || ve.value || (G.value = "", W.value = !0);
		}
		async function Te() {
			if (!(!W.value || !z.id || !f("delete") || be.value || V.value || ve.value)) {
				U.value = !0, G.value = "";
				try {
					await r("categories", z.id, z.row_version), W.value = !1, B.value = !1, d.success("分类已删除"), await Promise.all([A(), Ee()]);
				} catch (e) {
					G.value = t(e);
				} finally {
					U.value = !1;
				}
			}
		}
		let $ = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== z.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Ee = w.loadMetadata;
		return ce(() => {
			xe?.abort();
		}), (e, t) => (k(), b("div", Ot, [
			C(P(ee), E(P(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Nt}管理`,
				data: P(de),
				"show-pagination": !1
			}), {
				"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [f("add") ? (k(), v(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Z()
				}, {
					icon: R(() => [C(P(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [S("新增" + N(Nt))]),
					_: 1
				})) : y("", !0), C(P(p), {
					size: "sm",
					disabled: !P(fe).children.size,
					onClick: P(I)
				}, {
					icon: R(() => [C(P(g), {
						name: P(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [S(" " + N(P(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [C(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(fe).children.has(e.id),
					expanded: P(M).has(e.id),
					onToggle: (t) => P(pe)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [C(P(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Nt}` : `${Nt}详情`,
					"aria-label": `编辑${Nt}`,
					onClick: (t) => Z(e.id)
				}, {
					default: R(() => [C(P(g), {
						name: f("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16, ["aria-label", "data"]),
			C(P(u), {
				modelValue: B.value,
				"onUpdate:modelValue": t[6] ||= (e) => B.value = e,
				title: `${z.id ? "编辑" : "新增"}帮助${Nt}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Se
			}, {
				footer: R(() => [
					z.id && f("delete") ? (k(), v(P(p), {
						key: 0,
						variant: "danger",
						disabled: V.value || ve.value || be.value,
						onClick: we
					}, {
						icon: R(() => [C(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [t[10] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						disabled: be.value,
						onClick: Ce
					}, {
						default: R(() => [...t[11] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					ye.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						variant: "primary",
						loading: he.value,
						disabled: V.value || ve.value || U.value,
						onClick: Q
					}, {
						default: R(() => [S("保存" + N(Nt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": V.value
				}, [
					V.value ? (k(), b("div", At, [C(P(g), {
						name: "loader-circle",
						class: "help-spin",
						size: 24
					}), x("span", null, "正在读取" + N(Nt) + "...")])) : y("", !0),
					X.value ? (k(), v(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: X.value
					}, null, 8, ["description"])) : y("", !0),
					!V.value && !ve.value ? (k(), v(P(l), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: me(Q, ["prevent"])
					}, {
						default: R(() => [
							z.id ? (k(), v(P(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: R(() => [C(P(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(P(o), {
								label: `${Nt}名称`,
								required: ""
							}, {
								default: R(() => [C(P(m), {
									modelValue: z.name,
									"onUpdate:modelValue": t[1] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: ye.value || be.value,
									"aria-label": `${Nt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(P(o), { label: "父分类" }, {
								default: R(() => [x("div", jt, [C(P(re), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => z.parent_id = e,
									options: $.value,
									disabled: ye.value || be.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[9] ||= x("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							z.parent_id ? y("", !0) : (k(), v(P(o), {
								key: 1,
								label: "展示在 VIP 页"
							}, {
								default: R(() => [C(Dt, {
									modelValue: z.show_on_vip_page,
									"onUpdate:modelValue": t[3] ||= (e) => z.show_on_vip_page = e,
									disabled: ye.value || be.value,
									"aria-label": "展示在 VIP 页"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})),
							x("div", Mt, [C(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [C(P(ne), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: ye.value || be.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(P(o), { label: "启用状态" }, {
								default: R(() => [C(Dt, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => z.is_enabled = e,
									disabled: ye.value || be.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, kt)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(P(u), {
				modelValue: W.value,
				"onUpdate:modelValue": t[8] ||= (e) => W.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !U.value
			}, {
				footer: R(() => [C(P(p), {
					disabled: U.value,
					onClick: t[7] ||= (e) => W.value = !1
				}, {
					default: R(() => [...t[12] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "danger",
					loading: U.value,
					onClick: Te
				}, {
					default: R(() => [...t[13] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [x("p", null, "确认删除分类“" + N(z.name) + "”？有关联文章或子分类的分类无法删除。", 1), G.value ? (k(), v(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: G.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"])
		]));
	}
}), [["__scopeId", "data-v-9fec6852"]]), Ft = ["aria-busy"], It = { class: "article-editor__header" }, Lt = { class: "article-editor__heading" }, Rt = { class: "article-editor__commands" }, zt = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Bt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Vt = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Ht = {
	key: 1,
	class: "article-editor__failure"
}, Ut = {
	key: 0,
	class: "article-editor__error"
}, Wt = { class: "article-editor__body" }, Gt = { class: "article-editor__settings" }, Kt = { class: "article-editor__related" }, qt = { class: "article-editor__content" }, Jt = ["aria-invalid", "disabled"], Yt = ["aria-invalid", "disabled"], Xt = {
	class: "help-delete-dialog__icon",
	"aria-hidden": "true"
}, Zt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { helpError: a, helpCategoryLabel: s, deleteHelp: c, getHelpDetail: ee, getHelpMetadata: te, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Tt(), { hasPermission: f } = H(), h = t, w = r, T = j(!0), E = j(!1), D = j(!1), O = j(""), A = j(!1), de = j(!1), M = j(!1), fe = j(!1), F = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = j(), L = j("draft"), V = _(() => f(["cms_help:publish"])), U = _(() => !f([`cms_help:${h.articleId ? "edit" : "add"}`]) || !V.value && L.value !== "draft"), W = _(() => f(["cms_help:delete"]) && (V.value || L.value === "draft"));
		async function G() {
			if (!(!W.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await c("articles", q.id, q.row_version), ke = JSON.stringify(q), d.success("文章已删除"), w("saved");
				} catch (e) {
					O.value = a(e), fe.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let K = _(() => U.value || E.value), q = ue({
			id: "",
			row_version: "",
			title: "",
			category_id: "",
			summary: "",
			body_html: "",
			seo_description: "",
			cover_url: "",
			content_source: "",
			author_name: "",
			sort_order: 10,
			is_enabled: !0,
			search_keywords: "",
			helpful_enabled: !0,
			related_content_ids: [],
			scheduled_local: ""
		}), { editorRoot: J, seoInput: ge, fieldRules: Y, fieldErrors: _e, pendingCount: ve, saveError: X, validateSave: ye, setSaveFailure: be, focusFirstError: xe, focusSeoError: Z } = Oe(q, () => I.value?.categories || [], "help", A), Se = j(""), Ce = j(!1), Q = j([]), we = _(() => Q.value.filter((e) => e.id !== h.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function Te() {
			if (!(K.value || Ce.value)) {
				Ce.value = !0;
				try {
					let e = await ie("articles", {
						keyword: Se.value,
						page_size: 100
					}, Ae?.signal), t = Q.value.filter((e) => q.related_content_ids.includes(e.id));
					Q.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					Ae?.signal.aborted || (O.value = a(e));
				} finally {
					Ce.value = !1;
				}
			}
		}
		let $ = _(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Ee = _(() => I.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), De = _({
			get: () => Ee.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), ke = "", Ae;
		function je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Me() {
			Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (I.value = await te(e.signal, { cms_source_type: "platform" }), h.articleId) {
					let t = await ee("articles", h.articleId, e.signal);
					if (I.value = await te(e.signal, { space_id: String(t.space_id) }), F.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(q, { [e]: t[e] });
					q.category_id = t.category_id || "", q.search_keywords = t.search_keywords || "", q.helpful_enabled = t.helpful_enabled ?? !0, q.related_content_ids = t.related_content_ids || [], Q.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) q[e] = t[e] || "";
					q.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", L.value = t.publish_status;
				}
				ke = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (O.value = a(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ne = () => !T.value && !D.value && ke !== JSON.stringify(q);
		function Pe() {
			Ne() ? de.value = !0 : w("close");
		}
		function Fe() {
			L.value === "draft" ? Le("draft") : M.value = !0;
		}
		function Ie() {
			M.value = !1, Le("draft");
		}
		async function Le(e) {
			if (K.value || T.value || D.value || (O.value = "", !await ye(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ae("articles", {
					...q,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ke = JSON.stringify(q), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), w("saved");
			} catch (e) {
				be(e);
			} finally {
				E.value = !1;
			}
			ve.value && await xe();
		}
		function Re(e) {
			O.value = a(e);
		}
		let ze = (e) => {
			Ne() && (e.preventDefault(), e.returnValue = "");
		};
		return he(() => !E.value && (!Ne() || window.confirm("文章有未保存的修改，确定离开？"))), le(() => {
			Me(), window.addEventListener("beforeunload", ze);
		}), ce(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", ze);
		}), (r, a) => (k(), b("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			x("header", It, [
				C(P(p), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: E.value,
					onClick: Pe
				}, {
					default: R(() => [C(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", Lt, [x("h2", null, N(t.articleId ? "编辑文章" : "新增文章"), 1), x("span", null, N(I.value?.source_locale || "zh-CN") + " · " + N(F.value), 1)]),
				x("div", Rt, [
					t.articleId && W.value ? (k(), v(P(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: a[0] ||= (e) => fe.value = !0
					}, {
						default: R(() => [...a[29] ||= [S("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => A.value = !0
					}, {
						icon: R(() => [C(P(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [a[30] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					U.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: Fe
					}, {
						icon: R(() => [C(P(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [a[31] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(X) ? (k(), b("span", zt, N(P(X)), 1)) : y("", !0),
					!U.value && P(ve) ? (k(), b("span", Bt, "还有 " + N(P(ve)) + " 项待完善", 1)) : y("", !0),
					!U.value && V.value ? (k(), v(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value,
						loading: E.value,
						onClick: a[2] ||= (e) => Le(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [C(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [S(N(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			T.value ? (k(), b("div", Vt, [C(P(g), {
				name: "loader-circle",
				class: "help-spin",
				size: 28
			}), a[32] ||= x("span", null, "正在读取文章资料...", -1)])) : D.value ? (k(), b("div", Ht, [C(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), C(P(p), { onClick: Me }, {
				default: R(() => [...a[33] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (k(), b(se, { key: 2 }, [O.value ? (k(), b("div", Ut, [C(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Wt, [x("aside", Gt, [C(P(l), {
				model: q,
				rules: P(Y),
				"label-position": "top",
				onSubmit: a[13] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "文章分类",
						prop: "category_id",
						error: P(_e).category_id,
						required: ""
					}, {
						default: R(() => [C(P(re), {
							modelValue: De.value,
							"onUpdate:modelValue": a[3] ||= (e) => De.value = e,
							options: $.value,
							placeholder: Ee.value ? "原分类：" + Ee.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: K.value,
							"aria-label": "文章分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[36] ||= x("h3", null, "文章设置", -1),
					C(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(_e).content_source
					}, {
						default: R(() => [C(P(m), {
							modelValue: q.content_source,
							"onUpdate:modelValue": a[4] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: K.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(_e).author_name
					}, {
						default: R(() => [C(P(m), {
							modelValue: q.author_name,
							"onUpdate:modelValue": a[5] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: K.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(_e).sort_order
					}, {
						default: R(() => [C(P(ne), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": a[6] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: K.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[37] ||= x("h3", null, "发布设置", -1),
					C(P(o), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: P(_e).search_keywords
					}, {
						default: R(() => [C(P(m), {
							modelValue: q.search_keywords,
							"onUpdate:modelValue": a[7] ||= (e) => q.search_keywords = e,
							maxlength: 2e3,
							disabled: K.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: P(_e).helpful_enabled
					}, {
						default: R(() => [C(Dt, {
							modelValue: q.helpful_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => q.helpful_enabled = e,
							disabled: K.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "相关文章",
						prop: "related_content_ids",
						error: P(_e).related_content_ids
					}, {
						default: R(() => [x("div", Kt, [
							C(P(m), {
								modelValue: Se.value,
								"onUpdate:modelValue": a[9] ||= (e) => Se.value = e,
								disabled: K.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: B(me(Te, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							C(P(p), {
								size: "sm",
								disabled: K.value,
								loading: Ce.value,
								onClick: Te
							}, {
								default: R(() => [...a[34] ||= [S("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							C(P(re), {
								modelValue: q.related_content_ids,
								"onUpdate:modelValue": a[10] ||= (e) => q.related_content_ids = e,
								options: we.value,
								multiple: "",
								clearable: "",
								disabled: K.value,
								"aria-label": "相关文章"
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							]),
							a[35] ||= x("p", { class: "article-editor__hint" }, " 最多 20 篇，按选择顺序展示。可关联草稿，前台须按发布状态过滤。 ", -1)
						])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(_e).is_enabled
					}, {
						default: R(() => [C(Dt, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": a[11] ||= (e) => q.is_enabled = e,
							disabled: K.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(_e).scheduled_local
					}, {
						default: R(() => [C(P(m), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": a[12] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: K.value || !V.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[38] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", qt, [C(P(l), {
				model: q,
				rules: P(Y),
				"label-position": "top",
				onSubmit: a[17] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "标题",
						prop: "title",
						error: P(_e).title,
						required: ""
					}, {
						default: R(() => [C(P(m), {
							modelValue: q.title,
							"onUpdate:modelValue": a[14] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: K.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(_e).summary
					}, {
						default: R(() => [z(x("textarea", {
							"onUpdate:modelValue": a[15] ||= (e) => q.summary = e,
							"aria-invalid": !!P(_e).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: K.value,
							"aria-label": "文章摘要"
						}, null, 8, Jt), [[pe, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(_e).body_html
					}, {
						default: R(() => [C(P(i), {
							modelValue: q.body_html,
							"onUpdate:modelValue": a[16] ||= (e) => q.body_html = e,
							readonly: U.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": R(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(oe),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: Re
							}, null, 8, [
								"model-value",
								"upload",
								"onUpdate:modelValue",
								"onBusyChange"
							])]),
							_: 1
						}, 8, [
							"modelValue",
							"readonly",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])])])], 64)),
			C(P(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[21] ||= (e) => A.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [C(P(p), {
					variant: "primary",
					onClick: a[20] ||= (e) => A.value = !1
				}, {
					default: R(() => [...a[39] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [C(P(l), {
					model: q,
					rules: P(Y),
					"label-position": "top",
					onSubmit: a[19] ||= me(() => {}, ["prevent"])
				}, {
					default: R(() => [C(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(_e).seo_description
					}, {
						default: R(() => [z(x("textarea", {
							ref_key: "seoInput",
							ref: ge,
							"onUpdate:modelValue": a[18] ||= (e) => q.seo_description = e,
							"aria-invalid": !!P(_e).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: K.value,
							"aria-label": "SEO 描述"
						}, null, 8, Yt), [[pe, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[23] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": R(() => [x("span", Xt, [C(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [C(P(p), {
					disabled: E.value,
					onClick: a[22] ||= (e) => fe.value = !1
				}, {
					default: R(() => [...a[40] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "warning",
					loading: E.value,
					onClick: G
				}, {
					default: R(() => [...a[41] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [C(P(n), {
					class: "help-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这条文章吗？删除后将不再展示，请谨慎操作。"
				})]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			C(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[26] ||= (e) => de.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[24] ||= (e) => de.value = !1 }, {
					default: R(() => [...a[42] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: a[25] ||= (e) => w("close")
				}, {
					default: R(() => [...a[43] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: M.value,
				"onUpdate:modelValue": a[28] ||= (e) => M.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[27] ||= (e) => M.value = !1 }, {
					default: R(() => [...a[44] ||= [S("取消", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: Ie
				}, {
					default: R(() => [...a[45] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Ft));
	}
}), [["__scopeId", "data-v-2d1e391f"]]), Qt = { class: "help-articles" }, $t = {
	key: 0,
	class: "help-statistics-note"
}, en = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let t = H(), { helpPublishStates: n, helpCategoryLabel: r, getHelpList: i, getHelpMetadata: a } = Tt(), { hasPermission: o } = H(), { formatDateTime: s } = H(), c = j(!1), l = j(), u = (e) => o([`cms_help:${e}`]), d = j(), ne = Y(a, (e) => {
			d.value = e;
		}), re = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "文章ID",
				width: 220
			},
			{
				key: "title",
				dataIndex: "title",
				title: "文章标题",
				width: 240,
				hideable: !1
			},
			{
				key: "category_id",
				dataIndex: "category_id",
				title: "文章分类",
				width: 220,
				formatter: (e) => r(d.value, e)
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 70
			},
			{
				key: "view_count",
				dataIndex: "view_count",
				title: "浏览量",
				width: 90,
				formatter: (e) => e == null ? "—" : String(e)
			},
			{
				key: "vote_count",
				dataIndex: "vote_count",
				title: "评价数",
				width: 90,
				formatter: (e) => e == null ? "—" : String(e)
			},
			{
				key: "helpful_rate",
				dataIndex: "helpful_rate",
				title: "有帮助率",
				width: 100,
				formatter: (e) => e == null ? "—" : `${Number(e).toFixed(1)}%`
			},
			{
				key: "publish_status",
				title: "发布状态",
				width: 100
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 85
			},
			{
				key: "publish_time",
				title: "发布时间",
				width: 180
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 130
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: s
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], ie = _(() => [
			...ne.fields,
			{
				key: "code",
				label: "文章ID",
				type: "keyword",
				width: 170,
				placeholder: "文章ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "文章标题",
				type: "keyword",
				width: 200,
				placeholder: "文章标题",
				defaultValue: ""
			},
			{
				key: "category_id",
				label: "文章分类",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...(d.value?.categories || []).map((e) => ({
					label: r(d.value, e.id),
					value: e.id
				}))]
			},
			{
				key: "publish_status",
				label: "发布状态",
				type: "select",
				width: 150,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...n]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "select",
				width: 130,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			},
			{
				key: "publish_range",
				label: "发布时间",
				type: "date-range",
				width: 240,
				defaultValue: null
			}
		]), { proTableBindings: ae, reload: f } = ne.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ie,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), o = e.publish_range;
				Array.isArray(o) && o.length === 2 && (a.published_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), a.published_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await i("articles", {
					...a,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), m = ne.loadMetadata;
		function h(e) {
			l.value = e, c.value = !0;
		}
		function se() {
			c.value = !1, f(), m();
		}
		return (e, r) => (k(), b("div", Qt, [
			!c.value && P(t).mode === "platform" ? (k(), b("p", $t, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : y("", !0),
			c.value ? (k(), v(Zt, {
				key: 1,
				"article-id": l.value,
				onClose: r[0] ||= (e) => c.value = !1,
				onSaved: se
			}, null, 8, ["article-id"])) : y("", !0),
			z(C(P(ee), E(P(ae), {
				"auto-refreshable": !1,
				columns: re,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": "文章列表",
				"page-sizes": [
					20,
					50,
					100
				]
			}), {
				"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [u("add") ? (k(), v(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[1] ||= (e) => h()
				}, {
					icon: R(() => [C(P(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [r[2] ||= S("新增文章", -1)]),
					_: 1
				})) : y("", !0)]),
				"cell-publish_status": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: R(() => [S(N(P(n).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": R(({ row: e }) => [S(N(P(s)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": R(({ row: e }) => [C(P(p), {
					size: "sm",
					"icon-only": "",
					title: u("edit") ? "编辑文章" : "文章详情",
					"aria-label": u("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => h(e.id)
				}, {
					default: R(() => [C(P(g), {
						name: u("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16), [[I, !c.value]])
		]));
	}
}), [["__scopeId", "data-v-9671264b"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function tn() {
	let e = H().request, t = "/cms/feedback", n = (n, r) => e.get({
		url: `${t}/list`,
		params: n,
		signal: r
	}), r = (n, r = {}) => e.get({
		url: `${t}/metadata`,
		params: r,
		signal: n
	}), i = (n, r) => e.get({
		url: `${t}/detail`,
		params: { id: n },
		signal: r
	}), a = (n, r, i) => e.get({
		url: `${t}/attachment`,
		params: {
			id: n,
			attachment_id: r
		},
		signal: i
	}), o = [
		{
			label: "商户",
			value: "merchant"
		},
		{
			label: "白标",
			value: "white_label"
		},
		{
			label: "平台",
			value: "platform"
		}
	], s = (e) => o.find((t) => t.value === e)?.label || "—";
	function c(e) {
		let t = e;
		return Object.values(t?.errors || {}).flat()[0] || t?.message || "读取失败，请稍后重试";
	}
	return {
		getFeedbackList: n,
		getFeedbackMetadata: r,
		getFeedbackDetail: i,
		getFeedbackAttachment: a,
		feedbackSourceTypes: o,
		feedbackSourceLabel: s,
		feedbackError: c
	};
}
//#endregion
//#region src/cms/views/content/feedback/list/index.vue?vue&type=script&setup=true&lang.ts
var nn = { class: "feedback-page" }, rn = ["aria-busy"], an = {
	key: 0,
	role: "status"
}, on = { class: "feedback-info" }, sn = { class: "feedback-content" }, cn = {
	key: 0,
	class: "muted"
}, ln = { class: "attachment-title" }, un = ["src", "alt"], dn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = tn(), { formatDateTime: l } = H(), d = j({
			scenes: [],
			issues: []
		}), ne = Y(r, (e) => {
			d.value = e;
		}), re = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "反馈ID",
				width: 200
			},
			{
				key: "public_user_id_snapshot",
				dataIndex: "public_user_id_snapshot",
				title: "UID",
				width: 120
			},
			{
				key: "username_snapshot",
				dataIndex: "username_snapshot",
				title: "用户账号",
				width: 150
			},
			{
				key: "source_type",
				title: "用户来源类型",
				width: 90
			},
			{
				key: "source_name_snapshot",
				dataIndex: "source_name_snapshot",
				title: "用户来源名称",
				width: 140
			},
			{
				key: "category",
				title: "业务场景 / 问题分类",
				width: 190,
				formatter: (e, t) => `${t.scene_name_snapshot} / ${t.issue_category_name_snapshot}`
			},
			{
				key: "content",
				dataIndex: "content",
				title: "反馈内容",
				width: 340
			},
			{
				key: "contact_display",
				dataIndex: "contact_display",
				title: "联系方式",
				width: 180
			},
			{
				key: "submitted_at",
				dataIndex: "submitted_at",
				title: "提交时间",
				width: 180,
				formatter: l
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				fixed: "right",
				align: "center",
				hideable: !1
			}
		], ie = _(() => [
			...ne.fields,
			{
				key: "code",
				label: "反馈ID",
				type: "keyword",
				width: 180,
				placeholder: "反馈ID",
				defaultValue: ""
			},
			{
				key: "uid",
				label: "UID",
				type: "keyword",
				width: 160,
				placeholder: "UID（精确查询）",
				defaultValue: ""
			},
			{
				key: "source_name",
				label: "用户来源名称",
				type: "keyword",
				width: 180,
				placeholder: "搜索用户来源名称",
				defaultValue: ""
			},
			{
				key: "source_type",
				label: "用户来源类型",
				type: "select",
				width: 140,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...o]
			},
			{
				key: "scene_id",
				label: "业务场景",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...d.value.scenes.map((e) => ({
					label: e.name,
					value: e.id
				}))]
			},
			{
				key: "issue_category_id",
				label: "问题分类",
				type: "select",
				width: 180,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...d.value.issues.map((e) => ({
					label: `${d.value.scenes.find((t) => t.id === e.scene_id)?.name || "—"} / ${e.name}`,
					value: e.id
				}))]
			},
			{
				key: "submitted_range",
				label: "提交时间",
				type: "date-range",
				width: 240,
				defaultValue: null
			}
		]), { proTableBindings: ae } = ne.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ie,
			request: async ({ filters: e, page: n, pageSize: r, signal: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "submitted_range" && t !== "" && t != null)), o = e.submitted_range;
				Array.isArray(o) && o.length === 2 && (a.submitted_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), a.submitted_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await t({
					...a,
					page_no: n,
					page_size: r
				}, i);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), f = j(!1), m = j(!1), h = j(""), w = j(), T = j({}), D = j(""), O;
		async function le(e) {
			O?.abort();
			let t = new AbortController();
			O = t, w.value = void 0, T.value = {}, h.value = "", D.value = "", f.value = !0, m.value = !0;
			try {
				let n = await i(e, t.signal);
				t.signal.aborted || (w.value = n);
			} catch (e) {
				t.signal.aborted || (h.value = c(e));
			} finally {
				t.signal.aborted || (m.value = !1);
			}
		}
		async function A(e) {
			let t = O, n = w.value?.id;
			if (!(!t || !n || D.value)) {
				D.value = e, h.value = "";
				try {
					let r = await a(n, e, t.signal);
					!t.signal.aborted && /^data:image\/(png|jpeg|webp|svg\+xml|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/.test(r.data_url) && (T.value[e] = r.data_url);
				} catch (e) {
					t.signal.aborted || (h.value = c(e));
				} finally {
					t.signal.aborted || (D.value = "");
				}
			}
		}
		return L(f, (e) => {
			e || (O?.abort(), w.value = void 0, T.value = {}, h.value = "");
		}), ce(() => {
			O?.abort();
		}), (e, t) => (k(), b("div", nn, [C(P(ee), E(P(ae), {
			"auto-refreshable": !1,
			columns: re,
			"row-key": "id",
			"fill-height": "",
			"columns-configurable": "",
			"show-cell-title": "",
			"aria-label": "意见反馈",
			"page-sizes": [
				20,
				50,
				100
			]
		}), {
			"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"cell-source_type": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: R(() => [S(N(P(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": R(({ row: e }) => [C(P(p), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => le(e.id)
			}, {
				default: R(() => [C(P(g), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), C(P(u), {
			modelValue: f.value,
			"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
			title: "反馈详情",
			subtitle: w.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: R(() => [C(P(p), { onClick: t[0] ||= (e) => f.value = !1 }, {
				default: R(() => [...t[14] ||= [S("关闭", -1)]]),
				_: 1
			})]),
			default: R(() => [x("div", {
				class: "feedback-detail",
				"aria-busy": m.value
			}, [
				m.value ? (k(), b("p", an, "正在读取反馈…")) : y("", !0),
				h.value ? (k(), v(P(n), {
					key: 1,
					type: "error",
					closable: !1,
					description: h.value
				}, null, 8, ["description"])) : y("", !0),
				w.value && !m.value ? (k(), b(se, { key: 2 }, [
					x("dl", on, [
						x("div", null, [t[2] ||= x("dt", null, "UID", -1), x("dd", null, N(w.value.public_user_id_snapshot), 1)]),
						x("div", null, [t[3] ||= x("dt", null, "用户账号", -1), x("dd", null, N(w.value.username_snapshot || "—"), 1)]),
						x("div", null, [t[4] ||= x("dt", null, "来源类型", -1), x("dd", null, N(P(s)(w.value.source_type)), 1)]),
						x("div", null, [t[5] ||= x("dt", null, "来源名称", -1), x("dd", null, N(w.value.source_name_snapshot || "—"), 1)]),
						x("div", null, [t[6] ||= x("dt", null, "业务场景", -1), x("dd", null, N(w.value.scene_name_snapshot), 1)]),
						x("div", null, [t[7] ||= x("dt", null, "问题分类", -1), x("dd", null, N(w.value.issue_category_name_snapshot), 1)]),
						x("div", null, [t[8] ||= x("dt", null, "联系方式（脱敏）", -1), x("dd", null, N(w.value.contact_display), 1)]),
						x("div", null, [t[9] ||= x("dt", null, "提交时间", -1), x("dd", null, N(P(l)(w.value.submitted_at)), 1)])
					]),
					x("section", null, [t[10] ||= x("h3", null, "反馈内容", -1), x("div", sn, N(w.value.content), 1)]),
					x("section", null, [
						x("h3", null, [t[11] ||= S(" 附件 ", -1), x("span", null, N(w.value.attachments?.length || 0), 1)]),
						w.value.attachments?.length ? y("", !0) : (k(), b("p", cn, "暂无附件")),
						(k(!0), b(se, null, de(w.value.attachments, (e) => (k(), b("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [x("div", ln, [x("span", null, N(e.original_name || "图片附件") + " · " + N(Math.ceil(e.byte_size / 1024)) + " KB", 1), C(P(p), {
							size: "sm",
							loading: D.value === e.id,
							onClick: (t) => A(e.id)
						}, {
							default: R(() => [...t[12] ||= [S("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), T.value[e.id] ? (k(), b("img", {
							key: 0,
							src: T.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, un)) : y("", !0)]))), 128))
					]),
					t[13] ||= x("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : y("", !0)
			], 8, rn)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-750f3a8a"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function fn() {
	let e = H().request, t = "/cms/announcement", n = (n, r = {}) => e.get({
		url: `${t}/metadata`,
		params: r,
		signal: n
	}), r = (n, r, i) => e.get({
		url: `${t}/${n}`,
		params: r,
		signal: i
	}), i = (n, r, i) => e.get({
		url: `${t}/${n}/detail`,
		params: { id: r },
		signal: i
	}), a = (n, r) => e.post({
		url: `${t}/${n}/${r.id ? "edit" : "create"}`,
		params: r
	}, { isOpenRetry: !1 }), o = (n, r, i) => e.post({
		url: `${t}/${n}/delete`,
		params: {
			id: r,
			row_version: i
		}
	}, { isOpenRetry: !1 }), s = f(e, "/cms/announcement/upload"), c = f(e, "/cms/announcement/categories/upload"), l = [
		{
			label: "草稿",
			value: "draft"
		},
		{
			label: "定时发布",
			value: "scheduled"
		},
		{
			label: "已发布",
			value: "published"
		}
	];
	function ee(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function u(e) {
		if (e && typeof e == "object") {
			let t = e;
			return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
		}
		return "操作失败，请稍后重试";
	}
	return {
		getAnnouncementMetadata: n,
		getAnnouncementList: r,
		getAnnouncementDetail: i,
		saveAnnouncement: a,
		deleteAnnouncement: o,
		uploadAnnouncementCover: s,
		uploadAnnouncementCategoryImage: c,
		announcementPublishStates: l,
		announcementCategoryLabel: ee,
		announcementError: u
	};
}
//#endregion
//#region src/cms/views/content/announcement/categories/index.vue?vue&type=script&setup=true&lang.ts
var pn = { class: "announcement-categories" }, mn = ["aria-busy"], hn = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, gn = { class: "taxonomy-editor__field" }, _n = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, vn = ["value", "disabled"], yn = ["src"], bn = {
	key: 0,
	class: "announcement-hint"
}, xn = { class: "taxonomy-editor__row" }, Sn = "分类", Cn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: r } = H(), { announcementError: i, deleteAnnouncement: a, getAnnouncementMetadata: s, getAnnouncementList: c, getAnnouncementDetail: ie, saveAnnouncement: ae } = fn(), f = (e) => t([`cms_announcement_category:${e}`]), h = j(), w = j(), T = Y(s, (e) => {
			h.value = e;
		}), D = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "分类ID",
				width: 220
			},
			{
				key: "parent_id",
				dataIndex: "parent_id",
				title: "父分类",
				width: 180,
				formatter: (e) => h.value?.categories.find((t) => t.id === e)?.name || "一级分类"
			},
			{
				key: "announcement_count",
				dataIndex: "announcement_count",
				title: "公告数量",
				width: 100
			},
			{
				key: "sort_order",
				dataIndex: "sort_order",
				title: "排序",
				width: 80
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 100
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 150
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: r
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], O = [
			...T.fields,
			{
				key: "code",
				label: "分类ID",
				type: "keyword",
				width: 200,
				placeholder: "分类ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "分类名称",
				type: "keyword",
				width: 200,
				placeholder: "分类名称",
				defaultValue: ""
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "segmented",
				width: 200,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			}
		], { proTableBindings: le, rows: A, reload: M } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: O,
			request: async ({ filters: e, signal: t, reason: n }) => {
				let r = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), i = await q((e, n) => c("categories", {
					...r,
					page_no: e,
					page_size: n
				}, t), t);
				return !t.aborted && (n === "query" || n === "reset") && (pe.value = Object.keys(r).length ? new Set(i.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), i;
			}
		})), { visibleRows: F, expanded: pe, groups: I, allExpanded: L, toggle: B, toggleAll: V } = J(A), he = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), U = ue(he()), W = j(), G = _(() => {
			let e = w.value?.category_image_presets || [], t = W.value;
			return t && !e.some((e) => e.media_id === t.media_id) ? [t, ...e] : e;
		}), ve = j(!1), X = j(!1), be = j(!1), xe = j(!1), Z = j(!1), Se = j(""), Ce = j(!1), Q = j(""), we = j(!1), Te = _(() => !f(U.id ? "edit" : "add")), $ = _(() => be.value || xe.value), Ee = "", De;
		async function Oe(e) {
			De?.abort(), De = new AbortController();
			let t = De;
			W.value = void 0, Object.assign(U, he(), { id: e || "" }), Q.value = "", Z.value = !1, Se.value = "", Ce.value = !1, ve.value = !0, X.value = !0, Ee = JSON.stringify(U);
			try {
				if (w.value = await s(t.signal, { cms_source_type: "platform" }), !e || t.signal.aborted) return;
				let n = await ie("categories", e, t.signal);
				if (w.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				n.image_media_id && n.image_url && (W.value = {
					media_id: n.image_media_id,
					url: n.image_url,
					name: "当前图片"
				}), Object.assign(U, {
					image_media_id: n.image_media_id || "",
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), Ee = JSON.stringify(U);
			} catch (e) {
				t.signal.aborted || (Ce.value = !0, Q.value = i(e));
			} finally {
				t.signal.aborted || (X.value = !1);
			}
		}
		function ke() {
			return $.value ? !1 : !X.value && !Ce.value && JSON.stringify(U) !== Ee ? (we.value = !0, !1) : (De?.abort(), !0);
		}
		function Ae() {
			ke() && (ve.value = !1);
		}
		function je() {
			De?.abort(), we.value = !1, ve.value = !1;
		}
		async function Me() {
			if (!(Te.value || $.value || X.value || Ce.value)) {
				if (!U.name.trim() || U.sort_order === null) {
					Q.value = "请填写分类名称和排序";
					return;
				}
				be.value = !0, Q.value = "";
				try {
					await ae("categories", {
						name: U.name,
						parent_id: U.parent_id || null,
						...!U.parent_id && U.image_media_id && U.image_media_id !== W.value?.media_id ? { image_media_id: U.image_media_id } : {},
						sort_order: U.sort_order,
						is_enabled: U.is_enabled,
						id: U.id || void 0,
						row_version: U.id ? U.row_version : void 0
					}), ve.value = !1, d.success("保存成功"), await Promise.all([M(), Ie()]);
				} catch (e) {
					Q.value = i(e);
				} finally {
					be.value = !1;
				}
			}
		}
		function Ne() {
			!U.id || !f("delete") || $.value || X.value || Ce.value || (Se.value = "", Z.value = !0);
		}
		async function Pe() {
			if (!(!Z.value || !U.id || !f("delete") || $.value || X.value || Ce.value)) {
				xe.value = !0, Se.value = "";
				try {
					await a("categories", U.id, U.row_version), Z.value = !1, ve.value = !1, d.success("分类已删除"), await Promise.all([M(), Ie()]);
				} catch (e) {
					Se.value = i(e);
				} finally {
					xe.value = !1;
				}
			}
		}
		let Fe = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(w.value?.categories || []).filter((e) => !e.parent_id && e.id !== U.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Ie = T.loadMetadata;
		return ce(() => {
			De?.abort();
		}), (e, t) => (k(), b("div", pn, [
			C(P(ee), E(P(le), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Sn}管理`,
				data: P(F),
				"show-pagination": !1
			}), {
				"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [f("add") ? (k(), v(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Oe()
				}, {
					icon: R(() => [C(P(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [S("新增" + N(Sn))]),
					_: 1
				})) : y("", !0), C(P(p), {
					size: "sm",
					disabled: !P(I).children.size,
					onClick: P(V)
				}, {
					icon: R(() => [C(P(g), {
						name: P(L) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [S(" " + N(P(L) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [C(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(I).children.has(e.id),
					expanded: P(pe).has(e.id),
					onToggle: (t) => P(B)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [C(P(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Sn}` : `${Sn}详情`,
					"aria-label": f("edit") ? `编辑${Sn}` : `${Sn}详情`,
					onClick: (t) => Oe(e.id)
				}, {
					default: R(() => [C(P(g), {
						name: f("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16, ["aria-label", "data"]),
			C(P(u), {
				modelValue: ve.value,
				"onUpdate:modelValue": t[6] ||= (e) => ve.value = e,
				title: `${U.id ? "编辑" : "新增"}公告${Sn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": ke
			}, {
				footer: R(() => [
					U.id && f("delete") ? (k(), v(P(p), {
						key: 0,
						variant: "danger",
						disabled: X.value || Ce.value || $.value,
						onClick: Ne
					}, {
						icon: R(() => [C(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [t[12] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						disabled: $.value,
						onClick: Ae
					}, {
						default: R(() => [...t[13] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Te.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						variant: "primary",
						loading: be.value,
						disabled: X.value || Ce.value || xe.value,
						onClick: Me
					}, {
						default: R(() => [S("保存" + N(Sn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": X.value
				}, [
					X.value ? (k(), b("div", hn, [C(P(g), {
						name: "loader-circle",
						class: "announcement-spin",
						size: 24
					}), x("span", null, "正在读取" + N(Sn) + "...")])) : y("", !0),
					Q.value ? (k(), v(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Q.value
					}, null, 8, ["description"])) : y("", !0),
					!X.value && !Ce.value ? (k(), v(P(l), {
						key: 2,
						model: U,
						"label-position": "top",
						onSubmit: me(Me, ["prevent"])
					}, {
						default: R(() => [
							U.id ? (k(), v(P(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: R(() => [C(P(m), {
									"model-value": U.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(P(o), {
								label: `${Sn}名称`,
								required: ""
							}, {
								default: R(() => [C(P(m), {
									modelValue: U.name,
									"onUpdate:modelValue": t[1] ||= (e) => U.name = e,
									maxlength: 120,
									disabled: Te.value || $.value,
									"aria-label": `${Sn}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(P(o), { label: "父分类" }, {
								default: R(() => [x("div", gn, [C(P(re), {
									modelValue: U.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => U.parent_id = e,
									options: Fe.value,
									disabled: Te.value || $.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[11] ||= x("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							U.parent_id ? y("", !0) : (k(), v(P(o), {
								key: 1,
								label: "分类图片"
							}, {
								default: R(() => [x("div", _n, [(k(!0), b(se, null, de(G.value, (e) => (k(), b("label", { key: e.media_id }, [
									z(x("input", {
										"onUpdate:modelValue": t[3] ||= (e) => U.image_media_id = e,
										type: "radio",
										name: "announcement-category-image",
										value: e.media_id,
										disabled: Te.value || $.value
									}, null, 8, vn), [[fe, U.image_media_id]]),
									x("img", {
										src: e.url,
										alt: ""
									}, null, 8, yn),
									x("span", null, N(e.name), 1)
								]))), 128)), G.value.length ? y("", !0) : (k(), b("span", bn, "暂无可选图片"))])]),
								_: 1
							})),
							x("div", xn, [C(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [C(P(ne), {
									modelValue: U.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => U.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Te.value || $.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(P(o), { label: "启用状态" }, {
								default: R(() => [C(ye, {
									modelValue: U.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => U.is_enabled = e,
									disabled: Te.value || $.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, mn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(P(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": t[8] ||= (e) => Z.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !xe.value
			}, {
				footer: R(() => [C(P(p), {
					disabled: xe.value,
					onClick: t[7] ||= (e) => Z.value = !1
				}, {
					default: R(() => [...t[14] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "danger",
					loading: xe.value,
					onClick: Pe
				}, {
					default: R(() => [...t[15] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [x("p", null, "确认删除分类“" + N(U.name) + "”？有关联公告或子分类的分类无法删除。", 1), Se.value ? (k(), v(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Se.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(P(u), {
				modelValue: we.value,
				"onUpdate:modelValue": t[10] ||= (e) => we.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: t[9] ||= (e) => we.value = !1 }, {
					default: R(() => [...t[16] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: je
				}, {
					default: R(() => [...t[17] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-b01b7652"]]), wn = ["aria-busy"], Tn = { class: "article-editor__header" }, En = { class: "article-editor__heading" }, Dn = { class: "article-editor__commands" }, On = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, kn = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, An = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, jn = {
	key: 1,
	class: "article-editor__failure"
}, Mn = {
	key: 0,
	class: "article-editor__error"
}, Nn = { class: "article-editor__body" }, Pn = { class: "article-editor__settings" }, Fn = { class: "article-editor__content" }, In = ["aria-invalid", "disabled"], Ln = ["aria-invalid", "disabled"], Rn = {
	class: "announcement-delete-dialog__icon",
	"aria-hidden": "true"
}, zn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = H(), { announcementError: s, announcementCategoryLabel: c, deleteAnnouncement: ee, getAnnouncementDetail: te, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = fn(), f = t, h = r, w = j(!0), T = j(!1), E = j(!1), D = j(""), O = j(!1), A = j(!1), de = j(!1), M = j(!1), fe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = j(), I = j("draft"), L = _(() => a(["cms_announcement:publish"])), B = _(() => !a([`cms_announcement:${f.articleId ? "edit" : "add"}`]) || !L.value && I.value !== "draft"), V = _(() => a(["cms_announcement:delete"]) && (L.value || I.value === "draft"));
		async function U() {
			if (!(!V.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await ee("articles", G.id, G.row_version), Ce = JSON.stringify(G), d.success("公告已删除"), h("saved");
				} catch (e) {
					D.value = s(e), M.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let W = _(() => B.value || T.value), G = ue({
			id: "",
			row_version: "",
			title: "",
			category_id: "",
			summary: "",
			body_html: "",
			seo_description: "",
			cover_url: "",
			content_source: "",
			author_name: "",
			sort_order: 10,
			is_enabled: !0,
			helpful_enabled: !0,
			scheduled_local: ""
		}), { editorRoot: K, seoInput: q, fieldRules: J, fieldErrors: ge, pendingCount: Y, saveError: _e, validateSave: ve, setSaveFailure: X, focusFirstError: ye, focusSeoError: be } = Oe(G, () => F.value?.categories || [], "announcement", O), xe = _(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Z = _(() => F.value?.categories.find((e) => e.id === G.category_id && e.parent_id == null)), Se = _({
			get: () => Z.value ? "" : G.category_id,
			set: (e) => {
				G.category_id = e;
			}
		}), Ce = "", Q;
		function we(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Te() {
			Q?.abort(), Q = new AbortController();
			let e = Q;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (F.value = await ie(e.signal, { cms_source_type: "platform" }), f.articleId) {
					let t = await te("articles", f.articleId, e.signal);
					if (F.value = await ie(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(G, { [e]: t[e] });
					G.category_id = t.category_id || "", G.helpful_enabled = t.helpful_enabled ?? !0;
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) G[e] = t[e] || "";
					G.scheduled_local = t.publish_status === "scheduled" ? we(t.scheduled_at) : "", I.value = t.publish_status;
				}
				Ce = JSON.stringify(G);
			} catch (t) {
				e.signal.aborted || (D.value = s(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let $ = () => !w.value && !E.value && Ce !== JSON.stringify(G);
		function Ee() {
			$() ? A.value = !0 : h("close");
		}
		function De() {
			I.value === "draft" ? Ae("draft") : de.value = !0;
		}
		function ke() {
			de.value = !1, Ae("draft");
		}
		async function Ae(e) {
			if (W.value || w.value || E.value || (D.value = "", !await ve(e))) return;
			let t = G.scheduled_local ? new Date(G.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ae("articles", {
					...G,
					id: G.id || void 0,
					row_version: G.id ? G.row_version : void 0,
					category_id: G.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Ce = JSON.stringify(G), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), h("saved");
			} catch (e) {
				X(e);
			} finally {
				T.value = !1;
			}
			Y.value && await ye();
		}
		function je(e) {
			D.value = s(e);
		}
		let Me = (e) => {
			$() && (e.preventDefault(), e.returnValue = "");
		};
		return he(() => !T.value && (!$() || window.confirm("公告有未保存的修改，确定离开？"))), le(() => {
			Te(), window.addEventListener("beforeunload", Me);
		}), ce(() => {
			Q?.abort(), window.removeEventListener("beforeunload", Me);
		}), (r, a) => (k(), b("section", {
			ref_key: "editorRoot",
			ref: K,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", Tn, [
				C(P(p), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: T.value,
					onClick: Ee
				}, {
					default: R(() => [C(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", En, [x("h2", null, N(t.articleId ? "编辑公告" : "新增公告"), 1), x("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				x("div", Dn, [
					t.articleId && V.value ? (k(), v(P(p), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value,
						onClick: a[0] ||= (e) => M.value = !0
					}, {
						default: R(() => [...a[26] ||= [S("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(P(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => O.value = !0
					}, {
						icon: R(() => [C(P(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [a[27] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? y("", !0) : (k(), v(P(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value,
						onClick: De
					}, {
						icon: R(() => [C(P(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [a[28] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(_e) ? (k(), b("span", On, N(P(_e)), 1)) : y("", !0),
					!B.value && P(Y) ? (k(), b("span", kn, "还有 " + N(P(Y)) + " 项待完善", 1)) : y("", !0),
					!B.value && L.value ? (k(), v(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value,
						loading: T.value,
						onClick: a[2] ||= (e) => Ae(G.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [C(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [S(N(G.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (k(), b("div", An, [C(P(g), {
				name: "loader-circle",
				class: "announcement-spin",
				size: 28
			}), a[29] ||= x("span", null, "正在读取公告资料...", -1)])) : E.value ? (k(), b("div", jn, [C(P(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(P(p), { onClick: Te }, {
				default: R(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (k(), b(se, { key: 2 }, [D.value ? (k(), b("div", Mn, [C(P(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Nn, [x("aside", Pn, [C(P(l), {
				model: G,
				rules: P(J),
				"label-position": "top",
				onSubmit: a[10] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "公告分类",
						prop: "category_id",
						error: P(ge).category_id,
						required: ""
					}, {
						default: R(() => [C(P(re), {
							modelValue: Se.value,
							"onUpdate:modelValue": a[3] ||= (e) => Se.value = e,
							options: xe.value,
							placeholder: Z.value ? "原分类：" + Z.value.name + "（一级）" : "请选择二级分类",
							clearable: "",
							disabled: W.value,
							"aria-label": "公告分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[31] ||= x("h3", null, "公告设置", -1),
					C(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(ge).content_source
					}, {
						default: R(() => [C(P(m), {
							modelValue: G.content_source,
							"onUpdate:modelValue": a[4] ||= (e) => G.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(ge).author_name
					}, {
						default: R(() => [C(P(m), {
							modelValue: G.author_name,
							"onUpdate:modelValue": a[5] ||= (e) => G.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(ge).sort_order
					}, {
						default: R(() => [C(P(ne), {
							modelValue: G.sort_order,
							"onUpdate:modelValue": a[6] ||= (e) => G.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[32] ||= x("h3", null, "发布设置", -1),
					C(P(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: P(ge).helpful_enabled
					}, {
						default: R(() => [C(Dt, {
							modelValue: G.helpful_enabled,
							"onUpdate:modelValue": a[7] ||= (e) => G.helpful_enabled = e,
							disabled: W.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(ge).is_enabled
					}, {
						default: R(() => [C(Dt, {
							modelValue: G.is_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => G.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(ge).scheduled_local
					}, {
						default: R(() => [C(P(m), {
							modelValue: G.scheduled_local,
							"onUpdate:modelValue": a[9] ||= (e) => G.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", Fn, [C(P(l), {
				model: G,
				rules: P(J),
				"label-position": "top",
				onSubmit: a[14] ||= me(() => {}, ["prevent"])
			}, {
				default: R(() => [
					C(P(o), {
						label: "标题",
						prop: "title",
						error: P(ge).title,
						required: ""
					}, {
						default: R(() => [C(P(m), {
							modelValue: G.title,
							"onUpdate:modelValue": a[11] ||= (e) => G.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(ge).summary
					}, {
						default: R(() => [z(x("textarea", {
							"onUpdate:modelValue": a[12] ||= (e) => G.summary = e,
							"aria-invalid": !!P(ge).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "公告摘要"
						}, null, 8, In), [[pe, G.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(ge).body_html
					}, {
						default: R(() => [C(P(i), {
							modelValue: G.body_html,
							"onUpdate:modelValue": a[13] ||= (e) => G.body_html = e,
							readonly: B.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": R(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(oe),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: je
							}, null, 8, [
								"model-value",
								"upload",
								"onUpdate:modelValue",
								"onBusyChange"
							])]),
							_: 1
						}, 8, [
							"modelValue",
							"readonly",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])])])], 64)),
			C(P(u), {
				modelValue: O.value,
				"onUpdate:modelValue": a[18] ||= (e) => O.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [C(P(p), {
					variant: "primary",
					onClick: a[17] ||= (e) => O.value = !1
				}, {
					default: R(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [C(P(l), {
					model: G,
					rules: P(J),
					"label-position": "top",
					onSubmit: a[16] ||= me(() => {}, ["prevent"])
				}, {
					default: R(() => [C(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(ge).seo_description
					}, {
						default: R(() => [z(x("textarea", {
							ref_key: "seoInput",
							ref: q,
							"onUpdate:modelValue": a[15] ||= (e) => G.seo_description = e,
							"aria-invalid": !!P(ge).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ln), [[pe, G.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: M.value,
				"onUpdate:modelValue": a[20] ||= (e) => M.value = e,
				title: "确认删除",
				subtitle: `操作对象：${G.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": R(() => [x("span", Rn, [C(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [C(P(p), {
					disabled: T.value,
					onClick: a[19] ||= (e) => M.value = !1
				}, {
					default: R(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "warning",
					loading: T.value,
					onClick: U
				}, {
					default: R(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [C(P(n), {
					class: "announcement-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这条公告吗？删除后将不再展示，请谨慎操作。"
				})]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			C(P(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[23] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[21] ||= (e) => A.value = !1 }, {
					default: R(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: a[22] ||= (e) => h("close")
				}, {
					default: R(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[25] ||= (e) => de.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [C(P(p), { onClick: a[24] ||= (e) => de.value = !1 }, {
					default: R(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(P(p), {
					variant: "primary",
					onClick: ke
				}, {
					default: R(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, wn));
	}
}), [["__scopeId", "data-v-864d1d52"]]), Bn = { class: "announcement-articles" }, Vn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { announcementPublishStates: r, announcementCategoryLabel: i, getAnnouncementList: a, getAnnouncementMetadata: o } = fn(), s = j(!1), c = j(), l = (e) => t([`cms_announcement:${e}`]), u = j(), d = Y(o, (e) => {
			u.value = e;
		}), ne = [
			...ge(),
			{
				key: "code",
				dataIndex: "code",
				title: "公告ID",
				width: 220
			},
			{
				key: "category_id",
				dataIndex: "category_id",
				title: "公告分类",
				width: 220,
				formatter: (e) => i(u.value, e)
			},
			{
				key: "title",
				dataIndex: "title",
				title: "公告标题",
				width: 240,
				hideable: !1
			},
			{
				key: "publish_status",
				title: "发布状态",
				width: 100
			},
			{
				key: "is_enabled",
				title: "状态",
				width: 85
			},
			{
				key: "publish_time",
				title: "发布时间",
				width: 180
			},
			{
				key: "updated_by_name",
				dataIndex: "updated_by_name",
				title: "最后编辑人",
				width: 130
			},
			{
				key: "updated_at",
				dataIndex: "updated_at",
				title: "更新时间",
				width: 180,
				formatter: n
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], re = _(() => [
			...d.fields,
			{
				key: "code",
				label: "公告ID",
				type: "keyword",
				width: 170,
				placeholder: "公告ID",
				defaultValue: ""
			},
			{
				key: "keyword",
				label: "公告标题",
				type: "keyword",
				width: 200,
				placeholder: "公告标题",
				defaultValue: ""
			},
			{
				key: "category_id",
				label: "公告分类",
				type: "select",
				width: 160,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...(u.value?.categories || []).map((e) => ({
					label: i(u.value, e.id),
					value: e.id
				}))]
			},
			{
				key: "publish_status",
				label: "发布状态",
				type: "select",
				width: 150,
				defaultValue: "",
				options: [{
					label: "全部",
					value: ""
				}, ...r]
			},
			{
				key: "is_enabled",
				label: "状态",
				type: "select",
				width: 130,
				defaultValue: "",
				options: [
					{
						label: "全部",
						value: ""
					},
					{
						label: "已启用",
						value: "1"
					},
					{
						label: "已停用",
						value: "0"
					}
				]
			},
			{
				key: "publish_range",
				label: "发布时间",
				type: "date-range",
				width: 240,
				defaultValue: null
			}
		]), { proTableBindings: ie, reload: ae } = d.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: re,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), o = e.publish_range;
				Array.isArray(o) && o.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await a("articles", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), f = d.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, ae(), f();
		}
		return (e, t) => (k(), b("div", Bn, [s.value ? (k(), v(zn, {
			key: 0,
			"article-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : y("", !0), z(C(P(ee), E(P(ie), {
			"auto-refreshable": !1,
			columns: ne,
			"row-key": "id",
			"fill-height": "",
			"columns-configurable": "",
			"show-cell-title": "",
			"aria-label": "公告中心",
			"page-sizes": [
				20,
				50,
				100
			]
		}), {
			"cell-cms_source_type": R(({ row: e }) => [C(_e, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), v(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: R(() => [C(P(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [t[2] ||= S("新增公告", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [S(N(P(r).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [C(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [S(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [S(N(P(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [C(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑公告" : "公告详情",
				"aria-label": l("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [C(P(g), {
					name: l("edit") ? "square-pen" : "panel-right-open",
					size: 15
				}, null, 8, ["name"])]),
				_: 1
			}, 8, [
				"title",
				"aria-label",
				"onClick"
			])]),
			_: 1
		}, 16), [[I, !s.value]])]));
	}
}), [["__scopeId", "data-v-3d615d55"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function Hn() {
	let e = H().request, t = "/cms/translations";
	return {
		getTranslationMetadata: (n, r) => e.get({
			url: `${t}/metadata`,
			params: { space_id: n },
			signal: r
		}),
		getTranslationList: (n, r, i, a) => e.get({
			url: `${t}/listing`,
			params: {
				...n,
				keyword: r,
				page_no: i
			},
			signal: a
		}),
		getTranslationDetail: (n, r, i) => e.get({
			url: `${t}/detail`,
			params: {
				...n,
				id: r
			},
			signal: i
		}),
		saveTranslations: (n, r, i) => e.post({
			url: `${t}/save`,
			params: {
				...n,
				id: r,
				items: i
			}
		}, { isOpenRetry: !1 }),
		getTranslationSettings: (n, r) => e.get({
			url: `${t}/settings`,
			params: { space_id: n },
			signal: r
		}),
		saveTranslationSettings: (n, r = "") => e.post({
			url: `${t}/saveSettings`,
			params: {
				...n,
				api_key: r
			}
		}, { isOpenRetry: !1 }),
		testTranslationConnection: (n, r, i = "") => e.post({
			url: `${t}/testConnection`,
			params: {
				space_id: n,
				space_revision: r,
				api_key: i
			}
		}, { isOpenRetry: !1 }),
		createTranslationJob: (n, r) => e.post({
			url: `${t}/createJob`,
			params: {
				...n,
				...r
			}
		}, { isOpenRetry: !1 }),
		getTranslationJob: (n, r) => e.get({
			url: `${t}/jobStatus`,
			params: { space_id: n },
			signal: r
		}),
		cancelTranslationJob: (n, r) => e.post({
			url: `${t}/cancelJob`,
			params: {
				space_id: n,
				job_id: r
			}
		}, { isOpenRetry: !1 })
	};
}
//#endregion
//#region src/cms/views/content/localization/translations/model.ts
var Un = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, Wn = (e, t) => `${e}:${t}`;
function Gn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[Wn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function Kn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [Wn(e.key, t.locale), t.text])));
}
function qn(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var Jn = (e) => !!e && ["queued", "running"].includes(e.status), Yn = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, Xn = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function Zn(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var Qn = ["aria-busy"], $n = { class: "translation-toolbar surface" }, er = { class: "translation-title" }, tr = { class: "translation-title__icon" }, nr = { class: "translation-progress" }, rr = { class: "translation-toolbar__actions" }, ir = { class: "source-language" }, ar = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, or = { key: 0 }, sr = { key: 1 }, cr = ["title"], lr = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, ur = [
	"disabled",
	"title",
	"onClick"
], dr = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, fr = { class: "module-count" }, pr = { class: "translation-workspace surface" }, mr = { class: "content-browser" }, hr = { class: "content-browser__header" }, gr = ["aria-busy"], _r = {
	key: 0,
	class: "region-status",
	role: "status"
}, vr = [
	"aria-current",
	"disabled",
	"onClick"
], yr = { class: "content-item__text" }, br = ["title"], xr = {
	key: 0,
	class: "region-status"
}, Sr = { class: "content-browser__footer" }, Cr = ["aria-busy"], wr = {
	key: 0,
	class: "editor-state",
	role: "status"
}, Tr = { class: "translation-editor__header" }, Er = { class: "translation-editor__title" }, Dr = { key: 0 }, Or = ["title"], kr = { class: "source-field" }, Ar = { class: "section-heading" }, jr = [
	"value",
	"rows",
	"aria-label"
], Mr = { class: "section-heading target-heading" }, Nr = {
	key: 0,
	class: "empty-source"
}, Pr = {
	key: 1,
	class: "empty-source"
}, Fr = ["data-locale"], Ir = { class: "target-field__heading" }, Lr = ["for"], Rr = {
	key: 0,
	class: "status-stale"
}, zr = {
	key: 1,
	class: "status-ready"
}, Br = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"maxlength",
	"disabled",
	"dir",
	"placeholder"
], Vr = { class: "target-field__count" }, Hr = {
	key: 2,
	class: "editor-state"
}, Ur = { class: "job-confirm" }, Wr = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { cancelTranslationJob: i, createTranslationJob: l, getTranslationDetail: ee, getTranslationJob: te, getTranslationList: ne, getTranslationMetadata: ae, getTranslationSettings: f, saveTranslations: h, saveTranslationSettings: w, testTranslationConnection: T } = Hn(), { hasPermission: E } = H(), A = j(), ue = j(""), M = j("news:content"), fe = j([]), F = j(), I = j(""), L = j("title"), me = j(""), V = j(""), U = j(1), W = j(0), G = j({}), K = j(!1), q = j(!1), J = j(!1), ge = j(!1), Y = j(""), _e = j(""), ve = j(), X = j(null), ye = j(!1), be = j(!1), xe = {
			load: () => f(ue.value, Ae.signal),
			save: (e, t) => {
				if (Le.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return w(e, t);
			},
			testConnection: (e, t) => T(e.space_id, e.space_revision, t)
		}, Z = j(!1), Se = j("field"), Ce = j([]), Q = j(""), we = j(!1), Te = j(!1), $, Ee, De, Oe, ke, Ae = new AbortController(), je, Me = "", Ne = _(() => E(["cms_translation:edit"])), Pe = _(() => E(["cms_translation:config"])), Fe = _(() => E(["cms_translation:translate"])), Ie = _(() => ge.value || be.value || we.value), Le = _(() => Gn(F.value, G.value).length > 0), Re = _(() => Un(A.value?.done || 0, A.value?.total || 0)), ze = _(() => ({
			space_id: ue.value,
			module: M.value.split(":")[0],
			kind: M.value.endsWith(":category") ? "category" : "content"
		})), Be = _(() => A.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), Ve = _(() => A.value?.locales.filter((e) => e.code !== A.value?.source_locale) || []), He = _(() => Ve.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ue = _(() => A.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), We = _(() => He.value.filter((e) => Ze(String(e.value)))), Ge = _(() => A.value?.locales.find((e) => e.code === A.value?.source_locale)?.label || A.value?.source_locale || "简体中文"), Ke = _(() => F.value?.fields.find((e) => e.key === L.value)), qe = _(() => {
			let e = A.value?.modules.find((e) => e.key === M.value);
			return e?.kind === "category" ? `${A.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Je = _(() => {
			let e = [];
			for (let t of A.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Ye = _(() => !!ue.value && A.value?.space_enabled && !!A.value.target_locales.length && !Jn(X.value) && !Ie.value && !Le.value && !K.value && !q.value), Xe = _(() => X.value ? Un([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (X.value?.counts[t] || 0), 0) + (Jn(X.value) ? 0 : X.value.counts.failed || 0), X.value.total) : 0), Ze = (e) => A.value?.target_locales.includes(e) ?? !1, Qe = (e) => A.value?.locales.find((t) => t.code === e), $e = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function et(e) {
			Ie.value || (Le.value ? ($ = e, Te.value = !0) : e());
		}
		function tt() {
			let e = $;
			$ = void 0, Te.value = !1, G.value = F.value ? Kn(F.value) : {}, e?.();
		}
		function nt() {
			Te.value = !1, $ = void 0, ke?.(!1), ke = void 0;
		}
		function rt(e) {
			e !== ue.value && et(() => {
				ue.value = e, me.value = "", V.value = "", U.value = 1, X.value = null, ct();
			});
		}
		function it(e) {
			e.available && M.value !== e.key && et(() => {
				M.value = e.key, me.value = "", V.value = "", U.value = 1, ut();
			});
		}
		function at(e) {
			et(() => {
				U.value = e, ut();
			});
		}
		function ot() {
			et(() => {
				V.value = me.value.trim(), U.value = 1, ut();
			});
		}
		function st(e) {
			e !== I.value && et(() => {
				dt(e);
			});
		}
		async function ct() {
			Oe?.abort();
			let e = Oe = new AbortController();
			K.value = !0, Y.value = "";
			try {
				let t = await ae(ue.value || void 0, e.signal);
				if (e.signal.aborted) return;
				A.value = t, ue.value = t.space_id || "", await ut(), vt();
			} catch (t) {
				e.signal.aborted || (Y.value = Zn(t));
			} finally {
				e.signal.aborted || (K.value = !1);
			}
		}
		async function lt() {
			let e = ue.value;
			if (e) try {
				let t = await ae(e, Ae.signal);
				e === ue.value && (A.value = t);
			} catch {}
		}
		async function ut() {
			Ee?.abort(), De?.abort();
			let e = Ee = new AbortController();
			if (q.value = !0, J.value = !1, F.value = void 0, I.value = "", G.value = {}, Y.value = "", !ue.value) {
				fe.value = [], W.value = 0, q.value = !1;
				return;
			}
			let t = { ...ze.value };
			try {
				let n = await ne(t, V.value, U.value, e.signal);
				if (e.signal.aborted) return;
				fe.value = n.lists, W.value = n.count, fe.value[0] && await dt(fe.value[0].id);
			} catch (t) {
				e.signal.aborted || (fe.value = [], W.value = 0, Y.value = Zn(t));
			} finally {
				e.signal.aborted || (q.value = !1);
			}
		}
		async function dt(e) {
			De?.abort();
			let t = De = new AbortController();
			J.value = !0, I.value = e, F.value = void 0, G.value = {}, Y.value = "";
			try {
				let n = await ee({ ...ze.value }, e, t.signal);
				if (t.signal.aborted) return;
				F.value = n, G.value = Kn(n), n.fields.some((e) => e.key === L.value) || (L.value = n.fields[0]?.key || ""), ve.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (Y.value = Zn(e));
			} finally {
				t.signal.aborted || (J.value = !1);
			}
		}
		async function ft() {
			if (!F.value || !Ne.value || Ie.value) return;
			let e = Gn(F.value, G.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					Y.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				ge.value = !0, Y.value = "";
				try {
					let t = await h({ ...ze.value }, F.value.id, e);
					F.value = t, G.value = Kn(t);
					let n = fe.value.findIndex((e) => e.id === t.id);
					n >= 0 && (fe.value[n] = t), d.success("翻译已保存"), lt();
				} catch (e) {
					Y.value = Zn(e);
				} finally {
					ge.value = !1;
				}
			}
		}
		async function pt(e) {
			_e.value = e, await D();
			let t = ve.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function mt() {
			Pe.value && ue.value && !Le.value ? ye.value = !0 : Le.value && d.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function ht(e) {
			Se.value = e, Ce.value = [...A.value?.target_locales || []], Q.value = "", Me = crypto.randomUUID(), Z.value = !0;
		}
		async function gt() {
			if (!(!Ce.value.length || we.value)) {
				we.value = !0, Q.value = "";
				try {
					let e = await l({ ...ze.value }, {
						request_key: Me,
						target_locales: Ce.value,
						...Se.value === "field" ? {
							id: I.value,
							field_name: L.value
						} : { keyword: V.value }
					});
					X.value = e.job, Z.value = !1, d.success("翻译任务已提交"), _t();
				} catch (e) {
					Q.value = Zn(e);
				} finally {
					we.value = !1;
				}
			}
		}
		function _t() {
			clearTimeout(je), Jn(X.value) && (je = setTimeout(() => {
				vt();
			}, 3e3));
		}
		async function vt() {
			let e = ue.value;
			if (!e || Ae.signal.aborted) return;
			let t = Jn(X.value);
			try {
				let n = await te(e, Ae.signal);
				if (e !== ue.value) return;
				X.value = n.job, t && !Jn(X.value) && (await lt(), !Le.value && !Ie.value && I.value && await dt(I.value));
			} catch {}
			_t();
		}
		async function yt() {
			if (X.value) try {
				let e = await i(ue.value, X.value.id);
				X.value = e.job, clearTimeout(je), lt();
			} catch (e) {
				Y.value = Zn(e);
			}
		}
		function bt(e) {
			(Le.value || Ie.value) && (e.preventDefault(), e.returnValue = "");
		}
		return he(() => !Le.value && !Ie.value || !Ie.value && new Promise((e) => {
			ke?.(!1), ke = e, $ = () => {
				ke = void 0, e(!0);
			}, Te.value = !0;
		})), le(() => {
			window.addEventListener("beforeunload", bt), ct();
		}), ce(() => {
			ke?.(!1), Ae.abort(), Ee?.abort(), De?.abort(), Oe?.abort(), clearTimeout(je), window.removeEventListener("beforeunload", bt);
		}), (e, i) => (k(), b("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": K.value
		}, [
			x("header", $n, [x("div", er, [x("span", tr, [C(P(g), {
				name: "globe",
				size: 21
			})]), x("div", null, [i[15] ||= x("h1", null, "语言翻译管理", -1), x("div", nr, [
				x("strong", null, N(Re.value) + "%", 1),
				C(P(c), {
					percentage: Re.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				x("span", null, N(A.value?.done.toLocaleString() || 0) + " / " + N(A.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), x("div", rr, [
				C(P(re), {
					"model-value": ue.value,
					options: Be.value,
					size: "sm",
					disabled: K.value || Ie.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": i[0] ||= (e) => rt(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				x("span", ir, [i[16] ||= S("内容源语言 ", -1), x("b", null, N(Ge.value), 1)]),
				Pe.value ? (k(), v(P(t), {
					key: 0,
					disabled: !ue.value || Ie.value,
					onClick: mt
				}, null, 8, ["disabled"])) : y("", !0),
				Fe.value ? (k(), v(P(p), {
					key: 1,
					size: "sm",
					disabled: !Ye.value,
					onClick: i[1] ||= (e) => ht("batch")
				}, {
					icon: R(() => [C(P(g), {
						name: "rocket",
						size: 14
					})]),
					default: R(() => [i[17] ||= S("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Fe.value ? (k(), v(P(p), {
					key: 2,
					size: "sm",
					disabled: !Ye.value || !F.value || !Ke.value?.translatable,
					onClick: i[2] ||= (e) => ht("field")
				}, {
					icon: R(() => [C(P(g), {
						name: "globe",
						size: 14
					})]),
					default: R(() => [i[18] ||= S("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Ne.value ? (k(), v(P(p), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: ge.value,
					disabled: !Le.value || Ie.value || !A.value?.space_enabled,
					onClick: ft
				}, {
					icon: R(() => [C(P(g), {
						name: "save",
						size: 14
					})]),
					default: R(() => [i[19] ||= S("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : y("", !0)
			])]),
			Y.value ? (k(), v(P(n), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: i[3] ||= (e) => Y.value = ""
			}, {
				default: R(() => [S(N(Y.value), 1)]),
				_: 1
			})) : y("", !0),
			A.value && !A.value.space_enabled && ue.value ? (k(), v(P(n), {
				key: 1,
				type: "warning"
			}, {
				default: R(() => [...i[20] ||= [S("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			A.value && !A.value.target_locales.length && ue.value ? (k(), v(P(n), {
				key: 2,
				type: "info"
			}, {
				default: R(() => [...i[21] ||= [S("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			X.value ? (k(), b("div", ar, [
				C(P(g), {
					name: P(Jn)(X.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				x("strong", null, N(P(Yn)[X.value.status] || X.value.status), 1),
				x("span", null, "任务 #" + N(X.value.id), 1),
				C(P(c), {
					percentage: Xe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				x("span", null, [
					S(N(X.value.counts.succeeded || 0) + " / " + N(X.value.total) + " 已完成", 1),
					X.value.counts.failed ? (k(), b("span", or, " · " + N(X.value.counts.failed) + " 失败", 1)) : y("", !0),
					X.value.counts.skipped ? (k(), b("span", sr, " · " + N(X.value.counts.skipped) + " 冲突跳过", 1)) : y("", !0)
				]),
				P(Jn)(X.value) && Fe.value ? (k(), v(P(p), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Ie.value,
					onClick: yt
				}, {
					default: R(() => [...i[22] ||= [S("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (k(), v(P(p), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: i[4] ||= (e) => X.value = null
				}, {
					default: R(() => [...i[23] ||= [S("收起", -1)]]),
					_: 1
				})),
				X.value.errors.length ? (k(), b("span", {
					key: 2,
					class: "translation-job__error",
					title: X.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, N(X.value.errors[0].error_code) + "（可重新提交补翻）", 9, cr)) : y("", !0)
			])) : y("", !0),
			x("div", lr, [(k(!0), b(se, null, de(Ve.value, (e) => (k(), b("button", {
				key: e.code,
				type: "button",
				class: O(["language-card", {
					"is-active": _e.value === e.code,
					"is-disabled": !Ze(e.code)
				}]),
				disabled: !Ze(e.code),
				title: Ze(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => pt(e.code)
			}, [
				x("span", null, N(e.flag), 1),
				x("span", null, N(e.label), 1),
				x("strong", null, N(Ze(e.code) ? P(Un)(e.done, e.total) + "%" : "未启用"), 1),
				C(P(c), {
					percentage: P(Un)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, ur))), 128))]),
			x("nav", dr, [(k(!0), b(se, null, de(Je.value, (e) => (k(), b("div", {
				key: e[0].module,
				class: "module-group"
			}, [(k(!0), b(se, null, de(e, (e) => (k(), v(P(p), {
				key: e.key,
				variant: M.value === e.key ? "primary" : "text",
				plain: M.value === e.key,
				size: "sm",
				disabled: !e.available || Ie.value,
				title: e.reason,
				"aria-pressed": M.value === e.key,
				onClick: (t) => it(e)
			}, {
				default: R(() => [
					e.kind === "category" ? y("", !0) : (k(), v(P(g), {
						key: 0,
						name: $e(e.module),
						size: 14
					}, null, 8, ["name"])),
					S(N(e.label), 1),
					x("span", fr, N(e.count), 1)
				]),
				_: 2
			}, 1032, [
				"variant",
				"plain",
				"disabled",
				"title",
				"aria-pressed",
				"onClick"
			]))), 128))]))), 128))]),
			x("main", pr, [x("aside", mr, [
				x("div", hr, [x("div", null, [x("strong", null, N(qe.value), 1), x("span", null, N(W.value) + " 条" + N(ze.value.kind === "category" ? "分类" : "内容"), 1)]), C(P(m), {
					modelValue: me.value,
					"onUpdate:modelValue": i[5] ||= (e) => me.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: B(ot, ["enter"])
				}, {
					prefix: R(() => [C(P(g), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				x("div", {
					class: "content-browser__list",
					"aria-busy": q.value
				}, [q.value ? (k(), b("p", _r, "加载内容中…")) : (k(), b(se, { key: 1 }, [(k(!0), b(se, null, de(fe.value, (e) => (k(), b("button", {
					key: e.id,
					type: "button",
					class: O(["content-item", { "is-selected": I.value === e.id }]),
					"aria-current": I.value === e.id ? "true" : void 0,
					disabled: Ie.value,
					onClick: (t) => st(e.id)
				}, [x("span", yr, [x("strong", { title: e.title }, N(e.title), 9, br), x("small", null, N(P(Xn)[e.publish_status || ""] || "分类") + " · " + N(e.done) + "/" + N(e.total), 1)]), C(P(c), {
					type: "circle",
					percentage: P(Un)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, vr))), 128)), fe.value.length ? y("", !0) : (k(), b("p", xr, N(V.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, gr),
				x("footer", Sr, [
					C(P(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: U.value <= 1 || q.value || Ie.value,
						onClick: i[6] ||= (e) => at(U.value - 1)
					}, {
						default: R(() => [C(P(g), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					x("span", null, N(U.value) + " / " + N(Math.max(1, Math.ceil(W.value / 30))), 1),
					C(P(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: U.value * 30 >= W.value || q.value || Ie.value,
						onClick: i[7] ||= (e) => at(U.value + 1)
					}, {
						default: R(() => [C(P(g), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), x("section", {
				class: "translation-editor",
				"aria-busy": J.value
			}, [J.value ? (k(), b("div", wr, [C(P(g), {
				name: "loader-circle",
				size: 28
			}), i[24] ||= x("p", null, "加载译文中…", -1)])) : F.value ? (k(), b(se, { key: 1 }, [x("header", Tr, [x("div", Er, [x("span", null, [S(N(qe.value) + " ", 1), Le.value ? (k(), b("em", Dr, "有未保存修改")) : y("", !0)]), x("h2", { title: F.value.title }, N(F.value.title), 9, Or)]), C(P(r), {
				modelValue: L.value,
				"onUpdate:modelValue": i[8] ||= (e) => L.value = e
			}, {
				default: R(() => [(k(!0), b(se, null, de(F.value.fields, (e) => (k(), v(P(a), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? P(qn)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ke.value ? (k(), b("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: ve
			}, [
				x("section", kr, [x("div", Ar, [x("strong", null, [S(N(Ge.value) + " ", 1), C(P(oe), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: R(() => [...i[25] ||= [S("内容源语言", -1)]]),
					_: 1
				})]), i[26] ||= x("span", null, "只读原文", -1)]), x("textarea", {
					value: Ke.value.source,
					readonly: "",
					rows: Ke.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ke.value.label}`
				}, null, 8, jr)]),
				x("div", Mr, [i[27] ||= x("strong", null, "目标语言", -1), x("span", null, N(F.value.fields.find((e) => e.key === L.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ke.value.translatable ? Ke.value.translations.length ? (k(), b("div", {
					key: 2,
					class: O(["target-grid", { "is-body": L.value === "body_html" }])
				}, [(k(!0), b(se, null, de(Ke.value.translations, (e) => (k(), b("div", {
					key: e.locale,
					class: O(["target-field", { "is-focused": _e.value === e.locale }]),
					"data-locale": e.locale
				}, [
					x("div", Ir, [x("label", { for: `translation-${L.value}-${e.locale}` }, [S(N(Qe(e.locale)?.native || e.locale) + " ", 1), x("small", null, N(e.locale), 1)], 8, Lr), e.status === "stale" ? (k(), b("span", Rr, "原文已更新")) : e.status === "ready" ? (k(), b("span", zr, N(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : y("", !0)]),
					z(x("textarea", {
						id: `translation-${L.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => G.value[P(Wn)(L.value, e.locale)] = t,
						class: "translation-textarea",
						rows: L.value === "body_html" ? 10 : 2,
						maxlength: Ke.value.max_length,
						disabled: !Ne.value || !A.value?.space_enabled || Ie.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${Qe(e.locale)?.native || e.locale}翻译${L.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Br), [[pe, G.value[P(Wn)(L.value, e.locale)]]]),
					x("div", Vr, N((G.value[P(Wn)(L.value, e.locale)] || "").length.toLocaleString()) + " / " + N(Ke.value.max_length.toLocaleString()), 1)
				], 10, Fr))), 128))], 2)) : (k(), b("div", Pr, " 请先在“翻译配置”中启用目标语言。 ")) : (k(), b("div", Nr, [C(P(g), {
					name: "info",
					size: 18
				}), i[28] ||= S("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : y("", !0)], 64)) : (k(), b("div", Hr, [C(P(ie), { description: Y.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), Y.value ? (k(), v(P(p), {
				key: 0,
				size: "sm",
				onClick: ct
			}, {
				default: R(() => [...i[29] ||= [S("重新加载", -1)]]),
				_: 1
			})) : y("", !0)]))], 8, Cr)]),
			C(P(s), {
				modelValue: ye.value,
				"onUpdate:modelValue": i[9] ||= (e) => ye.value = e,
				actions: xe,
				locales: Ue.value,
				onBusy: i[10] ||= (e) => be.value = e,
				onSaved: ct
			}, null, 8, ["modelValue", "locales"]),
			C(P(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": i[13] ||= (e) => Z.value = e,
				title: Se.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !we.value
			}, {
				footer: R(() => [C(P(p), {
					size: "sm",
					disabled: we.value,
					onClick: i[12] ||= (e) => Z.value = !1
				}, {
					default: R(() => [...i[31] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(P(p), {
					variant: "primary",
					size: "sm",
					loading: we.value,
					disabled: !Ce.value.length,
					onClick: gt
				}, {
					default: R(() => [...i[32] ||= [S("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: R(() => [x("div", Ur, [
					x("p", null, N(Se.value === "field" ? `当前内容的「${Ke.value?.label}」` : `当前空间「${qe.value}」${V.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					C(P(o), { label: "目标语言" }, {
						default: R(() => [C(P(re), {
							modelValue: Ce.value,
							"onUpdate:modelValue": i[11] ||= (e) => Ce.value = e,
							options: We.value,
							multiple: "",
							filterable: "",
							"max-tag-count": 5,
							disabled: we.value
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}),
					C(P(n), { type: "warning" }, {
						default: R(() => [...i[30] ||= [S("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					Q.value ? (k(), v(P(n), {
						key: 0,
						type: "error"
					}, {
						default: R(() => [S(N(Q.value), 1)]),
						_: 1
					})) : y("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			C(P(u), {
				modelValue: Te.value,
				"onUpdate:modelValue": i[14] ||= (e) => Te.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: nt
			}, {
				footer: R(() => [C(P(p), {
					size: "sm",
					onClick: nt
				}, {
					default: R(() => [...i[33] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(P(p), {
					size: "sm",
					variant: "warning",
					onClick: tt
				}, {
					default: R(() => [...i[34] ||= [S("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Qn));
	}
}), [["__scopeId", "data-v-b88318ee"]]), Gr = {
	key: 0,
	class: "mm-cms-site"
}, Kr = ["disabled"], qr = ["value"], Jr = {
	key: 1,
	role: "alert"
}, Yr = {
	key: 2,
	role: "status"
}, Xr = { key: 3 }, Zr = ["disabled"], Qr = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "MmCmsPage",
	props: {
		page: {},
		runtime: {},
		identityKey: {},
		showSiteSelector: {
			type: Boolean,
			default: !0
		},
		viewport: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = {
			"news/categories": we,
			"news/list": Ke,
			"academy/categories": et,
			"academy/courses": wt,
			"help/categories": Pt,
			"help/articles": en,
			"feedback/list": dn,
			"announcement/categories": Cn,
			"announcement/list": Vn,
			"localization/translations": Wr
		}, r = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, i = j(!1), a = j(0), o = j([]), s = j(""), c = j(""), l = j(t.runtime.mode === "white_label" && !r), ee = j(!1), u = _(() => o.value.find((e) => e.site_id === s.value)), te = _(() => n[t.page]), d = _(() => t.runtime.hasPermission([
			"cms_news:add",
			"cms_academy:add",
			"cms_help:add",
			"cms_announcement:add"
		])), ne = new AbortController(), re = !0, ie = !1;
		function ae(e) {
			ie = !0;
			try {
				o.value = e.sites, s.value = e.site_id ?? "", i.value = !0;
			} finally {
				ie = !1;
			}
		}
		let oe = U(t.runtime, ae);
		L(s, () => {
			!r || ie || (oe.invalidate(), oe = U(t.runtime, ae, u.value?.space_id ?? null), a.value++);
		}, { flush: "sync" });
		function f(e, n) {
			if (!re || t.runtime.mode === "white_label" && u.value?.space_id !== n) throw Error("站点已切换，请重新操作");
			if (t.runtime.mode === "platform") return e;
			if (!n) throw Error("请选择已初始化的站点");
			if (e.data instanceof FormData) {
				let t = new FormData();
				return e.data.forEach((e, n) => t.append(n, e)), t.set("space_id", n), {
					...e,
					data: t
				};
			}
			return {
				...e,
				params: {
					...e.params,
					space_id: n
				}
			};
		}
		A(V, {
			get mode() {
				return t.runtime.mode;
			},
			hasPermission: (e) => t.runtime.hasPermission(e),
			formatDateTime: (e) => t.runtime.formatDateTime(e),
			registerBeforeLeave: (e) => t.runtime.registerBeforeLeave?.(e),
			get request() {
				if (r) return oe.request;
				let e = u.value?.space_id;
				return {
					get: (n, r) => t.runtime.request.get(f(n, e), r),
					post: (n, r) => t.runtime.request.post(f(n, e), r)
				};
			}
		});
		async function p() {
			let e = await t.runtime.request.get({
				url: "/cms/sites",
				signal: ne.signal
			});
			ne.signal.aborted || (o.value = e.sites, o.value.some((e) => e.site_id === s.value) || (s.value = o.value[0]?.site_id ?? ""));
		}
		async function m() {
			if (!u.value || ee.value) return;
			let e = a.value;
			ee.value = !0;
			try {
				let n = await t.runtime.request.post({
					url: "/cms/initialize",
					params: { site_id: u.value.site_id }
				}, { isOpenRetry: !1 });
				if (!re || r && e !== a.value) return;
				if (r) {
					if (!n.cms_context) throw Error("初始化接口未返回站点信息");
					oe.invalidate(), oe = U(t.runtime, ae, n.cms_context.space_id), ae(n.cms_context), a.value++;
				} else await p();
			} catch (e) {
				c.value = e instanceof Error ? e.message : "初始化失败";
			} finally {
				ee.value = !1;
			}
		}
		return le(async () => {
			if (t.runtime.mode === "white_label" && !r) try {
				await p();
			} catch {
				ne.signal.aborted || (c.value = "加载站点失败，请刷新重试");
			} finally {
				l.value = !1;
			}
		}), ce(() => {
			re = !1, oe.invalidate(), ne.abort();
		}), (t, n) => (k(), b("section", { class: O(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!P(r) || i.value) ? (k(), b("header", Gr, [x("label", null, [n[1] ||= S("内容站点 ", -1), z(x("select", {
			"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
			disabled: l.value
		}, [(k(!0), b(se, null, de(o.value, (e) => (k(), b("option", {
			key: e.site_id,
			value: e.site_id
		}, N(e.label), 9, qr))), 128))], 8, Kr), [[F, s.value]])]), n[2] ||= x("span", null, "各站点内容独立管理", -1)])) : y("", !0), c.value ? (k(), b("p", Jr, N(c.value), 1)) : l.value ? (k(), b("p", Yr, "正在加载站点…")) : e.runtime.mode === "white_label" && (!P(r) || i.value) && !u.value?.space_id ? (k(), b("div", Xr, [x("p", null, N(u.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), u.value && d.value ? (k(), b("button", {
			key: 0,
			type: "button",
			disabled: ee.value,
			onClick: m
		}, "初始化空内容空间", 8, Zr)) : y("", !0)])) : (k(), v(M(te.value), { key: `${e.page}:${e.identityKey}:${P(r) ? a.value : u.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-f447749a"]]);
//#endregion
//#region src/cms/permission-tree.ts
function $r(e, t, n = "", r = 0) {
	let i = e.children ?? [], a = e.type === "C" && !!(e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:")), o = t(e), s = n ? `${n} / ${o}` : o, c = a || e.type === "M" && r > 0 ? s : n;
	return [...!i.length || a ? [{
		id: e.id,
		name: a || e.type === "A" && e.perms?.startsWith("cms_") ? s : o
	}] : [], ...i.flatMap((e) => $r(e, t, c, r + 1))];
}
function ei(e, t) {
	let n = new Set(t.map(String)), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		let t = e.children ?? [], o = (!t.length || e.type === "C" && (e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:"))) && n.has(String(e.id));
		for (let e of t) a(e) && (o = !0);
		return o && !r.has(String(e.id)) && (r.add(String(e.id)), i.push(e.id)), !!o;
	}
	return e.forEach(a), i;
}
//#endregion
export { Qr as MmCmsPage, e as MmMediaUpload, $r as cmsPermissionItems, ei as cmsPermissionSubmission, f as createMediaUploader };

//# sourceMappingURL=cms.js.map