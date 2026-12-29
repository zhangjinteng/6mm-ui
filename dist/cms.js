import { Ai as e, Ca as t, Gr as n, I as r, Ji as i, Ln as a, Mi as o, Ni as s, R as c, Rn as l, Wn as u, Yi as d, Zi as f, ba as ee, dr as te, ji as ne, qi as re, ri as ie, wa as p, y as m } from "./src-DMFPSz0p.js";
import { a as h, i as g, m as _, n as v, p as ae, t as oe } from "./Alert-DuXqfNf-.js";
import { Fragment as se, computed as y, createBlock as b, createCommentVNode as x, createElementBlock as S, createElementVNode as C, createSlots as w, createTextVNode as T, createVNode as E, defineComponent as D, inject as O, mergeModels as k, mergeProps as A, nextTick as ce, normalizeClass as le, onBeforeUnmount as ue, onMounted as de, openBlock as j, provide as fe, reactive as pe, ref as M, renderList as me, resolveDynamicComponent as N, toDisplayString as P, unref as F, useModel as he, vModelSelect as I, vModelText as ge, vShow as L, watch as R, withCtx as z, withDirectives as _e, withKeys as ve, withModifiers as ye } from "vue";
//#region src/cms/runtime.ts
var B = Symbol("MmCms");
function V() {
	let e = O(B);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function be(e) {
	V().registerBeforeLeave?.(e);
}
//#endregion
//#region src/cms/site-transport.ts
function H(e, t, n) {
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
//#region src/cms/views/content/components/CmsCreateTargetField.vue
var xe = /* @__PURE__ */ D({
	__name: "CmsCreateTargetField",
	props: {
		modelValue: {},
		options: {},
		disabled: { type: Boolean },
		error: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (j(), b(F(a), {
			label: "白标站点",
			error: e.error
		}, {
			default: z(() => [E(F(d), {
				"model-value": e.modelValue,
				options: e.options,
				disabled: e.disabled,
				"max-tag-count": 2,
				max: 200,
				multiple: "",
				filterable: "",
				clearable: "",
				placeholder: "不选则新增到平台模板",
				"aria-label": "白标站点",
				"onUpdate:modelValue": r[0] ||= (e) => n("update:modelValue", Array.isArray(e) ? e.map(String) : [])
			}, null, 8, [
				"model-value",
				"options",
				"disabled"
			])]),
			_: 1
		}, 8, ["error"]));
	}
});
//#endregion
//#region src/cms/views/content/components/useCmsCreateScope.ts
function Se(e, t) {
	let n = V().mode === "platform", r = M(!1), i = M(""), a;
	function o() {
		a?.abort(), r.value = !1, i.value = "";
	}
	function s(e, t) {
		return {
			cms_source_type: "platform",
			for_create: n && e ? 1 : void 0,
			target_space_ids: t
		};
	}
	async function c(n) {
		o();
		let c = new AbortController();
		a = c, r.value = !0;
		try {
			let r = await e(c.signal, s(!0, n));
			c.signal.aborted || t(r);
		} catch {
			c.signal.aborted || (i.value = "未能加载所选白标的分类，请重新选择");
		} finally {
			c.signal.aborted || (r.value = !1);
		}
	}
	return ue(o), {
		enabled: n,
		pending: r,
		failure: i,
		scope: s,
		update: c,
		reset: o
	};
}
//#endregion
//#region src/cms/views/content/components/CategoryTreeName.vue?vue&type=script&setup=true&lang.ts
var U = ["aria-expanded", "aria-label"], W = {
	key: 1,
	class: "spacer",
	"aria-hidden": "true"
}, G = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(e) {
		return (t, n) => (j(), S("div", { class: le(["category-name", { child: e.child }]) }, [e.branch ? (j(), S("button", {
			key: 0,
			type: "button",
			"aria-expanded": e.expanded,
			"aria-label": (e.expanded ? "收起" : "展开") + e.name,
			onClick: n[0] ||= ye((e) => t.$emit("toggle"), ["stop"])
		}, [E(F(_), {
			name: e.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, U)) : (j(), S("span", W)), C("span", null, P(e.name), 1)], 2));
	}
}), [["__scopeId", "data-v-dd16b37d"]]);
//#endregion
//#region src/cms/views/content/categoryTree.ts
async function K(e, t) {
	t.throwIfAborted();
	let n = await e();
	return t.throwIfAborted(), {
		rows: n.lists,
		total: n.count
	};
}
function q(e) {
	let t = M(/* @__PURE__ */ new Set()), n = y(() => {
		let t = [], n = /* @__PURE__ */ new Map(), r = new Set(e.value.map((e) => e.id));
		for (let i of e.value) {
			let e = String(i.parent_id ?? "");
			!e || !r.has(e) ? t.push(i) : (n.has(e) || n.set(e, []), n.get(e).push(i));
		}
		return {
			roots: t,
			children: n
		};
	}), r = y(() => n.value.roots.flatMap((e) => [e, ...t.value.has(e.id) ? n.value.children.get(e.id) ?? [] : []])), i = y(() => n.value.children.size > 0 && [...n.value.children.keys()].every((e) => t.value.has(e)));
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
function J() {
	return V().mode === "white_label" ? [] : [{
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
	let n = V().mode === "platform", r = pe(n ? [{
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
				label: "模板",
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
	async function u() {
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
	de(() => {
		if (n || t) return u();
	}), ue(() => {
		o = !0, a?.abort();
	});
	function d(e) {
		if (!n) return e;
		let t = e.filters;
		i = t;
		let a = s(t.value), d = (e) => {
			let t = { ...e };
			return t.cms_source_type === "platform" && (t.cms_tenant_id = ""), c(a, s(t)) || l(t), t;
		}, f = (n = t.value) => {
			let r = d(n);
			a = s(r), e.query(r);
		}, ee = (n) => {
			e.reset(n === void 0 ? void 0 : d(n)), a = s(t.value);
		};
		return R(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), R([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), u(), ce(() => {
				!o && !c(a, s(t.value)) && f();
			});
		}), {
			...e,
			query: f,
			reset: ee,
			proTableBindings: y(() => ({
				...e.proTableBindings.value,
				onQuery: f,
				onReset: ee
			}))
		};
	}
	return {
		fields: r,
		bindTable: d,
		loadMetadata: u
	};
}
//#endregion
//#region src/cms/components/source-type-tag/index.vue
var Ce = /* @__PURE__ */ D({
	__name: "index",
	props: {
		sourceType: { default: "merchant" },
		platformLabel: { default: "模板" }
	},
	setup(e) {
		let t = e, n = {
			merchant: "商户",
			white_label: "白标"
		}, r = {
			merchant: "primary",
			white_label: "info",
			platform: "success"
		}, i = y(() => t.sourceType === "platform" ? t.platformLabel : t.sourceType ? n[t.sourceType] : "-"), a = y(() => t.sourceType ? r[t.sourceType] : "default");
		return (e, t) => (j(), b(F(ee), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: z(() => [T(P(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function we() {
	let e = V().request, t = "/cms/news", n = (n, r = {}) => e.get({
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
	}, { isOpenRetry: !1 }), s = m(e, `${t}/upload`), c = [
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
	function u(e) {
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
		newsError: u
	};
}
//#endregion
//#region src/cms/views/content/news/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var Te = ["aria-checked", "disabled"], Ee = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (j(), S("button", {
			type: "button",
			role: "switch",
			class: le(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= C("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [C("span")], -1), C("span", null, P(e.modelValue ? "已启用" : "已停用"), 1)], 10, Te));
	}
}), [["__scopeId", "data-v-8b527db1"]]), X = { class: "news-categories" }, De = ["aria-busy"], Oe = { class: "taxonomy-editor__field" }, ke = { class: "taxonomy-editor__row" }, Z = "分类", Ae = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { newsError: t, deleteNews: r, getNewsMetadata: i, getNewsList: s, getNewsDetail: c, saveNews: te } = we(), { hasPermission: ne, mode: re } = V(), { formatDateTime: m } = V(), g = (e) => ne([`cms_news_category:${e}`]), se = M(), w = M(), D = Y(i, (e) => {
			se.value = e;
		}), O = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...J(),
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
				formatter: (e) => se.value?.categories.find((t) => t.id === e)?.name || "一级分类"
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
				formatter: m
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], k = [
			...D.fields,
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
		], ce = "", { proTableBindings: le, rows: de, reload: fe, currentPage: me, filters: N, query: he } = D.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: k,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				ce = String(e.is_enabled ?? "");
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => s("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(o.total / n));
				return t > c && (me.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (ge.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		}));
		re === "white_label" && R(() => N.value.is_enabled, (e) => {
			String(e ?? "") !== ce && he();
		});
		let { visibleRows: I, expanded: ge, groups: L, allExpanded: _e, toggle: ve, toggleAll: B } = q(de), be = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), H = pe(be()), U = Se(i, (e) => {
			w.value = e, e.categories.some((e) => e.id === H.parent_id && !e.parent_id) || (H.parent_id = "");
		}), { pending: W, failure: Te } = U, Ae = M(!1), Q = M(!1), je = M(!1), Me = M(!1), Ne = M(""), Pe = M(!1), Fe = M(""), Ie = M(!1), Le = M(""), Re = M(!1), ze = y(() => !g(H.id ? "edit" : "add")), $ = y(() => je.value || Me.value), Be = "", Ve;
		async function He(e) {
			U.reset(), Ve?.abort(), Ve = new AbortController();
			let n = Ve;
			Object.assign(H, be(), { id: e || "" }), Le.value = "", Pe.value = !1, Fe.value = "", Ie.value = !1, Ae.value = !0, Q.value = !0, Be = JSON.stringify(H);
			try {
				if (w.value = await i(n.signal, U.scope(!e)), !e || n.signal.aborted) return;
				let t = await c("categories", e, n.signal);
				if (w.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Ne.value = t.name, Object.assign(H, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				}), Be = JSON.stringify(H);
			} catch (e) {
				n.signal.aborted || (Ie.value = !0, Le.value = t(e));
			} finally {
				n.signal.aborted || (Q.value = !1);
			}
		}
		function Ue() {
			return $.value ? !1 : !Q.value && !Ie.value && JSON.stringify(H) !== Be ? (Re.value = !0, !1) : (Ve?.abort(), !0);
		}
		function We() {
			$.value || (Ve?.abort(), Ae.value = !1);
		}
		function Ge() {
			Re.value = !1, Ae.value = !1;
		}
		async function Ke() {
			if (!(ze.value || $.value || Q.value || Ie.value || W.value || Te.value)) {
				if (!H.name.trim() || H.sort_order === null) {
					Le.value = "请填写分类名称和排序";
					return;
				}
				je.value = !0, Le.value = "";
				try {
					await te("categories", {
						target_space_ids: !H.id && U.enabled ? H.target_space_ids : void 0,
						name: H.name,
						parent_id: H.parent_id || null,
						sort_order: H.sort_order,
						is_enabled: H.is_enabled,
						id: H.id || void 0,
						row_version: H.id ? H.row_version : void 0
					}), Ae.value = !1, v.success("保存成功"), await Promise.all([fe(), Xe()]);
				} catch (e) {
					Le.value = t(e);
				} finally {
					je.value = !1;
				}
			}
		}
		function qe() {
			!H.id || !g("delete") || $.value || Q.value || Ie.value || (Fe.value = "", Pe.value = !0);
		}
		async function Je() {
			if (!(!Pe.value || !H.id || !g("delete") || $.value || Q.value || Ie.value)) {
				Me.value = !0, Fe.value = "";
				try {
					await r("categories", H.id, H.row_version), Pe.value = !1, Ae.value = !1, v.success("分类已删除"), await Promise.all([fe(), Xe()]);
				} catch (e) {
					Fe.value = t(e);
				} finally {
					Me.value = !1;
				}
			}
		}
		let Ye = y(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(w.value?.categories || []).filter((e) => !e.parent_id && e.id !== H.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Xe = D.loadMetadata;
		return ue(() => {
			Ve?.abort();
		}), (e, t) => (j(), S("div", X, [
			E(F(n), A(F(le), {
				"auto-refreshable": !1,
				columns: O,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Z}管理`,
				data: F(I)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [g("add") ? (j(), b(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => He()
				}, {
					icon: z(() => [E(F(_), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [T("新增" + P(Z))]),
					_: 1
				})) : x("", !0), E(F(p), {
					size: "sm",
					disabled: !F(L).children.size,
					onClick: F(B)
				}, {
					icon: z(() => [E(F(_), {
						name: F(_e) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [T(" " + P(F(_e) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [E(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(L).children.has(e.id),
					expanded: F(ge).has(e.id),
					onToggle: (t) => F(ve)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [E(F(p), {
					size: "sm",
					"icon-only": "",
					title: g("edit") ? `编辑${Z}` : `${Z}详情`,
					"aria-label": `编辑${Z}`,
					onClick: (t) => He(e.id)
				}, {
					default: z(() => [E(F(_), {
						name: g("edit") ? "square-pen" : "panel-right-open",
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
			E(F(f), {
				modelValue: Ae.value,
				"onUpdate:modelValue": t[6] ||= (e) => Ae.value = e,
				title: `${H.id ? "编辑" : "新增"}新闻${Z}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ue
			}, {
				footer: z(() => [
					H.id && g("delete") ? (j(), b(F(p), {
						key: 0,
						variant: "danger",
						disabled: Q.value || Ie.value || $.value,
						onClick: qe
					}, {
						icon: z(() => [E(F(_), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[11] ||= T("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						disabled: $.value,
						onClick: We
					}, {
						default: z(() => [...t[12] ||= [T("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					ze.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						variant: "primary",
						loading: je.value,
						disabled: Q.value || Ie.value || Me.value || F(W) || !!F(Te),
						onClick: Ke
					}, {
						default: z(() => [T("保存" + P(Z))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [C("div", {
					class: "taxonomy-editor",
					"aria-busy": Q.value
				}, [
					Q.value ? (j(), b(F(ae), { key: 0 })) : x("", !0),
					Le.value ? (j(), b(F(oe), {
						key: 1,
						type: "error",
						closable: !1,
						description: Le.value
					}, null, 8, ["description"])) : x("", !0),
					!Q.value && !Ie.value ? (j(), b(F(l), {
						key: 2,
						model: H,
						"label-position": "top",
						onSubmit: ye(Ke, ["prevent"])
					}, {
						default: z(() => [
							!H.id && F(U).enabled ? (j(), b(xe, {
								key: 0,
								modelValue: H.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => H.target_space_ids = e, F(U).update],
								options: w.value?.cms_create_targets,
								disabled: $.value || ze.value,
								error: F(Te)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : x("", !0),
							H.id ? (j(), b(F(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [E(F(h), {
									"model-value": H.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : x("", !0),
							E(F(a), {
								label: `${Z}名称`,
								required: ""
							}, {
								default: z(() => [E(F(h), {
									modelValue: H.name,
									"onUpdate:modelValue": t[2] ||= (e) => H.name = e,
									maxlength: 120,
									disabled: ze.value || $.value,
									"aria-label": `${Z}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							E(F(a), { label: "父分类" }, {
								default: z(() => [C("div", Oe, [E(F(d), {
									modelValue: H.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => H.parent_id = e,
									options: Ye.value,
									disabled: ze.value || $.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[10] ||= C("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							C("div", ke, [E(F(a), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [E(F(o), {
									modelValue: H.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => H.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: ze.value || $.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), E(F(a), { label: "启用状态" }, {
								default: z(() => [E(Ee, {
									modelValue: H.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => H.is_enabled = e,
									disabled: ze.value || $.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : x("", !0)
				], 8, De)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			E(F(u), {
				modelValue: Pe.value,
				"onUpdate:modelValue": t[7] ||= (e) => Pe.value = e,
				title: "删除新闻分类",
				target: Ne.value || H.id,
				message: "确认删除该新闻分类？",
				description: "有关联新闻或子分类的分类无法删除。",
				loading: Me.value,
				error: Fe.value,
				onConfirm: Je
			}, null, 8, [
				"modelValue",
				"target",
				"loading",
				"error"
			]),
			E(F(f), {
				modelValue: Re.value,
				"onUpdate:modelValue": t[9] ||= (e) => Re.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: t[8] ||= (e) => Re.value = !1 }, {
					default: z(() => [...t[13] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: Ge
				}, {
					default: z(() => [...t[14] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-579ae937"]]), Q = {
	news: "新闻",
	help: "文章",
	announcement: "公告"
}, je = [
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
function Me(e, t, n, r, i = Date.now()) {
	let a = {}, o = Q[n];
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
function Ne(e, t) {
	let n = {}, r = [], i = Q[t], a = {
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
			let i = je.includes(s) ? s : e === t ? a[o] : void 0;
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
function Pe(e, t, n, r) {
	let i = M(), a = M(), o = M(null), s = M(Date.now()), c = pe({}), l = M(""), u = Object.fromEntries(je.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), d = y(() => o.value ? Me(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), f = y(() => ({
		...c,
		...d.value
	})), ee = y(() => Object.keys(f.value).length);
	for (let t of je) R(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function te() {
		f.value.seo_description && a.value?.focus();
	}
	async function ne() {
		await ce();
		let e = [...i.value?.querySelectorAll("[data-prop]") || []].find((e) => f.value[e.dataset.prop]);
		if (!e && f.value.seo_description) {
			r.value ? te() : r.value = !0;
			return;
		}
		e && (e.scrollIntoView({
			block: "center",
			behavior: "auto"
		}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
	}
	async function re(e) {
		o.value = e === "draft" ? "draft" : "publish", s.value = Date.now(), l.value = "";
		for (let e of je) delete c[e];
		return ee.value ? (await ne(), !1) : !0;
	}
	function ie(e) {
		let t = Ne(e, n);
		Object.assign(c, t.fields), l.value = t.general;
	}
	return {
		editorRoot: i,
		seoInput: a,
		fieldRules: u,
		fieldErrors: f,
		pendingCount: ee,
		saveError: l,
		validateSave: re,
		setSaveFailure: ie,
		focusFirstError: ne,
		focusSeoError: te
	};
}
//#endregion
//#region src/cms/views/content/news/list/ArticleEditor.vue?vue&type=script&setup=true&lang.ts
var Fe = ["aria-busy"], Ie = { class: "article-editor__header" }, Le = { class: "article-editor__heading" }, Re = { class: "article-editor__commands" }, ze = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, $ = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Be = {
	key: 0,
	class: "article-editor__loading"
}, Ve = {
	key: 0,
	class: "article-editor__error"
}, He = { class: "article-editor__body" }, Ue = { class: "article-editor__settings" }, We = { class: "article-editor__content" }, Ge = ["aria-invalid", "disabled"], Ke = ["aria-invalid", "disabled"], qe = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(e, { emit: n }) {
		let { newsError: i, newsCategoryLabel: c, deleteNews: ee, getNewsDetail: te, getNewsMetadata: ne, saveNews: re, uploadNewsCover: ie } = we(), { hasPermission: m } = V(), g = e, w = n, D = M(!0), O = M(!1), k = M(!1), A = M(""), ce = M(!1), le = M(!1), fe = M(!1), me = M(""), N = M(!1), he = M(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = M(!1), ve = y(() => m(["cms_news:publish"])), B = y(() => !m([`cms_news:${g.articleId ? "edit" : "add"}`]) || !ve.value && L.value !== "draft"), H = y(() => m(["cms_news:delete"]) && (ve.value || L.value === "draft"));
		async function U() {
			if (!(!H.value || O.value || D.value || k.value)) {
				O.value = !0, A.value = "";
				try {
					await ee("articles", J.id, J.row_version), qe = JSON.stringify(J), v.success("新闻已删除"), w("saved");
				} catch (e) {
					A.value = i(e), N.value = !1;
				} finally {
					O.value = !1;
				}
			}
		}
		let W = y(() => B.value || O.value), G = Se(ne, (e) => {
			I.value = e, e.categories.some((e) => e.id === J.category_id && e.parent_id && e.effective_enabled) || (J.category_id = "");
		}), { pending: K, failure: q } = G, J = pe({
			target_space_ids: [],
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
		}), { editorRoot: Y, seoInput: Ce, fieldRules: Te, fieldErrors: X, pendingCount: De, saveError: Oe, validateSave: ke, setSaveFailure: Z, focusFirstError: Ae, focusSeoError: Q } = Pe(J, () => I.value?.categories || [], "news", ce), je = y(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Me = y(() => I.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), Ne = y({
			get: () => Me.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), qe = "", Je;
		function Ye(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Xe() {
			G.reset(), Je?.abort(), Je = new AbortController();
			let e = Je;
			D.value = !0, k.value = !1, A.value = "";
			try {
				if (I.value = await ne(e.signal, G.scope(!g.articleId)), g.articleId) {
					let t = await te("articles", g.articleId, e.signal);
					if (I.value = await ne(e.signal, { space_id: String(t.space_id) }), he.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					me.value = t.title;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(J, { [e]: t[e] });
					J.category_id = t.category_id || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) J[e] = t[e] || "";
					J.scheduled_local = t.publish_status === "scheduled" ? Ye(t.scheduled_at) : "", L.value = t.publish_status;
				}
				qe = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (A.value = i(t), k.value = !0);
			} finally {
				e.signal.aborted || (D.value = !1);
			}
		}
		let Ze = () => !D.value && !k.value && qe !== JSON.stringify(J);
		function Qe() {
			Ze() ? le.value = !0 : w("close");
		}
		function $e() {
			L.value === "draft" ? tt("draft") : fe.value = !0;
		}
		function et() {
			fe.value = !1, tt("draft");
		}
		async function tt(e) {
			if (W.value || D.value || k.value || R.value || K.value || q.value || (A.value = "", !await ke(e))) return;
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			O.value = !0, A.value = "";
			try {
				await re("articles", {
					...J,
					target_space_ids: !J.id && G.enabled ? J.target_space_ids : void 0,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					category_id: J.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), qe = JSON.stringify(J), v.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), w("saved");
			} catch (e) {
				Z(e);
			} finally {
				O.value = !1;
			}
			De.value && await Ae();
		}
		function nt(e) {
			A.value = i(e);
		}
		let rt = (e) => {
			Ze() && (e.preventDefault(), e.returnValue = "");
		};
		return be(() => !O.value && !R.value && (!Ze() || window.confirm("新闻有未保存的修改，确定离开？"))), de(() => {
			Xe(), window.addEventListener("beforeunload", rt);
		}), ue(() => {
			Je?.abort(), window.removeEventListener("beforeunload", rt);
		}), (n, i) => (j(), S("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": D.value || O.value
		}, [
			C("header", Ie, [
				E(F(p), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: O.value || R.value,
					onClick: Qe
				}, {
					default: z(() => [E(F(_), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				C("div", Le, [C("h2", null, P(e.articleId ? "编辑新闻" : "新增新闻"), 1), C("span", null, P(I.value?.source_locale || "zh-CN") + " · " + P(he.value), 1)]),
				C("div", Re, [
					e.articleId && H.value ? (j(), b(F(p), {
						key: 0,
						size: "sm",
						disabled: D.value || k.value || O.value || R.value,
						onClick: i[0] ||= (e) => N.value = !0
					}, {
						default: z(() => [...i[28] ||= [T("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						size: "sm",
						disabled: D.value || k.value,
						onClick: i[1] ||= (e) => ce.value = !0
					}, {
						icon: z(() => [E(F(_), {
							name: "search",
							size: 14
						})]),
						default: z(() => [i[29] ||= T("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						size: "sm",
						disabled: D.value || k.value || O.value || R.value || F(K) || !!F(q),
						onClick: $e
					}, {
						icon: z(() => [E(F(_), {
							name: "save",
							size: 14
						})]),
						default: z(() => [i[30] ||= T("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(Oe) ? (j(), S("span", ze, P(F(Oe)), 1)) : x("", !0),
					!B.value && F(De) ? (j(), S("span", $, "还有 " + P(F(De)) + " 项待完善", 1)) : x("", !0),
					!B.value && ve.value ? (j(), b(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: D.value || k.value || R.value || F(K) || !!F(q),
						loading: O.value,
						onClick: i[2] ||= (e) => tt(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [E(F(_), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [T(P(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : x("", !0)
				])
			]),
			D.value ? (j(), S("div", Be, [E(F(ae))])) : k.value ? (j(), b(F(t), {
				key: 1,
				kind: "failed",
				description: A.value
			}, {
				action: z(() => [E(F(p), {
					size: "sm",
					variant: "primary",
					onClick: Xe
				}, {
					default: z(() => [...i[31] ||= [T("重新加载", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["description"])) : (j(), S(se, { key: 2 }, [A.value ? (j(), S("div", Ve, [E(F(oe), {
				type: "error",
				description: A.value,
				closable: !1
			}, null, 8, ["description"])])) : x("", !0), C("div", He, [C("aside", Ue, [E(F(l), {
				model: J,
				rules: F(Te),
				"label-position": "top",
				onSubmit: i[13] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!g.articleId && F(G).enabled ? (j(), b(xe, {
						key: 0,
						modelValue: J.target_space_ids,
						"onUpdate:modelValue": [i[3] ||= (e) => J.target_space_ids = e, F(G).update],
						options: I.value?.cms_create_targets,
						disabled: W.value,
						error: F(q)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : x("", !0),
					E(F(a), {
						label: "新闻分类",
						prop: "category_id",
						error: F(X).category_id,
						required: ""
					}, {
						default: z(() => [E(F(d), {
							modelValue: Ne.value,
							"onUpdate:modelValue": i[4] ||= (e) => Ne.value = e,
							options: je.value,
							placeholder: Me.value ? "原分类：" + Me.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: W.value,
							"aria-label": "新闻分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					i[32] ||= C("h3", null, "新闻设置", -1),
					E(F(a), {
						label: "新闻封面",
						prop: "cover_url",
						error: F(X).cover_url
					}, {
						default: z(() => [E(s, {
							modelValue: J.cover_url,
							"onUpdate:modelValue": i[5] ||= (e) => J.cover_url = e,
							label: "新闻封面",
							disabled: W.value,
							upload: F(ie),
							onBusyChange: i[6] ||= (e) => R.value = e,
							onStart: i[7] ||= (e) => A.value = "",
							onError: nt
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "内容来源",
						prop: "content_source",
						error: F(X).content_source
					}, {
						default: z(() => [E(F(h), {
							modelValue: J.content_source,
							"onUpdate:modelValue": i[8] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "作者署名",
						prop: "author_name",
						error: F(X).author_name
					}, {
						default: z(() => [E(F(h), {
							modelValue: J.author_name,
							"onUpdate:modelValue": i[9] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "前端排序",
						prop: "sort_order",
						error: F(X).sort_order
					}, {
						default: z(() => [E(F(o), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": i[10] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[33] ||= C("h3", null, "发布设置", -1),
					E(F(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(X).is_enabled
					}, {
						default: z(() => [E(Ee, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": i[11] ||= (e) => J.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(X).scheduled_local
					}, {
						default: z(() => [E(F(h), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": i[12] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !ve.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[34] ||= C("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), C("main", We, [E(F(l), {
				model: J,
				rules: F(Te),
				"label-position": "top",
				onSubmit: i[17] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					E(F(a), {
						label: "标题",
						prop: "title",
						error: F(X).title,
						required: ""
					}, {
						default: z(() => [E(F(h), {
							modelValue: J.title,
							"onUpdate:modelValue": i[14] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "摘要",
						prop: "summary",
						error: F(X).summary
					}, {
						default: z(() => [_e(C("textarea", {
							"onUpdate:modelValue": i[15] ||= (e) => J.summary = e,
							"aria-invalid": !!F(X).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "新闻摘要"
						}, null, 8, Ge), [[ge, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "正文",
						prop: "body_html",
						error: F(X).body_html
					}, {
						default: z(() => [E(F(r), {
							modelValue: J.body_html,
							"onUpdate:modelValue": i[16] ||= (e) => J.body_html = e,
							readonly: B.value,
							disabled: O.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": z(({ url: e, setUrl: t, setBusy: n }) => [E(s, {
								label: "正文图片",
								"model-value": e,
								upload: F(ie),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: nt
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
			E(F(f), {
				modelValue: ce.value,
				"onUpdate:modelValue": i[21] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [E(F(p), {
					variant: "primary",
					onClick: i[20] ||= (e) => ce.value = !1
				}, {
					default: z(() => [...i[35] ||= [T("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [E(F(l), {
					model: J,
					rules: F(Te),
					"label-position": "top",
					onSubmit: i[19] ||= ye(() => {}, ["prevent"])
				}, {
					default: z(() => [E(F(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(X).seo_description
					}, {
						default: z(() => [_e(C("textarea", {
							ref_key: "seoInput",
							ref: Ce,
							"onUpdate:modelValue": i[18] ||= (e) => J.seo_description = e,
							"aria-invalid": !!F(X).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ke), [[ge, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": i[22] ||= (e) => N.value = e,
				title: "删除新闻",
				target: me.value || J.id,
				message: "确认删除该新闻？",
				description: "删除后，该新闻将不再展示，请谨慎操作。",
				loading: O.value,
				onConfirm: U
			}, null, 8, [
				"modelValue",
				"target",
				"loading"
			]),
			E(F(f), {
				modelValue: le.value,
				"onUpdate:modelValue": i[25] ||= (e) => le.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[23] ||= (e) => le.value = !1 }, {
					default: z(() => [...i[36] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: i[24] ||= (e) => w("close")
				}, {
					default: z(() => [...i[37] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(f), {
				modelValue: fe.value,
				"onUpdate:modelValue": i[27] ||= (e) => fe.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[26] ||= (e) => fe.value = !1 }, {
					default: z(() => [...i[38] ||= [T("取消", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: et
				}, {
					default: z(() => [...i[39] ||= [T("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Fe));
	}
}), [["__scopeId", "data-v-ddb62df2"]]), Je = { class: "news-articles" }, Ye = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: r, getNewsList: i, getNewsMetadata: a } = we(), { hasPermission: o } = V(), { formatDateTime: s } = V(), c = M(!1), l = M(), u = (e) => o([`cms_news:${e}`]), d = M(), f = Y(a, (e) => {
			d.value = e;
		}), te = [
			...J(),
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
				formatter: (e, t) => t.category_path === void 0 ? r(d.value, e) : t.category_path ?? "—"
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
		], ne = y(() => [
			...f.fields,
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
		]), { proTableBindings: re, reload: m } = f.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ne,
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
		})), h = f.loadMetadata;
		function g(e) {
			l.value = e, c.value = !0;
		}
		function v() {
			c.value = !1, m(), h();
		}
		return (e, r) => (j(), S("div", Je, [c.value ? (j(), b(qe, {
			key: 0,
			"article-id": l.value,
			onClose: r[0] ||= (e) => c.value = !1,
			onSaved: v
		}, null, 8, ["article-id"])) : x("", !0), _e(E(F(n), A(F(re), {
			"auto-refreshable": !1,
			columns: te,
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
			"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [u("add") ? (j(), b(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: r[1] ||= (e) => g()
			}, {
				icon: z(() => [E(F(_), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [r[2] ||= T("新增新闻", -1)]),
				_: 1
			})) : x("", !0)]),
			"cell-publish_status": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [T(P(F(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [T(P(F(s)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [E(F(p), {
				size: "sm",
				"icon-only": "",
				title: u("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": u("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => g(e.id)
			}, {
				default: z(() => [E(F(_), {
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
		}, 16), [[L, !c.value]])]));
	}
}), [["__scopeId", "data-v-8976149c"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function Xe() {
	let e = V().request, t = "/cms/academy";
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
		uploadAcademyCover: m(e, "/cms/academy/upload"),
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
var Ze = ["aria-busy"], Qe = { class: "taxonomy-editor__row" }, $e = "分类", et = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "CategoryTable",
	setup(e) {
		let { hasPermission: t } = V(), { formatDateTime: r } = V(), { academyDifficulties: i, academyError: s, getAcademyList: c, getAcademyMetadata: d, getAcademyDetail: ne, saveAcademy: re, deleteAcademyCategory: m } = Xe(), g = (e) => t([`cms_academy_category:${e}`]), w = Y(d), D = [
			...J(),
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
		], O = [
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
		], { proTableBindings: k, reload: ce, currentPage: le, pageSize: de, total: fe } = w.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: O,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), a = await c("categories", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: a.lists,
					total: a.count
				};
			}
		})), me = () => ({
			target_space_ids: [],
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
		}), N = pe(me()), he = M(), I = Se(d, (e) => {
			he.value = e;
		}), ge = M(!1), L = M(!1), R = M(!1), _e = M(!1), ve = M(""), B = M(!1), be = M(""), H = M(!1), U = M(""), W = M(!1), G = y(() => !g(N.id ? "edit" : "add")), K = y(() => R.value || _e.value), q = "", we;
		async function Te(e) {
			we?.abort(), we = new AbortController();
			let t = we;
			Object.assign(N, me(), { id: e || "" }), U.value = "", B.value = !1, be.value = "", H.value = !1, ge.value = !0, L.value = !!e || I.enabled, q = JSON.stringify(N);
			try {
				if (!e) {
					I.enabled && (he.value = await d(t.signal, I.scope(!0)));
					return;
				}
				let n = await ne("categories", e, t.signal);
				if (t.signal.aborted) return;
				ve.value = n.name, Object.assign(N, {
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
				}), q = JSON.stringify(N);
			} catch (e) {
				t.signal.aborted || (H.value = !0, U.value = s(e));
			} finally {
				t.signal.aborted || (L.value = !1);
			}
		}
		function Ee() {
			return K.value ? !1 : !L.value && !H.value && JSON.stringify(N) !== q ? (W.value = !0, !1) : (we?.abort(), !0);
		}
		function X() {
			K.value || (we?.abort(), ge.value = !1);
		}
		function De() {
			W.value = !1, ge.value = !1;
		}
		async function Oe() {
			if (!(G.value || K.value || L.value || H.value)) {
				if (!N.name.trim() || N.sort_order === null) {
					U.value = "请填写名称和排序";
					return;
				}
				R.value = !0, U.value = "";
				try {
					await re("categories", {
						...N,
						target_space_ids: !N.id && I.enabled ? N.target_space_ids : void 0,
						id: N.id || void 0,
						row_version: N.id ? N.row_version : void 0
					}), ge.value = !1, v.success("保存成功"), await ce();
				} catch (e) {
					U.value = s(e);
				} finally {
					R.value = !1;
				}
			}
		}
		function ke() {
			!N.id || !g("delete") || K.value || L.value || H.value || (be.value = "", B.value = !0);
		}
		async function Z() {
			if (!(!B.value || !N.id || !g("delete") || K.value || L.value || H.value)) {
				_e.value = !0, be.value = "";
				try {
					await m({
						id: N.id,
						row_version: N.row_version
					}), B.value = !1, ge.value = !1, v.success("分类已删除"), await ce(), le.value = Math.min(le.value, Math.max(1, Math.ceil(fe.value / de.value)));
				} catch (e) {
					be.value = s(e);
				} finally {
					_e.value = !1;
				}
			}
		}
		return ue(() => we?.abort()), (e, t) => (j(), S(se, null, [
			E(F(n), A(F(k), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${$e}管理`,
				"page-sizes": [
					20,
					50,
					100
				]
			}), {
				"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [g("add") ? (j(), b(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Te()
				}, {
					icon: z(() => [E(F(_), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [T("新增" + P($e))]),
					_: 1
				})) : x("", !0)]),
				"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [E(F(p), {
					size: "sm",
					"icon-only": "",
					title: g("edit") ? `编辑${$e}` : `${$e}详情`,
					"aria-label": `编辑${$e}`,
					onClick: (t) => Te(e.id)
				}, {
					default: z(() => [E(F(_), {
						name: g("edit") ? "square-pen" : "panel-right-open",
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
			E(F(f), {
				modelValue: ge.value,
				"onUpdate:modelValue": t[5] ||= (e) => ge.value = e,
				title: `${N.id ? "编辑" : "新增"}课程${$e}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": Ee
			}, {
				footer: z(() => [
					N.id && g("delete") ? (j(), b(F(p), {
						key: 0,
						variant: "danger",
						disabled: L.value || H.value || K.value,
						onClick: ke
					}, {
						icon: z(() => [E(F(_), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[9] ||= T("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						disabled: K.value,
						onClick: X
					}, {
						default: z(() => [...t[10] ||= [T("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						variant: "primary",
						loading: R.value,
						disabled: L.value || H.value || _e.value,
						onClick: Oe
					}, {
						default: z(() => [T("保存" + P($e))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [C("div", {
					class: "taxonomy-editor",
					"aria-busy": L.value
				}, [
					L.value ? (j(), b(F(ae), { key: 0 })) : x("", !0),
					U.value ? (j(), b(F(oe), {
						key: 1,
						type: "error",
						closable: !1,
						description: U.value
					}, null, 8, ["description"])) : x("", !0),
					!L.value && !H.value ? (j(), b(F(l), {
						key: 2,
						model: N,
						"label-position": "top",
						onSubmit: ye(Oe, ["prevent"])
					}, {
						default: z(() => [
							!N.id && F(I).enabled ? (j(), b(xe, {
								key: 0,
								modelValue: N.target_space_ids,
								"onUpdate:modelValue": t[1] ||= (e) => N.target_space_ids = e,
								options: he.value?.cms_create_targets,
								disabled: K.value || G.value
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : x("", !0),
							E(F(a), {
								label: `${$e}名称`,
								required: ""
							}, {
								default: z(() => [E(F(h), {
									modelValue: N.name,
									"onUpdate:modelValue": t[2] ||= (e) => N.name = e,
									maxlength: 120,
									disabled: G.value || K.value,
									"aria-label": `${$e}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C("div", Qe, [E(F(a), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [E(F(o), {
									modelValue: N.sort_order,
									"onUpdate:modelValue": t[3] ||= (e) => N.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: G.value || K.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), E(F(a), { label: "启用状态" }, {
								default: z(() => [E(F(te), {
									modelValue: N.is_enabled,
									"onUpdate:modelValue": t[4] ||= (e) => N.is_enabled = e,
									disabled: G.value || K.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : x("", !0)
				], 8, Ze)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			E(F(u), {
				modelValue: B.value,
				"onUpdate:modelValue": t[6] ||= (e) => B.value = e,
				title: "删除课程分类",
				target: ve.value || N.id,
				message: "确认删除该课程分类？",
				description: "有关联课程的分类无法删除。",
				loading: _e.value,
				error: be.value,
				onConfirm: Z
			}, null, 8, [
				"modelValue",
				"target",
				"loading",
				"error"
			]),
			E(F(f), {
				modelValue: W.value,
				"onUpdate:modelValue": t[8] ||= (e) => W.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: t[7] ||= (e) => W.value = !1 }, {
					default: z(() => [...t[11] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: De
				}, {
					default: z(() => [...t[12] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-50d8ded9"]]), tt = { class: "academy-categories" }, nt = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		return (e, t) => (j(), S("div", tt, [E(et)]));
	}
}), [["__scopeId", "data-v-8f5e5114"]]), rt = [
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
function it(e) {
	if (/[\x00-\x20\\]/.test(e)) return !1;
	if (e.startsWith("/") && !e.startsWith("//")) return !0;
	try {
		let t = new URL(e);
		return /^https?:\/\//i.test(e) && ["http:", "https:"].includes(t.protocol);
	} catch {
		return !1;
	}
}
function at(e) {
	return e.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&nbsp;|&#0*(?:160|9|10|13|32);|&#x0*(?:a0|9|a|d|20);/gi, " ").trim().length > 0;
}
function ot(e, t, n, r = Date.now()) {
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
	(e.sort_order === null || !Number.isInteger(e.sort_order) || e.sort_order < 0 || e.sort_order > 2147483647) && (i.sort_order = "请填写 0–2147483647 之间的整数"), e.cover_url && !it(e.cover_url) && (i.cover_url = "封面地址必须为 HTTP(S) 或站内绝对路径");
	let o = e.category_ids.map((e) => t.find((t) => t.id === e));
	if (a && !o.length ? i.category_ids = "请选择课程分类" : o.some((e) => !e) ? i.category_ids = "所选分类已不可用，请重新选择" : a && o.some((e) => !e?.is_enabled) ? i.category_ids = "发布课程必须选择已启用的分类" : o.length > 50 && (i.category_ids = "最多选择 50 个课程分类"), a && !e.difficulty_level ? i.difficulty_level = "请选择课程难度" : e.difficulty_level !== "" && ![
		1,
		2,
		3
	].includes(e.difficulty_level) && (i.difficulty_level = "请选择有效的课程难度"), a && !at(e.body_html) && (i.body_html = "请填写课程正文"), n === "scheduled") {
		let t = new Date(e.scheduled_local).getTime();
		(!Number.isFinite(t) || t <= r) && (i.scheduled_local = "计划发布时间必须晚于当前时间");
	}
	return i;
}
var st = {
	课程标题不能为空: "title",
	"封面地址必须为 HTTP(S) 或站内绝对路径": "cover_url",
	计划发布时间必须晚于当前时间: "scheduled_local",
	发布课程必须选择分类: "category_ids",
	所选分类不存在或不属于当前学院模板: "category_ids",
	"发布课程必须选择已启用的分类，存在已停用分类": "category_ids",
	发布课程需要填写正文和课程难度: "body_html"
};
function ct(e) {
	let t = {}, n = [], r = e && typeof e == "object" ? e : {};
	for (let [e, i] of Object.entries(r.errors || {})) {
		let r = e.split(".")[0], a = r === "scheduled_at" ? "scheduled_local" : r;
		for (let r of Array.isArray(i) ? i : [i]) {
			if (typeof r != "string" || !r) continue;
			let i = rt.includes(a) ? a : e === "academy" ? st[r] : void 0;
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
var lt = ["aria-busy"], ut = { class: "course-editor__header" }, dt = { class: "course-editor__heading" }, ft = { class: "course-editor__commands" }, pt = {
	key: 2,
	class: "course-editor__save-error",
	role: "alert"
}, mt = {
	key: 3,
	class: "course-editor__publish-actions"
}, ht = {
	key: 0,
	class: "course-editor__pending",
	role: "status",
	"aria-live": "polite"
}, gt = {
	key: 0,
	class: "course-editor__loading"
}, _t = {
	key: 2,
	class: "course-editor__body"
}, vt = { class: "course-editor__settings" }, yt = { class: "course-editor__content" }, bt = ["disabled", "aria-invalid"], xt = ["disabled", "aria-invalid"], St = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(e, { emit: n }) {
		let { hasPermission: i } = V(), { academyDifficulties: c, academyError: ee, deleteAcademyCourse: ne, getAcademyDetail: re, getAcademyMetadata: ie, saveAcademy: m, uploadAcademyCover: g } = Xe(), oe = e, se = n, w = M(!0), D = M(!1), O = M(!1), k = M(""), A = M(!1), le = M(!1), fe = M(!1), me = M(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), N = M(), he = M("draft"), I = M(!1), L = M(""), ve = M(!1), B = M(""), H = y(() => i(["cms_academy:publish"])), U = y(() => !!oe.courseId && i(["cms_academy:delete"]) && (H.value || he.value === "draft")), W = y(() => !i([`cms_academy:${oe.courseId ? "edit" : "add"}`]) || !H.value && he.value !== "draft"), G = y(() => W.value || D.value), K = Se(ie, (e) => {
			N.value = e, Y.category_ids = Y.category_ids.filter((t) => e.categories.some((e) => e.id === t && e.is_enabled));
		}), { pending: q, failure: J } = K, Y = pe({
			target_space_ids: [],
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
		}), Ce = M(), we = M(), Te = M(null), Ee = M(Date.now()), X = pe({}), De = M(""), Oe = Object.fromEntries(rt.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), ke = y(() => Te.value ? ot(Y, N.value?.categories || [], Te.value === "draft" ? "draft" : Y.scheduled_local ? "scheduled" : "published", Ee.value) : {}), Z = y(() => ({
			...X,
			...ke.value
		})), Ae = y(() => Object.keys(Z.value).length);
		for (let e of rt) R(() => Y[e], () => {
			delete X[e], De.value = "", Ee.value = Date.now();
		}, { deep: !0 });
		function Q() {
			Z.value.seo_description && we.value?.focus();
		}
		async function je() {
			await ce();
			let e = [...Ce.value?.querySelectorAll("[data-prop]") || []].find((e) => Z.value[e.dataset.prop]);
			if (!e && Z.value.seo_description) {
				A.value ? Q() : A.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let Me = y(() => (N.value?.categories || []).map((e) => ({
			label: e.name + (e.is_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.is_enabled
		}))), Ne = "", Pe;
		function Fe(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Ie() {
			K.reset(), Pe?.abort(), Pe = new AbortController();
			let e = Pe;
			w.value = !0, O.value = !1, k.value = "";
			try {
				if (N.value = await ie(e.signal, K.scope(!oe.courseId)), oe.courseId) {
					let t = await re("courses", oe.courseId, e.signal);
					if (N.value = await ie(e.signal, { space_id: String(t.space_id) }), me.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					L.value = t.title;
					for (let e of [
						"id",
						"row_version",
						"title",
						"category_ids",
						"sort_order",
						"is_enabled"
					]) Object.assign(Y, { [e]: t[e] });
					Y.difficulty_level = t.difficulty_level || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url"
					]) Y[e] = t[e] || "";
					Y.scheduled_local = t.publish_status === "scheduled" ? Fe(t.scheduled_at) : "", he.value = t.publish_status;
				}
				Ne = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (k.value = ee(t), O.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Le = () => !w.value && !O.value && Ne !== JSON.stringify(Y);
		function Re() {
			Le() ? le.value = !0 : se("close");
		}
		function ze() {
			he.value === "draft" ? Be("draft") : fe.value = !0;
		}
		function $() {
			fe.value = !1, Be("draft");
		}
		async function Be(e) {
			if (G.value || w.value || O.value || I.value || q.value || J.value) return;
			Te.value = e === "draft" ? "draft" : "publish", Ee.value = Date.now(), De.value = "";
			for (let e of rt) delete X[e];
			if (Ae.value) {
				await je();
				return;
			}
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			D.value = !0, k.value = "";
			try {
				await m("courses", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					difficulty_level: Y.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Ne = JSON.stringify(Y), v.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), se("saved");
			} catch (e) {
				let t = ct(e);
				Object.assign(X, t.fields), De.value = t.general;
			} finally {
				D.value = !1;
			}
			Ae.value && await je();
		}
		function Ve() {
			B.value = "", ve.value = !0;
		}
		async function He() {
			if (!(!U.value || w.value || O.value || D.value || I.value)) {
				D.value = !0, B.value = "";
				try {
					await ne({
						id: Y.id,
						row_version: Y.row_version
					}), Ne = JSON.stringify(Y), ve.value = !1, v.success("课程已删除"), se("saved");
				} catch (e) {
					B.value = ee(e);
				} finally {
					D.value = !1;
				}
			}
		}
		function Ue(e) {
			X.cover_url = ee(e);
		}
		function We() {
			delete X.cover_url;
		}
		let Ge = (e) => {
			Le() && (e.preventDefault(), e.returnValue = "");
		};
		return be(() => !D.value && !I.value && (!Le() || window.confirm("课程有未保存的修改，确定离开？"))), de(() => {
			Ie(), window.addEventListener("beforeunload", Ge);
		}), ue(() => {
			Pe?.abort(), window.removeEventListener("beforeunload", Ge);
		}), (n, i) => (j(), S("section", {
			ref_key: "editorRoot",
			ref: Ce,
			class: "course-editor",
			"aria-busy": w.value || D.value
		}, [
			C("header", ut, [
				E(F(p), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: D.value || I.value,
					onClick: Re
				}, {
					default: z(() => [E(F(_), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				C("div", dt, [C("h2", null, P(e.courseId ? "编辑课程" : "新增课程"), 1), C("span", null, P(N.value?.source_locale || "zh-CN") + " · " + P(me.value), 1)]),
				C("div", ft, [
					U.value ? (j(), b(F(p), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: w.value || O.value || D.value || I.value,
						onClick: Ve
					}, {
						default: z(() => [...i[26] ||= [T("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						size: "sm",
						disabled: w.value || O.value,
						onClick: i[0] ||= (e) => A.value = !0
					}, {
						icon: z(() => [E(F(_), {
							name: "search",
							size: 14
						})]),
						default: z(() => [i[27] ||= T("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					W.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						size: "sm",
						disabled: w.value || O.value || D.value || I.value || F(q) || !!F(J),
						onClick: ze
					}, {
						icon: z(() => [E(F(_), {
							name: "save",
							size: 14
						})]),
						default: z(() => [i[28] ||= T("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					De.value ? (j(), S("span", pt, P(De.value), 1)) : x("", !0),
					W.value ? x("", !0) : (j(), S("div", mt, [Ae.value ? (j(), S("span", ht, "还有 " + P(Ae.value) + " 项待完善", 1)) : x("", !0), H.value ? (j(), b(F(p), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: w.value || O.value || I.value || F(q) || !!F(J),
						loading: D.value,
						onClick: i[1] ||= (e) => Be(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [E(F(_), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [T(P(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : x("", !0)]))
				])
			]),
			w.value ? (j(), S("div", gt, [E(F(ae))])) : O.value ? (j(), b(F(t), {
				key: 1,
				kind: "failed",
				description: k.value
			}, {
				action: z(() => [E(F(p), {
					size: "sm",
					variant: "primary",
					onClick: Ie
				}, {
					default: z(() => [...i[29] ||= [T("重新加载", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["description"])) : (j(), S("div", _t, [C("aside", vt, [E(F(l), {
				model: Y,
				rules: F(Oe),
				"label-position": "top",
				onSubmit: i[11] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!oe.courseId && F(K).enabled ? (j(), b(xe, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [i[2] ||= (e) => Y.target_space_ids = e, F(K).update],
						options: N.value?.cms_create_targets,
						disabled: G.value,
						error: F(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : x("", !0),
					E(F(a), {
						label: "课程分类",
						prop: "category_ids",
						error: Z.value.category_ids,
						required: ""
					}, {
						default: z(() => [E(F(d), {
							modelValue: Y.category_ids,
							"onUpdate:modelValue": i[3] ||= (e) => Y.category_ids = e,
							options: Me.value,
							multiple: "",
							filterable: "",
							clearable: "",
							disabled: G.value,
							"aria-label": "课程分类"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					i[31] ||= C("h3", null, "课程设置", -1),
					E(F(a), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Z.value.cover_url
					}, {
						default: z(() => [E(s, {
							modelValue: Y.cover_url,
							"onUpdate:modelValue": i[4] ||= (e) => Y.cover_url = e,
							label: "课程封面",
							disabled: G.value,
							upload: F(g),
							onBusyChange: i[5] ||= (e) => I.value = e,
							onStart: i[6] ||= (e) => k.value = "",
							onError: Ue,
							onSuccess: We
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), i[30] ||= C("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Z.value.difficulty_level
					}, {
						default: z(() => [E(F(d), {
							modelValue: Y.difficulty_level,
							"onUpdate:modelValue": i[7] ||= (e) => Y.difficulty_level = e,
							options: F(c),
							disabled: G.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "前端排序",
						prop: "sort_order",
						error: Z.value.sort_order
					}, {
						default: z(() => [E(F(o), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": i[8] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[32] ||= C("h3", null, "发布设置", -1),
					E(F(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: Z.value.is_enabled
					}, {
						default: z(() => [E(F(te), {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": i[9] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Z.value.scheduled_local
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": i[10] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !H.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), C("main", yt, [E(F(l), {
				model: Y,
				rules: F(Oe),
				"label-position": "top",
				onSubmit: i[15] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					E(F(a), {
						label: "标题",
						prop: "title",
						error: Z.value.title,
						required: ""
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.title,
							"onUpdate:modelValue": i[12] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "摘要",
						prop: "summary",
						error: Z.value.summary
					}, {
						default: z(() => [_e(C("textarea", {
							"onUpdate:modelValue": i[13] ||= (e) => Y.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-invalid": !!Z.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, bt), [[ge, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "正文",
						prop: "body_html",
						error: Z.value.body_html
					}, {
						default: z(() => [E(F(r), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": i[14] ||= (e) => Y.body_html = e,
							readonly: W.value,
							disabled: D.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": z(({ url: e, setUrl: t, setBusy: n }) => [E(s, {
								label: "正文图片",
								"model-value": e,
								upload: F(g),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: Ue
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
			E(F(f), {
				modelValue: A.value,
				"onUpdate:modelValue": i[19] ||= (e) => A.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: Q
			}, {
				footer: z(() => [E(F(p), {
					variant: "primary",
					onClick: i[18] ||= (e) => A.value = !1
				}, {
					default: z(() => [...i[33] ||= [T("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [E(F(l), {
					model: Y,
					rules: F(Oe),
					"label-position": "top",
					onSubmit: i[17] ||= ye(() => {}, ["prevent"])
				}, {
					default: z(() => [E(F(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Z.value.seo_description
					}, {
						default: z(() => [_e(C("textarea", {
							ref_key: "seoInput",
							ref: we,
							"onUpdate:modelValue": i[16] ||= (e) => Y.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-invalid": !!Z.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, xt), [[ge, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(u), {
				modelValue: ve.value,
				"onUpdate:modelValue": i[20] ||= (e) => ve.value = e,
				title: "删除学院课程",
				target: L.value || Y.id,
				message: "确认删除这门学院课程？",
				description: "删除后，该课程将不再展示，请谨慎操作。",
				loading: D.value,
				error: B.value,
				onConfirm: He
			}, null, 8, [
				"modelValue",
				"target",
				"loading",
				"error"
			]),
			E(F(f), {
				modelValue: le.value,
				"onUpdate:modelValue": i[23] ||= (e) => le.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[21] ||= (e) => le.value = !1 }, {
					default: z(() => [...i[34] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: i[22] ||= (e) => se("close")
				}, {
					default: z(() => [...i[35] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(f), {
				modelValue: fe.value,
				"onUpdate:modelValue": i[25] ||= (e) => fe.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[24] ||= (e) => fe.value = !1 }, {
					default: z(() => [...i[36] ||= [T("取消", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: $
				}, {
					default: z(() => [...i[37] ||= [T("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, lt));
	}
}), [["__scopeId", "data-v-63e83115"]]), Ct = { class: "academy-courses" }, wt = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = V(), { formatDateTime: r } = V(), { academyDifficulties: i, academyPublishStates: a, getAcademyList: o, getAcademyMetadata: s } = Xe(), c = M(!1), l = M(), u = (e) => t([`cms_academy:${e}`]), d = M(), f = Y(s, (e) => {
			d.value = e;
		}), te = [
			...J(),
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
				formatter: (e) => i.find((t) => t.value === Number(e))?.label || "-"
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
		], ne = y(() => [
			...f.fields,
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
				}, ...(d.value?.categories || []).map((e) => ({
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
				}, ...i]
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
				}, ...a]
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
		]), { proTableBindings: re, reload: m } = f.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ne,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), a = e.publish_range;
				Array.isArray(a) && a.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${a[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${a[1]}T23:59:59.999`)).toISOString());
				let s = await o("courses", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), h = f.loadMetadata;
		function g(e) {
			l.value = e, c.value = !0;
		}
		function v() {
			c.value = !1, m(), h();
		}
		return (e, t) => (j(), S("div", Ct, [c.value ? (j(), b(St, {
			key: 0,
			"course-id": l.value,
			onClose: t[0] ||= (e) => c.value = !1,
			onSaved: v
		}, null, 8, ["course-id"])) : x("", !0), _e(E(F(n), A(F(re), {
			"auto-refreshable": !1,
			columns: te,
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
			"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [u("add") ? (j(), b(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => g()
			}, {
				icon: z(() => [E(F(_), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [t[2] ||= T("新增课程", -1)]),
				_: 1
			})) : x("", !0)]),
			"cell-publish_status": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [T(P(F(a).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [T(P(F(r)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [E(F(p), {
				size: "sm",
				"icon-only": "",
				title: u("edit") ? "编辑课程" : "课程详情",
				"aria-label": u("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => g(e.id)
			}, {
				default: z(() => [E(F(_), {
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
		}, 16), [[L, !c.value]])]));
	}
}), [["__scopeId", "data-v-8efe9924"]]), Tt = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, Et = [
	"name",
	"checked",
	"value",
	"disabled",
	"onClick",
	"onKeydown"
], Dt = ["src"], Ot = {
	key: 0,
	class: "empty-hint"
}, kt = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "CategoryImagePicker",
	props: /*@__PURE__*/ k({
		options: {},
		groupName: {},
		disabled: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = he(e, "modelValue");
		function r(e) {
			t.disabled || (n.value = n.value === e ? "" : e);
		}
		return (t, i) => (j(), S("div", Tt, [(j(!0), S(se, null, me(e.options, (t) => (j(), S("label", { key: t.media_id }, [
			C("input", {
				type: "radio",
				name: e.groupName,
				checked: n.value === t.media_id,
				value: t.media_id,
				disabled: e.disabled,
				onClick: (e) => r(t.media_id),
				onKeydown: ve(ye((e) => !e.repeat && r(t.media_id), ["prevent"]), ["space"])
			}, null, 40, Et),
			C("img", {
				src: t.url,
				alt: ""
			}, null, 8, Dt),
			C("span", null, P(t.name), 1)
		]))), 128)), e.options.length ? x("", !0) : (j(), S("span", Ot, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-868b42f2"]]);
//#endregion
//#region src/cms/api/content/help.ts
function At() {
	let e = V().request, t = "/cms/help", n = (n, r = {}) => e.get({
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
	}, { isOpenRetry: !1 }), s = m(e, "/cms/help/categories/upload"), c = m(e, "/cms/help/upload"), l = [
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
	function u(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function d(e) {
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
		helpCategoryLabel: u,
		helpError: d
	};
}
//#endregion
//#region src/cms/views/content/help/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var jt = ["aria-checked", "disabled"], Mt = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (j(), S("button", {
			type: "button",
			role: "switch",
			class: le(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= C("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [C("span")], -1), C("span", null, P(e.modelValue ? "已启用" : "已停用"), 1)], 10, jt));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Nt = { class: "help-categories" }, Pt = ["aria-busy"], Ft = { class: "taxonomy-editor__field" }, It = { class: "taxonomy-editor__row" }, Lt = "分类", Rt = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { helpError: t, deleteHelp: r, getHelpMetadata: i, getHelpList: s, getHelpDetail: c, saveHelp: te } = At(), { hasPermission: ne } = V(), { formatDateTime: re } = V(), m = (e) => ne([`cms_help_category:${e}`]), g = M(), se = M(), w = Y(i, (e) => {
			g.value = e;
		}), D = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...J(),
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
				formatter: (e) => g.value?.categories.find((t) => t.id === e)?.name || "一级分类"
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
				formatter: re
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], O = y(() => [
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
				}, ...(g.value?.categories || []).filter((e) => !e.parent_id).map((e) => ({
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
		]), { proTableBindings: k, rows: ce, reload: le, currentPage: de } = w.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: O,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => s("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(o.total / n));
				return t > c && (de.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (me.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: fe, expanded: me, groups: N, allExpanded: he, toggle: I, toggleAll: ge } = q(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = pe(L()), _e = Se(i, (e) => {
			se.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: ve, failure: B } = _e, be = M(!1), H = M(!1), U = M(!1), W = M(!1), we = M(""), Te = M(!1), Ee = M(""), X = M(!1), De = M(""), Oe = y(() => !m(R.id ? "edit" : "add")), ke = y(() => U.value || W.value), Z = "", Ae;
		async function Q(e) {
			_e.reset(), Ae?.abort(), Ae = new AbortController();
			let n = Ae;
			Z = "", Object.assign(R, L(), { id: e || "" }), De.value = "", Te.value = !1, Ee.value = "", X.value = !1, be.value = !0, H.value = !0;
			try {
				if (se.value = await i(n.signal, _e.scope(!e)), !e || n.signal.aborted) return;
				let t = await c("categories", e, n.signal);
				if (se.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				we.value = t.name, Z = t.image_media_id || "", Object.assign(R, {
					image_media_id: Z,
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				});
			} catch (e) {
				n.signal.aborted || (X.value = !0, De.value = t(e));
			} finally {
				n.signal.aborted || (H.value = !1);
			}
		}
		function je() {
			return ke.value ? !1 : (Ae?.abort(), !0);
		}
		function Me() {
			je() && (be.value = !1);
		}
		async function Ne() {
			if (!(Oe.value || ke.value || H.value || X.value || ve.value || B.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					De.value = "请填写分类名称和排序";
					return;
				}
				U.value = !0, De.value = "";
				try {
					await te("categories", {
						target_space_ids: !R.id && _e.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id !== Z ? { image_media_id: R.image_media_id || null } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), be.value = !1, v.success("保存成功"), await Promise.all([le(), Le()]);
				} catch (e) {
					De.value = t(e);
				} finally {
					U.value = !1;
				}
			}
		}
		function Pe() {
			!R.id || !m("delete") || ke.value || H.value || X.value || (Ee.value = "", Te.value = !0);
		}
		async function Fe() {
			if (!(!Te.value || !R.id || !m("delete") || ke.value || H.value || X.value)) {
				W.value = !0, Ee.value = "";
				try {
					await r("categories", R.id, R.row_version), Te.value = !1, be.value = !1, v.success("分类已删除"), await Promise.all([le(), Le()]);
				} catch (e) {
					Ee.value = t(e);
				} finally {
					W.value = !1;
				}
			}
		}
		let Ie = y(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Le = w.loadMetadata;
		return ue(() => {
			Ae?.abort();
		}), (e, t) => (j(), S("div", Nt, [
			E(F(n), A(F(k), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Lt}管理`,
				data: F(fe)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [m("add") ? (j(), b(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Q()
				}, {
					icon: z(() => [E(F(_), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [T("新增" + P(Lt))]),
					_: 1
				})) : x("", !0), E(F(p), {
					size: "sm",
					disabled: !F(N).children.size,
					onClick: F(ge)
				}, {
					icon: z(() => [E(F(_), {
						name: F(he) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [T(" " + P(F(he) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [E(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(N).children.has(e.id),
					expanded: F(me).has(e.id),
					onToggle: (t) => F(I)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [E(F(p), {
					size: "sm",
					"icon-only": "",
					title: m("edit") ? `编辑${Lt}` : `${Lt}详情`,
					"aria-label": `编辑${Lt}`,
					onClick: (t) => Q(e.id)
				}, {
					default: z(() => [E(F(_), {
						name: m("edit") ? "square-pen" : "panel-right-open",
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
			E(F(f), {
				modelValue: be.value,
				"onUpdate:modelValue": t[7] ||= (e) => be.value = e,
				title: `${R.id ? "编辑" : "新增"}帮助${Lt}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": je
			}, {
				footer: z(() => [
					R.id && m("delete") ? (j(), b(F(p), {
						key: 0,
						variant: "danger",
						disabled: H.value || X.value || ke.value,
						onClick: Pe
					}, {
						icon: z(() => [E(F(_), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[10] ||= T("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						disabled: ke.value,
						onClick: Me
					}, {
						default: z(() => [...t[11] ||= [T("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Oe.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						variant: "primary",
						loading: U.value,
						disabled: H.value || X.value || W.value || F(ve) || !!F(B),
						onClick: Ne
					}, {
						default: z(() => [T("保存" + P(Lt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [C("div", {
					class: "taxonomy-editor",
					"aria-busy": H.value
				}, [
					H.value ? (j(), b(F(ae), { key: 0 })) : x("", !0),
					De.value ? (j(), b(F(oe), {
						key: 1,
						type: "error",
						closable: !1,
						description: De.value
					}, null, 8, ["description"])) : x("", !0),
					!H.value && !X.value ? (j(), b(F(l), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: ye(Ne, ["prevent"])
					}, {
						default: z(() => [
							!R.id && F(_e).enabled ? (j(), b(xe, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => R.target_space_ids = e, F(_e).update],
								options: se.value?.cms_create_targets,
								disabled: ke.value || Oe.value,
								error: F(B)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : x("", !0),
							R.id ? (j(), b(F(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [E(F(h), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : x("", !0),
							E(F(a), {
								label: `${Lt}名称`,
								required: ""
							}, {
								default: z(() => [E(F(h), {
									modelValue: R.name,
									"onUpdate:modelValue": t[2] ||= (e) => R.name = e,
									maxlength: 120,
									disabled: Oe.value || ke.value,
									"aria-label": `${Lt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							E(F(a), { label: "父分类" }, {
								default: z(() => [C("div", Ft, [E(F(d), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => R.parent_id = e,
									options: Ie.value,
									disabled: Oe.value || ke.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[9] ||= C("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							R.parent_id ? x("", !0) : (j(), b(F(a), {
								key: 2,
								label: "分类图片"
							}, {
								default: z(() => [E(kt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => R.image_media_id = e,
									options: se.value?.category_image_presets || [],
									"group-name": "help-category-image",
									disabled: Oe.value || ke.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							C("div", It, [E(F(a), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [E(F(o), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Oe.value || ke.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), E(F(a), { label: "启用状态" }, {
								default: z(() => [E(Mt, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => R.is_enabled = e,
									disabled: Oe.value || ke.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : x("", !0)
				], 8, Pt)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			E(F(u), {
				modelValue: Te.value,
				"onUpdate:modelValue": t[8] ||= (e) => Te.value = e,
				title: "删除帮助分类",
				target: we.value || R.id,
				message: "确认删除该帮助分类？",
				description: "有关联文章或子分类的分类无法删除。",
				loading: W.value,
				error: Ee.value,
				onConfirm: Fe
			}, null, 8, [
				"modelValue",
				"target",
				"loading",
				"error"
			])
		]));
	}
}), [["__scopeId", "data-v-8062184c"]]), zt = ["aria-busy"], Bt = { class: "article-editor__header" }, Vt = { class: "article-editor__heading" }, Ht = { class: "article-editor__commands" }, Ut = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Wt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Gt = {
	key: 0,
	class: "article-editor__loading"
}, Kt = {
	key: 0,
	class: "article-editor__error"
}, qt = { class: "article-editor__body" }, Jt = { class: "article-editor__settings" }, Yt = { class: "article-editor__related" }, Xt = { class: "article-editor__content" }, Zt = ["aria-invalid", "disabled"], Qt = ["aria-invalid", "disabled"], $t = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(e, { emit: n }) {
		let { helpError: i, helpCategoryLabel: c, deleteHelp: ee, getHelpDetail: te, getHelpMetadata: ne, getHelpList: re, saveHelp: ie, uploadHelpCover: m } = At(), { hasPermission: g } = V(), w = e, D = n, O = M(!0), k = M(!1), A = M(!1), ce = M(""), le = M(!1), fe = M(!1), me = M(!1), N = M(""), he = M(!1), I = M(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), L = M(), R = M("draft"), B = y(() => g(["cms_help:publish"])), H = y(() => !g([`cms_help:${w.articleId ? "edit" : "add"}`]) || !B.value && R.value !== "draft"), U = y(() => g(["cms_help:delete"]) && (B.value || R.value === "draft"));
		async function W() {
			if (!(!U.value || k.value || O.value || A.value)) {
				k.value = !0, ce.value = "";
				try {
					await ee("articles", Y.id, Y.row_version), ze = JSON.stringify(Y), v.success("文章已删除"), D("saved");
				} catch (e) {
					ce.value = i(e), he.value = !1;
				} finally {
					k.value = !1;
				}
			}
		}
		let G = y(() => H.value || k.value), K = Se(ne, (e) => {
			L.value = e, e.categories.some((e) => e.id === Y.category_id && e.parent_id && e.effective_enabled) || (Y.category_id = "");
		}), { pending: q, failure: J } = K, Y = pe({
			target_space_ids: [],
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
		}), { editorRoot: Ce, seoInput: we, fieldRules: Te, fieldErrors: Ee, pendingCount: X, saveError: De, validateSave: Oe, setSaveFailure: ke, focusFirstError: Z, focusSeoError: Ae } = Pe(Y, () => L.value?.categories || [], "help", le), Q = M(""), je = M(!1), Me = M([]), Ne = y(() => Me.value.filter((e) => e.id !== w.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function Fe() {
			if (!(G.value || je.value)) {
				je.value = !0;
				try {
					let e = await re("articles", {
						keyword: Q.value,
						page_size: 100
					}, $?.signal), t = Me.value.filter((e) => Y.related_content_ids.includes(e.id));
					Me.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					$?.signal.aborted || (ce.value = i(e));
				} finally {
					je.value = !1;
				}
			}
		}
		let Ie = y(() => (L.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(L.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Le = y(() => L.value?.categories.find((e) => e.id === Y.category_id && e.parent_id == null)), Re = y({
			get: () => Le.value ? "" : Y.category_id,
			set: (e) => {
				Y.category_id = e;
			}
		}), ze = "", $;
		function Be(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Ve() {
			K.reset(), $?.abort(), $ = new AbortController();
			let e = $;
			O.value = !0, A.value = !1, ce.value = "";
			try {
				if (L.value = await ne(e.signal, K.scope(!w.articleId)), w.articleId) {
					let t = await te("articles", w.articleId, e.signal);
					if (L.value = await ne(e.signal, { space_id: String(t.space_id) }), I.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					N.value = t.title;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(Y, { [e]: t[e] });
					Y.category_id = t.category_id || "", Y.search_keywords = t.search_keywords || "", Y.helpful_enabled = t.helpful_enabled ?? !0, Y.related_content_ids = t.related_content_ids || [], Me.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) Y[e] = t[e] || "";
					Y.scheduled_local = t.publish_status === "scheduled" ? Be(t.scheduled_at) : "", R.value = t.publish_status;
				}
				ze = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (ce.value = i(t), A.value = !0);
			} finally {
				e.signal.aborted || (O.value = !1);
			}
		}
		let He = () => !O.value && !A.value && ze !== JSON.stringify(Y);
		function Ue() {
			He() ? fe.value = !0 : D("close");
		}
		function We() {
			R.value === "draft" ? Ke("draft") : me.value = !0;
		}
		function Ge() {
			me.value = !1, Ke("draft");
		}
		async function Ke(e) {
			if (G.value || O.value || A.value || q.value || J.value || (ce.value = "", !await Oe(e))) return;
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			k.value = !0, ce.value = "";
			try {
				await ie("articles", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					category_id: Y.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ze = JSON.stringify(Y), v.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), D("saved");
			} catch (e) {
				ke(e);
			} finally {
				k.value = !1;
			}
			X.value && await Z();
		}
		function qe(e) {
			ce.value = i(e);
		}
		let Je = (e) => {
			He() && (e.preventDefault(), e.returnValue = "");
		};
		return be(() => !k.value && (!He() || window.confirm("文章有未保存的修改，确定离开？"))), de(() => {
			Ve(), window.addEventListener("beforeunload", Je);
		}), ue(() => {
			$?.abort(), window.removeEventListener("beforeunload", Je);
		}), (n, i) => (j(), S("section", {
			ref_key: "editorRoot",
			ref: Ce,
			class: "article-editor",
			"aria-busy": O.value || k.value
		}, [
			C("header", Bt, [
				E(F(p), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: k.value,
					onClick: Ue
				}, {
					default: z(() => [E(F(_), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				C("div", Vt, [C("h2", null, P(e.articleId ? "编辑文章" : "新增文章"), 1), C("span", null, P(L.value?.source_locale || "zh-CN") + " · " + P(I.value), 1)]),
				C("div", Ht, [
					e.articleId && U.value ? (j(), b(F(p), {
						key: 0,
						size: "sm",
						disabled: O.value || A.value || k.value,
						onClick: i[0] ||= (e) => he.value = !0
					}, {
						default: z(() => [...i[29] ||= [T("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						size: "sm",
						disabled: O.value || A.value,
						onClick: i[1] ||= (e) => le.value = !0
					}, {
						icon: z(() => [E(F(_), {
							name: "search",
							size: 14
						})]),
						default: z(() => [i[30] ||= T("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					H.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						size: "sm",
						disabled: O.value || A.value || k.value || F(q) || !!F(J),
						onClick: We
					}, {
						icon: z(() => [E(F(_), {
							name: "save",
							size: 14
						})]),
						default: z(() => [i[31] ||= T("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(De) ? (j(), S("span", Ut, P(F(De)), 1)) : x("", !0),
					!H.value && F(X) ? (j(), S("span", Wt, "还有 " + P(F(X)) + " 项待完善", 1)) : x("", !0),
					!H.value && B.value ? (j(), b(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: O.value || A.value || F(q) || !!F(J),
						loading: k.value,
						onClick: i[2] ||= (e) => Ke(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [E(F(_), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [T(P(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : x("", !0)
				])
			]),
			O.value ? (j(), S("div", Gt, [E(F(ae))])) : A.value ? (j(), b(F(t), {
				key: 1,
				kind: "failed",
				description: ce.value
			}, {
				action: z(() => [E(F(p), {
					size: "sm",
					variant: "primary",
					onClick: Ve
				}, {
					default: z(() => [...i[32] ||= [T("重新加载", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["description"])) : (j(), S(se, { key: 2 }, [ce.value ? (j(), S("div", Kt, [E(F(oe), {
				type: "error",
				description: ce.value,
				closable: !1
			}, null, 8, ["description"])])) : x("", !0), C("div", qt, [C("aside", Jt, [E(F(l), {
				model: Y,
				rules: F(Te),
				"label-position": "top",
				onSubmit: i[14] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!w.articleId && F(K).enabled ? (j(), b(xe, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [i[3] ||= (e) => Y.target_space_ids = e, F(K).update],
						options: L.value?.cms_create_targets,
						disabled: G.value,
						error: F(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : x("", !0),
					E(F(a), {
						label: "文章分类",
						prop: "category_id",
						error: F(Ee).category_id,
						required: ""
					}, {
						default: z(() => [E(F(d), {
							modelValue: Re.value,
							"onUpdate:modelValue": i[4] ||= (e) => Re.value = e,
							options: Ie.value,
							placeholder: Le.value ? "原分类：" + Le.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: G.value,
							"aria-label": "文章分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					i[35] ||= C("h3", null, "文章设置", -1),
					E(F(a), {
						label: "内容来源",
						prop: "content_source",
						error: F(Ee).content_source
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.content_source,
							"onUpdate:modelValue": i[5] ||= (e) => Y.content_source = e,
							maxlength: 160,
							disabled: G.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "作者署名",
						prop: "author_name",
						error: F(Ee).author_name
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.author_name,
							"onUpdate:modelValue": i[6] ||= (e) => Y.author_name = e,
							maxlength: 120,
							disabled: G.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "前端排序",
						prop: "sort_order",
						error: F(Ee).sort_order
					}, {
						default: z(() => [E(F(o), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": i[7] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[36] ||= C("h3", null, "发布设置", -1),
					E(F(a), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: F(Ee).search_keywords
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.search_keywords,
							"onUpdate:modelValue": i[8] ||= (e) => Y.search_keywords = e,
							maxlength: 2e3,
							disabled: G.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: F(Ee).helpful_enabled
					}, {
						default: z(() => [E(Mt, {
							modelValue: Y.helpful_enabled,
							"onUpdate:modelValue": i[9] ||= (e) => Y.helpful_enabled = e,
							disabled: G.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "相关文章",
						prop: "related_content_ids",
						error: F(Ee).related_content_ids
					}, {
						default: z(() => [C("div", Yt, [
							E(F(h), {
								modelValue: Q.value,
								"onUpdate:modelValue": i[10] ||= (e) => Q.value = e,
								disabled: G.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: ve(ye(Fe, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							E(F(p), {
								size: "sm",
								disabled: G.value,
								loading: je.value,
								onClick: Fe
							}, {
								default: z(() => [...i[33] ||= [T("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							E(F(d), {
								modelValue: Y.related_content_ids,
								"onUpdate:modelValue": i[11] ||= (e) => Y.related_content_ids = e,
								options: Ne.value,
								multiple: "",
								clearable: "",
								disabled: G.value,
								"aria-label": "相关文章"
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							]),
							i[34] ||= C("p", { class: "article-editor__hint" }, " 最多 20 篇，按选择顺序展示。可关联草稿，前台须按发布状态过滤。 ", -1)
						])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(Ee).is_enabled
					}, {
						default: z(() => [E(Mt, {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": i[12] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(Ee).scheduled_local
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": i[13] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !B.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[37] ||= C("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), C("main", Xt, [E(F(l), {
				model: Y,
				rules: F(Te),
				"label-position": "top",
				onSubmit: i[18] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					E(F(a), {
						label: "标题",
						prop: "title",
						error: F(Ee).title,
						required: ""
					}, {
						default: z(() => [E(F(h), {
							modelValue: Y.title,
							"onUpdate:modelValue": i[15] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "摘要",
						prop: "summary",
						error: F(Ee).summary
					}, {
						default: z(() => [_e(C("textarea", {
							"onUpdate:modelValue": i[16] ||= (e) => Y.summary = e,
							"aria-invalid": !!F(Ee).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-label": "文章摘要"
						}, null, 8, Zt), [[ge, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "正文",
						prop: "body_html",
						error: F(Ee).body_html
					}, {
						default: z(() => [E(F(r), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": i[17] ||= (e) => Y.body_html = e,
							readonly: H.value,
							disabled: k.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": z(({ url: e, setUrl: t, setBusy: n }) => [E(s, {
								label: "正文图片",
								"model-value": e,
								upload: F(m),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: qe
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
			E(F(f), {
				modelValue: le.value,
				"onUpdate:modelValue": i[22] ||= (e) => le.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [E(F(p), {
					variant: "primary",
					onClick: i[21] ||= (e) => le.value = !1
				}, {
					default: z(() => [...i[38] ||= [T("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [E(F(l), {
					model: Y,
					rules: F(Te),
					"label-position": "top",
					onSubmit: i[20] ||= ye(() => {}, ["prevent"])
				}, {
					default: z(() => [E(F(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(Ee).seo_description
					}, {
						default: z(() => [_e(C("textarea", {
							ref_key: "seoInput",
							ref: we,
							"onUpdate:modelValue": i[19] ||= (e) => Y.seo_description = e,
							"aria-invalid": !!F(Ee).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-label": "SEO 描述"
						}, null, 8, Qt), [[ge, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(u), {
				modelValue: he.value,
				"onUpdate:modelValue": i[23] ||= (e) => he.value = e,
				title: "删除帮助文章",
				target: N.value || Y.id,
				message: "确认删除该帮助文章？",
				description: "删除后，该文章将不再展示，请谨慎操作。",
				loading: k.value,
				onConfirm: W
			}, null, 8, [
				"modelValue",
				"target",
				"loading"
			]),
			E(F(f), {
				modelValue: fe.value,
				"onUpdate:modelValue": i[26] ||= (e) => fe.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[24] ||= (e) => fe.value = !1 }, {
					default: z(() => [...i[39] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: i[25] ||= (e) => D("close")
				}, {
					default: z(() => [...i[40] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(f), {
				modelValue: me.value,
				"onUpdate:modelValue": i[28] ||= (e) => me.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[27] ||= (e) => me.value = !1 }, {
					default: z(() => [...i[41] ||= [T("取消", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: Ge
				}, {
					default: z(() => [...i[42] ||= [T("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, zt));
	}
}), [["__scopeId", "data-v-09378dff"]]), en = { class: "help-articles" }, tn = {
	key: 0,
	class: "help-statistics-note"
}, nn = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let t = V(), { helpPublishStates: r, helpCategoryLabel: i, getHelpList: a, getHelpMetadata: o } = At(), { hasPermission: s } = V(), { formatDateTime: c } = V(), l = M(!1), u = M(), d = (e) => s([`cms_help:${e}`]), f = M(), te = Y(o, (e) => {
			f.value = e;
		}), ne = [
			...J(),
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
				formatter: (e, t) => t.category_path === void 0 ? i(f.value, e) : t.category_path ?? "—"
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
				formatter: c
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], re = y(() => [
			...te.fields,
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
				}, ...(f.value?.categories || []).map((e) => ({
					label: i(f.value, e.id),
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
		]), { proTableBindings: m, reload: h } = te.bindTable(ie({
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
		})), g = te.loadMetadata;
		function v(e) {
			u.value = e, l.value = !0;
		}
		function ae() {
			l.value = !1, h(), g();
		}
		return (e, i) => (j(), S("div", en, [
			!l.value && F(t).mode === "platform" ? (j(), S("p", tn, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : x("", !0),
			l.value ? (j(), b($t, {
				key: 1,
				"article-id": u.value,
				onClose: i[0] ||= (e) => l.value = !1,
				onSaved: ae
			}, null, 8, ["article-id"])) : x("", !0),
			_e(E(F(n), A(F(m), {
				"auto-refreshable": !1,
				columns: ne,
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
				"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [d("add") ? (j(), b(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[1] ||= (e) => v()
				}, {
					icon: z(() => [E(F(_), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [i[2] ||= T("新增文章", -1)]),
					_: 1
				})) : x("", !0)]),
				"cell-publish_status": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: z(() => [T(P(F(r).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": z(({ row: e }) => [T(P(F(c)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": z(({ row: e }) => [E(F(p), {
					size: "sm",
					"icon-only": "",
					title: d("edit") ? "编辑文章" : "文章详情",
					"aria-label": d("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => v(e.id)
				}, {
					default: z(() => [E(F(_), {
						name: d("edit") ? "square-pen" : "panel-right-open",
						size: 15
					}, null, 8, ["name"])]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"onClick"
				])]),
				_: 1
			}, 16), [[L, !l.value]])
		]));
	}
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function rn() {
	let e = V().request, t = "/cms/feedback", n = (n, r) => e.get({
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
var an = { class: "feedback-page" }, on = ["aria-busy"], sn = { class: "feedback-info" }, cn = { class: "feedback-content" }, ln = {
	key: 0,
	class: "muted"
}, un = { class: "attachment-title" }, dn = ["src", "alt"], fn = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = rn(), { formatDateTime: l } = V(), u = M({
			scenes: [],
			issues: []
		}), d = Y(r, (e) => {
			u.value = e;
		}), te = [
			...J(),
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
		], ne = y(() => [
			...d.fields.filter((e) => e.key !== "cms_source_type"),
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
				}, ...u.value.scenes.map((e) => ({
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
				}, ...u.value.issues.map((e) => ({
					label: `${u.value.scenes.find((t) => t.id === e.scene_id)?.name || "—"} / ${e.name}`,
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
		]), { proTableBindings: re } = d.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ne,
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
		})), m = M(!1), h = M(!1), g = M(""), v = M(), w = M({}), D = M(""), O;
		async function k(e) {
			O?.abort();
			let t = new AbortController();
			O = t, v.value = void 0, w.value = {}, g.value = "", D.value = "", m.value = !0, h.value = !0;
			try {
				let n = await i(e, t.signal);
				t.signal.aborted || (v.value = n);
			} catch (e) {
				t.signal.aborted || (g.value = c(e));
			} finally {
				t.signal.aborted || (h.value = !1);
			}
		}
		async function ce(e) {
			let t = O, n = v.value?.id;
			if (!(!t || !n || D.value)) {
				D.value = e, g.value = "";
				try {
					let r = await a(n, e, t.signal);
					!t.signal.aborted && /^data:image\/(png|jpeg|webp|svg\+xml|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/.test(r.data_url) && (w.value[e] = r.data_url);
				} catch (e) {
					t.signal.aborted || (g.value = c(e));
				} finally {
					t.signal.aborted || (D.value = "");
				}
			}
		}
		return R(m, (e) => {
			e || (O?.abort(), v.value = void 0, w.value = {}, g.value = "");
		}), ue(() => {
			O?.abort();
		}), (e, t) => (j(), S("div", an, [E(F(n), A(F(re), {
			"auto-refreshable": !1,
			columns: te,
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
			"cell-cms_source_type": z(({ row: e }) => [E(Ce, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: z(() => [T(P(F(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": z(({ row: e }) => [E(F(p), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => k(e.id)
			}, {
				default: z(() => [E(F(_), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), E(F(f), {
			modelValue: m.value,
			"onUpdate:modelValue": t[1] ||= (e) => m.value = e,
			title: "反馈详情",
			subtitle: v.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: z(() => [E(F(p), { onClick: t[0] ||= (e) => m.value = !1 }, {
				default: z(() => [...t[14] ||= [T("关闭", -1)]]),
				_: 1
			})]),
			default: z(() => [C("div", {
				class: "feedback-detail",
				"aria-busy": h.value
			}, [
				h.value ? (j(), b(F(ae), { key: 0 })) : x("", !0),
				g.value ? (j(), b(F(oe), {
					key: 1,
					type: "error",
					closable: !1,
					description: g.value
				}, null, 8, ["description"])) : x("", !0),
				v.value && !h.value ? (j(), S(se, { key: 2 }, [
					C("dl", sn, [
						C("div", null, [t[2] ||= C("dt", null, "UID", -1), C("dd", null, P(v.value.public_user_id_snapshot), 1)]),
						C("div", null, [t[3] ||= C("dt", null, "用户账号", -1), C("dd", null, P(v.value.username_snapshot || "—"), 1)]),
						C("div", null, [t[4] ||= C("dt", null, "来源类型", -1), C("dd", null, P(F(s)(v.value.source_type)), 1)]),
						C("div", null, [t[5] ||= C("dt", null, "来源名称", -1), C("dd", null, P(v.value.source_name_snapshot || "—"), 1)]),
						C("div", null, [t[6] ||= C("dt", null, "业务场景", -1), C("dd", null, P(v.value.scene_name_snapshot), 1)]),
						C("div", null, [t[7] ||= C("dt", null, "问题分类", -1), C("dd", null, P(v.value.issue_category_name_snapshot), 1)]),
						C("div", null, [t[8] ||= C("dt", null, "联系方式（脱敏）", -1), C("dd", null, P(v.value.contact_display), 1)]),
						C("div", null, [t[9] ||= C("dt", null, "提交时间", -1), C("dd", null, P(F(l)(v.value.submitted_at)), 1)])
					]),
					C("section", null, [t[10] ||= C("h3", null, "反馈内容", -1), C("div", cn, P(v.value.content), 1)]),
					C("section", null, [
						C("h3", null, [t[11] ||= T(" 附件 ", -1), C("span", null, P(v.value.attachments?.length || 0), 1)]),
						v.value.attachments?.length ? x("", !0) : (j(), S("p", ln, "暂无附件")),
						(j(!0), S(se, null, me(v.value.attachments, (e) => (j(), S("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [C("div", un, [C("span", null, P(e.original_name || "图片附件") + " · " + P(Math.ceil(e.byte_size / 1024)) + " KB", 1), E(F(p), {
							size: "sm",
							loading: D.value === e.id,
							onClick: (t) => ce(e.id)
						}, {
							default: z(() => [...t[12] ||= [T("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), w.value[e.id] ? (j(), S("img", {
							key: 0,
							src: w.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, dn)) : x("", !0)]))), 128))
					]),
					t[13] ||= C("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : x("", !0)
			], 8, on)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-fa4d5b2f"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function pn() {
	let e = V().request, t = "/cms/announcement", n = (n, r = {}) => e.get({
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
	}, { isOpenRetry: !1 }), s = m(e, "/cms/announcement/upload"), c = m(e, "/cms/announcement/categories/upload"), l = [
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
	function u(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function d(e) {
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
		announcementCategoryLabel: u,
		announcementError: d
	};
}
//#endregion
//#region src/cms/views/content/announcement/categories/index.vue?vue&type=script&setup=true&lang.ts
var mn = { class: "announcement-categories" }, hn = ["aria-busy"], gn = { class: "taxonomy-editor__field" }, _n = { class: "taxonomy-editor__row" }, vn = "分类", yn = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = V(), { formatDateTime: r } = V(), { announcementError: i, deleteAnnouncement: s, getAnnouncementMetadata: c, getAnnouncementList: te, getAnnouncementDetail: ne, saveAnnouncement: re } = pn(), m = (e) => t([`cms_announcement_category:${e}`]), g = M(), se = M(), w = Y(c, (e) => {
			g.value = e;
		}), D = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...J(),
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
				formatter: (e) => g.value?.categories.find((t) => t.id === e)?.name || "一级分类"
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
		], { proTableBindings: k, rows: ce, reload: le, currentPage: de } = w.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: O,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => te("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (de.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (me.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: fe, expanded: me, groups: N, allExpanded: he, toggle: I, toggleAll: ge } = q(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = pe(L()), _e = Se(c, (e) => {
			se.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: ve, failure: B } = _e, be = "", H = M(!1), U = M(!1), W = M(!1), we = M(!1), Te = M(""), X = M(!1), De = M(""), Oe = M(!1), ke = M(""), Z = M(!1), Ae = y(() => !m(R.id ? "edit" : "add")), Q = y(() => W.value || we.value), je = "", Me;
		async function Ne(e) {
			_e.reset(), Me?.abort(), Me = new AbortController();
			let t = Me;
			be = "", Object.assign(R, L(), { id: e || "" }), ke.value = "", X.value = !1, De.value = "", Oe.value = !1, H.value = !0, U.value = !0, je = JSON.stringify(R);
			try {
				if (se.value = await c(t.signal, _e.scope(!e)), !e || t.signal.aborted) return;
				let n = await ne("categories", e, t.signal);
				if (se.value = await c(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				Te.value = n.name, be = n.image_media_id || "", Object.assign(R, {
					image_media_id: be,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), je = JSON.stringify(R);
			} catch (e) {
				t.signal.aborted || (Oe.value = !0, ke.value = i(e));
			} finally {
				t.signal.aborted || (U.value = !1);
			}
		}
		function Pe() {
			return Q.value ? !1 : !U.value && !Oe.value && JSON.stringify(R) !== je ? (Z.value = !0, !1) : (Me?.abort(), !0);
		}
		function Fe() {
			Pe() && (H.value = !1);
		}
		function Ie() {
			Me?.abort(), Z.value = !1, H.value = !1;
		}
		async function Le() {
			if (!(Ae.value || Q.value || U.value || Oe.value || ve.value || B.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					ke.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, ke.value = "";
				try {
					await re("categories", {
						target_space_ids: !R.id && _e.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id !== be ? { image_media_id: R.image_media_id || null } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), H.value = !1, v.success("保存成功"), await Promise.all([le(), Be()]);
				} catch (e) {
					ke.value = i(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function Re() {
			!R.id || !m("delete") || Q.value || U.value || Oe.value || (De.value = "", X.value = !0);
		}
		async function ze() {
			if (!(!X.value || !R.id || !m("delete") || Q.value || U.value || Oe.value)) {
				we.value = !0, De.value = "";
				try {
					await s("categories", R.id, R.row_version), X.value = !1, H.value = !1, v.success("分类已删除"), await Promise.all([le(), Be()]);
				} catch (e) {
					De.value = i(e);
				} finally {
					we.value = !1;
				}
			}
		}
		let $ = y(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Be = w.loadMetadata;
		return ue(() => {
			Me?.abort();
		}), (e, t) => (j(), S("div", mn, [
			E(F(n), A(F(k), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${vn}管理`,
				data: F(fe)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [m("add") ? (j(), b(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Ne()
				}, {
					icon: z(() => [E(F(_), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [T("新增" + P(vn))]),
					_: 1
				})) : x("", !0), E(F(p), {
					size: "sm",
					disabled: !F(N).children.size,
					onClick: F(ge)
				}, {
					icon: z(() => [E(F(_), {
						name: F(he) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [T(" " + P(F(he) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [E(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(N).children.has(e.id),
					expanded: F(me).has(e.id),
					onToggle: (t) => F(I)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [E(F(p), {
					size: "sm",
					"icon-only": "",
					title: m("edit") ? `编辑${vn}` : `${vn}详情`,
					"aria-label": m("edit") ? `编辑${vn}` : `${vn}详情`,
					onClick: (t) => Ne(e.id)
				}, {
					default: z(() => [E(F(_), {
						name: m("edit") ? "square-pen" : "panel-right-open",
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
			E(F(f), {
				modelValue: H.value,
				"onUpdate:modelValue": t[7] ||= (e) => H.value = e,
				title: `${R.id ? "编辑" : "新增"}公告${vn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Pe
			}, {
				footer: z(() => [
					R.id && m("delete") ? (j(), b(F(p), {
						key: 0,
						variant: "danger",
						disabled: U.value || Oe.value || Q.value,
						onClick: Re
					}, {
						icon: z(() => [E(F(_), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[12] ||= T("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						disabled: Q.value,
						onClick: Fe
					}, {
						default: z(() => [...t[13] ||= [T("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ae.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || Oe.value || we.value || F(ve) || !!F(B),
						onClick: Le
					}, {
						default: z(() => [T("保存" + P(vn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [C("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (j(), b(F(ae), { key: 0 })) : x("", !0),
					ke.value ? (j(), b(F(oe), {
						key: 1,
						type: "error",
						closable: !1,
						description: ke.value
					}, null, 8, ["description"])) : x("", !0),
					!U.value && !Oe.value ? (j(), b(F(l), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: ye(Le, ["prevent"])
					}, {
						default: z(() => [
							!R.id && F(_e).enabled ? (j(), b(xe, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => R.target_space_ids = e, F(_e).update],
								options: se.value?.cms_create_targets,
								disabled: Q.value || Ae.value,
								error: F(B)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : x("", !0),
							R.id ? (j(), b(F(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [E(F(h), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : x("", !0),
							E(F(a), {
								label: `${vn}名称`,
								required: ""
							}, {
								default: z(() => [E(F(h), {
									modelValue: R.name,
									"onUpdate:modelValue": t[2] ||= (e) => R.name = e,
									maxlength: 120,
									disabled: Ae.value || Q.value,
									"aria-label": `${vn}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							E(F(a), { label: "父分类" }, {
								default: z(() => [C("div", gn, [E(F(d), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => R.parent_id = e,
									options: $.value,
									disabled: Ae.value || Q.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[11] ||= C("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							R.parent_id ? x("", !0) : (j(), b(F(a), {
								key: 2,
								label: "分类图片"
							}, {
								default: z(() => [E(kt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => R.image_media_id = e,
									options: se.value?.category_image_presets || [],
									"group-name": "announcement-category-image",
									disabled: Ae.value || Q.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							C("div", _n, [E(F(a), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [E(F(o), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ae.value || Q.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), E(F(a), { label: "启用状态" }, {
								default: z(() => [E(Ee, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => R.is_enabled = e,
									disabled: Ae.value || Q.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : x("", !0)
				], 8, hn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			E(F(u), {
				modelValue: X.value,
				"onUpdate:modelValue": t[8] ||= (e) => X.value = e,
				title: "删除公告分类",
				target: Te.value || R.id,
				message: "确认删除该公告分类？",
				description: "有关联公告或子分类的分类无法删除。",
				loading: we.value,
				error: De.value,
				onConfirm: ze
			}, null, 8, [
				"modelValue",
				"target",
				"loading",
				"error"
			]),
			E(F(f), {
				modelValue: Z.value,
				"onUpdate:modelValue": t[10] ||= (e) => Z.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: t[9] ||= (e) => Z.value = !1 }, {
					default: z(() => [...t[14] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: Ie
				}, {
					default: z(() => [...t[15] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-739589f4"]]), bn = ["aria-busy"], xn = { class: "article-editor__header" }, Sn = { class: "article-editor__heading" }, Cn = { class: "article-editor__commands" }, wn = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Tn = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, En = {
	key: 0,
	class: "article-editor__loading"
}, Dn = {
	key: 0,
	class: "article-editor__error"
}, On = { class: "article-editor__body" }, kn = { class: "article-editor__settings" }, An = { class: "article-editor__content" }, jn = ["aria-invalid", "disabled"], Mn = ["aria-invalid", "disabled"], Nn = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(e, { emit: n }) {
		let { hasPermission: i } = V(), { announcementError: c, announcementCategoryLabel: ee, deleteAnnouncement: te, getAnnouncementDetail: ne, getAnnouncementMetadata: re, saveAnnouncement: ie, uploadAnnouncementCover: m } = pn(), g = e, w = n, D = M(!0), O = M(!1), k = M(!1), A = M(""), ce = M(!1), le = M(!1), fe = M(!1), me = M(""), N = M(!1), he = M(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = y(() => i(["cms_announcement:publish"])), ve = y(() => !i([`cms_announcement:${g.articleId ? "edit" : "add"}`]) || !R.value && L.value !== "draft"), B = y(() => i(["cms_announcement:delete"]) && (R.value || L.value === "draft"));
		async function H() {
			if (!(!B.value || O.value || D.value || k.value)) {
				O.value = !0, A.value = "";
				try {
					await te("articles", q.id, q.row_version), je = JSON.stringify(q), v.success("公告已删除"), w("saved");
				} catch (e) {
					A.value = c(e), N.value = !1;
				} finally {
					O.value = !1;
				}
			}
		}
		let U = y(() => ve.value || O.value), W = Se(re, (e) => {
			I.value = e, e.categories.some((e) => e.id === q.category_id && e.parent_id && e.effective_enabled) || (q.category_id = "");
		}), { pending: G, failure: K } = W, q = pe({
			target_space_ids: [],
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
		}), { editorRoot: J, seoInput: Y, fieldRules: Ce, fieldErrors: we, pendingCount: Te, saveError: Ee, validateSave: X, setSaveFailure: De, focusFirstError: Oe, focusSeoError: ke } = Pe(q, () => I.value?.categories || [], "announcement", ce), Z = y(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: ee(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Ae = y(() => I.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), Q = y({
			get: () => Ae.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), je = "", Me;
		function Ne(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Fe() {
			W.reset(), Me?.abort(), Me = new AbortController();
			let e = Me;
			D.value = !0, k.value = !1, A.value = "";
			try {
				if (I.value = await re(e.signal, W.scope(!g.articleId)), g.articleId) {
					let t = await ne("articles", g.articleId, e.signal);
					if (I.value = await re(e.signal, { space_id: String(t.space_id) }), he.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					me.value = t.title;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(q, { [e]: t[e] });
					q.category_id = t.category_id || "", q.helpful_enabled = t.helpful_enabled ?? !0;
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) q[e] = t[e] || "";
					q.scheduled_local = t.publish_status === "scheduled" ? Ne(t.scheduled_at) : "", L.value = t.publish_status;
				}
				je = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (A.value = c(t), k.value = !0);
			} finally {
				e.signal.aborted || (D.value = !1);
			}
		}
		let Ie = () => !D.value && !k.value && je !== JSON.stringify(q);
		function Le() {
			Ie() ? le.value = !0 : w("close");
		}
		function Re() {
			L.value === "draft" ? $("draft") : fe.value = !0;
		}
		function ze() {
			fe.value = !1, $("draft");
		}
		async function $(e) {
			if (U.value || D.value || k.value || G.value || K.value || (A.value = "", !await X(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			O.value = !0, A.value = "";
			try {
				await ie("articles", {
					...q,
					target_space_ids: !q.id && W.enabled ? q.target_space_ids : void 0,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), je = JSON.stringify(q), v.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), w("saved");
			} catch (e) {
				De(e);
			} finally {
				O.value = !1;
			}
			Te.value && await Oe();
		}
		function Be(e) {
			A.value = c(e);
		}
		let Ve = (e) => {
			Ie() && (e.preventDefault(), e.returnValue = "");
		};
		return be(() => !O.value && (!Ie() || window.confirm("公告有未保存的修改，确定离开？"))), de(() => {
			Fe(), window.addEventListener("beforeunload", Ve);
		}), ue(() => {
			Me?.abort(), window.removeEventListener("beforeunload", Ve);
		}), (n, i) => (j(), S("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": D.value || O.value
		}, [
			C("header", xn, [
				E(F(p), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: O.value,
					onClick: Le
				}, {
					default: z(() => [E(F(_), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				C("div", Sn, [C("h2", null, P(e.articleId ? "编辑公告" : "新增公告"), 1), C("span", null, P(I.value?.source_locale || "zh-CN") + " · " + P(he.value), 1)]),
				C("div", Cn, [
					e.articleId && B.value ? (j(), b(F(p), {
						key: 0,
						size: "sm",
						disabled: D.value || k.value || O.value,
						onClick: i[0] ||= (e) => N.value = !0
					}, {
						default: z(() => [...i[26] ||= [T("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : x("", !0),
					E(F(p), {
						size: "sm",
						disabled: D.value || k.value,
						onClick: i[1] ||= (e) => ce.value = !0
					}, {
						icon: z(() => [E(F(_), {
							name: "search",
							size: 14
						})]),
						default: z(() => [i[27] ||= T("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					ve.value ? x("", !0) : (j(), b(F(p), {
						key: 1,
						size: "sm",
						disabled: D.value || k.value || O.value || F(G) || !!F(K),
						onClick: Re
					}, {
						icon: z(() => [E(F(_), {
							name: "save",
							size: 14
						})]),
						default: z(() => [i[28] ||= T("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(Ee) ? (j(), S("span", wn, P(F(Ee)), 1)) : x("", !0),
					!ve.value && F(Te) ? (j(), S("span", Tn, "还有 " + P(F(Te)) + " 项待完善", 1)) : x("", !0),
					!ve.value && R.value ? (j(), b(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: D.value || k.value || F(G) || !!F(K),
						loading: O.value,
						onClick: i[2] ||= (e) => $(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [E(F(_), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [T(P(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : x("", !0)
				])
			]),
			D.value ? (j(), S("div", En, [E(F(ae))])) : k.value ? (j(), b(F(t), {
				key: 1,
				kind: "failed",
				description: A.value
			}, {
				action: z(() => [E(F(p), {
					size: "sm",
					variant: "primary",
					onClick: Fe
				}, {
					default: z(() => [...i[29] ||= [T("重新加载", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["description"])) : (j(), S(se, { key: 2 }, [A.value ? (j(), S("div", Dn, [E(F(oe), {
				type: "error",
				description: A.value,
				closable: !1
			}, null, 8, ["description"])])) : x("", !0), C("div", On, [C("aside", kn, [E(F(l), {
				model: q,
				rules: F(Ce),
				"label-position": "top",
				onSubmit: i[11] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!g.articleId && F(W).enabled ? (j(), b(xe, {
						key: 0,
						modelValue: q.target_space_ids,
						"onUpdate:modelValue": [i[3] ||= (e) => q.target_space_ids = e, F(W).update],
						options: I.value?.cms_create_targets,
						disabled: U.value,
						error: F(K)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : x("", !0),
					E(F(a), {
						label: "公告分类",
						prop: "category_id",
						error: F(we).category_id,
						required: ""
					}, {
						default: z(() => [E(F(d), {
							modelValue: Q.value,
							"onUpdate:modelValue": i[4] ||= (e) => Q.value = e,
							options: Z.value,
							placeholder: Ae.value ? "原分类：" + Ae.value.name + "（一级）" : "请选择二级分类",
							clearable: "",
							disabled: U.value,
							"aria-label": "公告分类"
						}, null, 8, [
							"modelValue",
							"options",
							"placeholder",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					i[30] ||= C("h3", null, "公告设置", -1),
					E(F(a), {
						label: "内容来源",
						prop: "content_source",
						error: F(we).content_source
					}, {
						default: z(() => [E(F(h), {
							modelValue: q.content_source,
							"onUpdate:modelValue": i[5] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: U.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "作者署名",
						prop: "author_name",
						error: F(we).author_name
					}, {
						default: z(() => [E(F(h), {
							modelValue: q.author_name,
							"onUpdate:modelValue": i[6] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: U.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "前端排序",
						prop: "sort_order",
						error: F(we).sort_order
					}, {
						default: z(() => [E(F(o), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": i[7] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: U.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[31] ||= C("h3", null, "发布设置", -1),
					E(F(a), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: F(we).helpful_enabled
					}, {
						default: z(() => [E(Mt, {
							modelValue: q.helpful_enabled,
							"onUpdate:modelValue": i[8] ||= (e) => q.helpful_enabled = e,
							disabled: U.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(we).is_enabled
					}, {
						default: z(() => [E(Mt, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": i[9] ||= (e) => q.is_enabled = e,
							disabled: U.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(we).scheduled_local
					}, {
						default: z(() => [E(F(h), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": i[10] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: U.value || !R.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					i[32] ||= C("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), C("main", An, [E(F(l), {
				model: q,
				rules: F(Ce),
				"label-position": "top",
				onSubmit: i[15] ||= ye(() => {}, ["prevent"])
			}, {
				default: z(() => [
					E(F(a), {
						label: "标题",
						prop: "title",
						error: F(we).title,
						required: ""
					}, {
						default: z(() => [E(F(h), {
							modelValue: q.title,
							"onUpdate:modelValue": i[12] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: U.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "摘要",
						prop: "summary",
						error: F(we).summary
					}, {
						default: z(() => [_e(C("textarea", {
							"onUpdate:modelValue": i[13] ||= (e) => q.summary = e,
							"aria-invalid": !!F(we).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: U.value,
							"aria-label": "公告摘要"
						}, null, 8, jn), [[ge, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					E(F(a), {
						label: "正文",
						prop: "body_html",
						error: F(we).body_html
					}, {
						default: z(() => [E(F(r), {
							modelValue: q.body_html,
							"onUpdate:modelValue": i[14] ||= (e) => q.body_html = e,
							readonly: ve.value,
							disabled: O.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": z(({ url: e, setUrl: t, setBusy: n }) => [E(s, {
								label: "正文图片",
								"model-value": e,
								upload: F(m),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: Be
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
			E(F(f), {
				modelValue: ce.value,
				"onUpdate:modelValue": i[19] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [E(F(p), {
					variant: "primary",
					onClick: i[18] ||= (e) => ce.value = !1
				}, {
					default: z(() => [...i[33] ||= [T("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [E(F(l), {
					model: q,
					rules: F(Ce),
					"label-position": "top",
					onSubmit: i[17] ||= ye(() => {}, ["prevent"])
				}, {
					default: z(() => [E(F(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(we).seo_description
					}, {
						default: z(() => [_e(C("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": i[16] ||= (e) => q.seo_description = e,
							"aria-invalid": !!F(we).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: U.value,
							"aria-label": "SEO 描述"
						}, null, 8, Mn), [[ge, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": i[20] ||= (e) => N.value = e,
				title: "删除公告",
				target: me.value || q.id,
				message: "确认删除该公告？",
				description: "删除后，该公告将不再展示，请谨慎操作。",
				loading: O.value,
				onConfirm: H
			}, null, 8, [
				"modelValue",
				"target",
				"loading"
			]),
			E(F(f), {
				modelValue: le.value,
				"onUpdate:modelValue": i[23] ||= (e) => le.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[21] ||= (e) => le.value = !1 }, {
					default: z(() => [...i[34] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: i[22] ||= (e) => w("close")
				}, {
					default: z(() => [...i[35] ||= [T("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			E(F(f), {
				modelValue: fe.value,
				"onUpdate:modelValue": i[25] ||= (e) => fe.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [E(F(p), { onClick: i[24] ||= (e) => fe.value = !1 }, {
					default: z(() => [...i[36] ||= [T("取消", -1)]]),
					_: 1
				}), E(F(p), {
					variant: "primary",
					onClick: ze
				}, {
					default: z(() => [...i[37] ||= [T("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, bn));
	}
}), [["__scopeId", "data-v-f247454f"]]), Pn = { class: "announcement-articles" }, Fn = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = V(), { formatDateTime: r } = V(), { announcementPublishStates: i, announcementCategoryLabel: a, getAnnouncementList: o, getAnnouncementMetadata: s } = pn(), c = M(!1), l = M(), u = (e) => t([`cms_announcement:${e}`]), d = M(), f = Y(s, (e) => {
			d.value = e;
		}), te = [
			...J(),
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
				formatter: (e, t) => t.category_path === void 0 ? a(d.value, e) : t.category_path ?? "—"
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
		], ne = y(() => [
			...f.fields,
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
				}, ...(d.value?.categories || []).map((e) => ({
					label: a(d.value, e.id),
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
		]), { proTableBindings: re, reload: m } = f.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ne,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), a = e.publish_range;
				Array.isArray(a) && a.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${a[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${a[1]}T23:59:59.999`)).toISOString());
				let s = await o("articles", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), h = f.loadMetadata;
		function g(e) {
			l.value = e, c.value = !0;
		}
		function v() {
			c.value = !1, m(), h();
		}
		return (e, t) => (j(), S("div", Pn, [c.value ? (j(), b(Nn, {
			key: 0,
			"article-id": l.value,
			onClose: t[0] ||= (e) => c.value = !1,
			onSaved: v
		}, null, 8, ["article-id"])) : x("", !0), _e(E(F(n), A(F(re), {
			"auto-refreshable": !1,
			columns: te,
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
			"cell-cms_source_type": z(({ row: e }) => [E(Ce, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [u("add") ? (j(), b(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => g()
			}, {
				icon: z(() => [E(F(_), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [t[2] ||= T("新增公告", -1)]),
				_: 1
			})) : x("", !0)]),
			"cell-publish_status": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [T(P(F(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [E(F(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [T(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [T(P(F(r)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [E(F(p), {
				size: "sm",
				"icon-only": "",
				title: u("edit") ? "编辑公告" : "公告详情",
				"aria-label": u("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => g(e.id)
			}, {
				default: z(() => [E(F(_), {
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
		}, 16), [[L, !c.value]])]));
	}
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function In() {
	let e = V().request, t = "/cms/translations";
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
function Ln() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
var Rn = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, zn = (e, t) => `${e}:${t}`;
function Bn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[zn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function Vn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [zn(e.key, t.locale), t.text])));
}
function Hn(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var Un = (e) => !!e && ["queued", "running"].includes(e.status), Wn = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, Gn = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function Kn(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var qn = ["aria-busy"], Jn = { class: "translation-toolbar surface" }, Yn = { class: "translation-title" }, Xn = { class: "translation-title__icon" }, Zn = { class: "translation-progress" }, Qn = { class: "translation-toolbar__actions" }, $n = { class: "source-language" }, er = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, tr = { key: 0 }, nr = { key: 1 }, rr = ["title"], ir = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, ar = [
	"disabled",
	"title",
	"onClick"
], or = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, sr = { class: "module-count" }, cr = {
	key: 4,
	class: "translation-workspace surface"
}, lr = {
	key: 5,
	class: "translation-workspace surface"
}, ur = { class: "content-browser" }, dr = { class: "content-browser__header" }, fr = ["aria-busy", "inert"], pr = [
	"aria-current",
	"disabled",
	"onClick"
], mr = { class: "content-item__text" }, hr = ["title"], gr = { class: "content-browser__footer" }, _r = ["aria-busy"], vr = { class: "translation-editor__header" }, yr = { class: "translation-editor__title" }, br = { key: 0 }, xr = ["title"], Sr = { class: "source-field" }, Cr = { class: "section-heading" }, wr = [
	"value",
	"rows",
	"aria-label"
], Tr = { class: "section-heading target-heading" }, Er = {
	key: 0,
	class: "empty-source"
}, Dr = {
	key: 1,
	class: "empty-source"
}, Or = ["data-locale"], kr = { class: "target-field__heading" }, Ar = ["for"], jr = {
	key: 0,
	class: "status-stale"
}, Mr = {
	key: 1,
	class: "status-ready"
}, Nr = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"maxlength",
	"disabled",
	"dir",
	"placeholder"
], Pr = { class: "target-field__count" }, Fr = {
	key: 2,
	class: "editor-state"
}, Ir = { class: "job-confirm" }, Lr = /*#__PURE__*/ g(/* @__PURE__ */ D({
	__name: "index",
	setup(n) {
		let { cancelTranslationJob: r, createTranslationJob: o, getTranslationDetail: s, getTranslationJob: l, getTranslationList: u, getTranslationMetadata: te, getTranslationSettings: ie, saveTranslations: m, saveTranslationSettings: g, testTranslationConnection: D } = In(), { hasPermission: O } = V(), k = M(), A = M(""), fe = M("news:content"), pe = M([]), N = M(), he = M(""), I = M("title"), L = M(""), R = M(""), ye = M(1), B = M(0), H = M({}), xe = M(!1), Se = M(!1), U = M(!1), W = M(!1), G = M(""), K = M(""), q = M(), J = M(null), Y = M(!1), Ce = M(!1), we = {
			load: () => ie(A.value, Ne.signal),
			save: (e, t) => {
				if (Be.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return g(e, t);
			},
			testConnection: (e, t) => D(e.space_id, e.space_revision, t)
		}, Te = M(!1), Ee = M("field"), X = M([]), De = M(""), Oe = M(!1), ke = M(!1), Z, Ae, Q, je, Me, Ne = new AbortController(), Pe, Fe = "", Ie = y(() => O(["cms_translation:edit"])), Le = y(() => O(["cms_translation:config"])), Re = y(() => O(["cms_translation:translate"])), ze = y(() => (xe.value || Se.value) && !U.value), $ = y(() => W.value || Ce.value || Oe.value), Be = y(() => Bn(N.value, H.value).length > 0), Ve = y(() => Rn(k.value?.done || 0, k.value?.total || 0)), He = y(() => ({
			space_id: A.value,
			module: fe.value.split(":")[0],
			kind: fe.value.endsWith(":category") ? "category" : "content"
		})), Ue = y(() => k.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), We = y(() => k.value?.locales.filter((e) => e.code !== k.value?.source_locale) || []), Ge = y(() => We.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ke = y(() => k.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), qe = y(() => Ge.value.filter((e) => et(String(e.value)))), Je = y(() => k.value?.locales.find((e) => e.code === k.value?.source_locale)?.label || k.value?.source_locale || "简体中文"), Ye = y(() => N.value?.fields.find((e) => e.key === I.value)), Xe = y(() => {
			let e = k.value?.modules.find((e) => e.key === fe.value);
			return e?.kind === "category" ? `${k.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Ze = y(() => {
			let e = [];
			for (let t of k.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Qe = y(() => !!A.value && k.value?.space_enabled && !!k.value.target_locales.length && !Un(J.value) && !$.value && !Be.value && !xe.value && !Se.value), $e = y(() => J.value ? Rn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (J.value?.counts[t] || 0), 0) + (Un(J.value) ? 0 : J.value.counts.failed || 0), J.value.total) : 0), et = (e) => k.value?.target_locales.includes(e) ?? !1, tt = (e) => k.value?.locales.find((t) => t.code === e), nt = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function rt(e) {
			$.value || (Be.value ? (Z = e, ke.value = !0) : e());
		}
		function it() {
			let e = Z;
			Z = void 0, ke.value = !1, H.value = N.value ? Vn(N.value) : {}, e?.();
		}
		function at() {
			ke.value = !1, Z = void 0, Me?.(!1), Me = void 0;
		}
		function ot(e) {
			e !== A.value && rt(() => {
				A.value = e, L.value = "", R.value = "", ye.value = 1, J.value = null, dt();
			});
		}
		function st(e) {
			e.available && fe.value !== e.key && rt(() => {
				fe.value = e.key, L.value = "", R.value = "", ye.value = 1, pt();
			});
		}
		function ct(e) {
			rt(() => {
				ye.value = e, pt();
			});
		}
		function lt() {
			rt(() => {
				R.value = L.value.trim(), ye.value = 1, pt();
			});
		}
		function ut(e) {
			e !== he.value && rt(() => {
				mt(e);
			});
		}
		async function dt() {
			je?.abort();
			let e = je = new AbortController();
			xe.value = !0, G.value = "";
			try {
				let t = await te(A.value || void 0, e.signal);
				if (e.signal.aborted) return;
				k.value = t, A.value = t.space_id || "", await pt(), xt();
			} catch (t) {
				e.signal.aborted || (G.value = Kn(t));
			} finally {
				e.signal.aborted || (xe.value = !1);
			}
		}
		async function ft() {
			let e = A.value;
			if (e) try {
				let t = await te(e, Ne.signal);
				e === A.value && (k.value = t);
			} catch {}
		}
		async function pt() {
			Ae?.abort(), Q?.abort();
			let e = Ae = new AbortController();
			if (Se.value = !0, U.value = !1, N.value = void 0, he.value = "", H.value = {}, G.value = "", !A.value) {
				pe.value = [], B.value = 0, Se.value = !1;
				return;
			}
			let t = { ...He.value };
			try {
				let n = await u(t, R.value, ye.value, e.signal);
				if (e.signal.aborted) return;
				pe.value = n.lists, B.value = n.count, pe.value[0] && await mt(pe.value[0].id);
			} catch (t) {
				e.signal.aborted || (pe.value = [], B.value = 0, G.value = Kn(t));
			} finally {
				e.signal.aborted || (Se.value = !1);
			}
		}
		async function mt(e) {
			Q?.abort();
			let t = Q = new AbortController();
			U.value = !0, he.value = e, N.value = void 0, H.value = {}, G.value = "";
			try {
				let n = await s({ ...He.value }, e, t.signal);
				if (t.signal.aborted) return;
				N.value = n, H.value = Vn(n), n.fields.some((e) => e.key === I.value) || (I.value = n.fields[0]?.key || ""), q.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (G.value = Kn(e));
			} finally {
				t.signal.aborted || (U.value = !1);
			}
		}
		async function ht() {
			if (!N.value || !Ie.value || $.value) return;
			let e = Bn(N.value, H.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					G.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				W.value = !0, G.value = "";
				try {
					let t = await m({ ...He.value }, N.value.id, e);
					N.value = t, H.value = Vn(t);
					let n = pe.value.findIndex((e) => e.id === t.id);
					n >= 0 && (pe.value[n] = t), v.success("翻译已保存"), ft();
				} catch (e) {
					G.value = Kn(e);
				} finally {
					W.value = !1;
				}
			}
		}
		async function gt(e) {
			K.value = e, await ce();
			let t = q.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function _t() {
			Le.value && A.value && !Be.value ? Y.value = !0 : Be.value && v.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function vt(e) {
			Ee.value = e, X.value = [...k.value?.target_locales || []], De.value = "", Fe = Ln(), Te.value = !0;
		}
		async function yt() {
			if (!(!X.value.length || Oe.value)) {
				Oe.value = !0, De.value = "";
				try {
					let e = await o({ ...He.value }, {
						request_key: Fe,
						target_locales: X.value,
						...Ee.value === "field" ? {
							id: he.value,
							field_name: I.value
						} : { keyword: R.value }
					});
					J.value = e.job, Te.value = !1, v.success("翻译任务已提交"), bt();
				} catch (e) {
					De.value = Kn(e);
				} finally {
					Oe.value = !1;
				}
			}
		}
		function bt() {
			clearTimeout(Pe), Un(J.value) && (Pe = setTimeout(() => {
				xt();
			}, 3e3));
		}
		async function xt() {
			let e = A.value;
			if (!e || Ne.signal.aborted) return;
			let t = Un(J.value);
			try {
				let n = await l(e, Ne.signal);
				if (e !== A.value) return;
				J.value = n.job, t && !Un(J.value) && (await ft(), !Be.value && !$.value && he.value && await mt(he.value));
			} catch {}
			bt();
		}
		async function St() {
			if (J.value) try {
				let e = await r(A.value, J.value.id);
				J.value = e.job, clearTimeout(Pe), ft();
			} catch (e) {
				G.value = Kn(e);
			}
		}
		function Ct(e) {
			(Be.value || $.value) && (e.preventDefault(), e.returnValue = "");
		}
		return be(() => !Be.value && !$.value || !$.value && new Promise((e) => {
			Me?.(!1), Me = e, Z = () => {
				Me = void 0, e(!0);
			}, ke.value = !0;
		})), de(() => {
			window.addEventListener("beforeunload", Ct), dt();
		}), ue(() => {
			Me?.(!1), Ne.abort(), Ae?.abort(), Q?.abort(), je?.abort(), clearTimeout(Pe), window.removeEventListener("beforeunload", Ct);
		}), (n, r) => (j(), S("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": xe.value
		}, [
			C("header", Jn, [C("div", Yn, [C("span", Xn, [E(F(_), {
				name: "globe",
				size: 21
			})]), C("div", null, [r[16] ||= C("h1", null, "语言翻译管理", -1), C("div", Zn, [
				C("strong", null, P(Ve.value) + "%", 1),
				E(F(c), {
					percentage: Ve.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				C("span", null, P(k.value?.done.toLocaleString() || 0) + " / " + P(k.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), C("div", Qn, [
				E(F(d), {
					"model-value": A.value,
					options: Ue.value,
					size: "sm",
					disabled: xe.value || $.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": r[0] ||= (e) => ot(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				C("span", $n, [r[17] ||= T("内容源语言 ", -1), C("b", null, P(Je.value), 1)]),
				Le.value ? (j(), b(F(e), {
					key: 0,
					disabled: !A.value || $.value,
					onClick: _t
				}, null, 8, ["disabled"])) : x("", !0),
				Re.value ? (j(), b(F(p), {
					key: 1,
					size: "sm",
					disabled: !Qe.value,
					onClick: r[1] ||= (e) => vt("batch")
				}, {
					icon: z(() => [E(F(_), {
						name: "rocket",
						size: 14
					})]),
					default: z(() => [r[18] ||= T("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : x("", !0),
				Re.value ? (j(), b(F(p), {
					key: 2,
					size: "sm",
					disabled: !Qe.value || !N.value || !Ye.value?.translatable,
					onClick: r[2] ||= (e) => vt("field")
				}, {
					icon: z(() => [E(F(_), {
						name: "globe",
						size: 14
					})]),
					default: z(() => [r[19] ||= T("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : x("", !0),
				Ie.value ? (j(), b(F(p), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: W.value,
					disabled: !Be.value || $.value || !k.value?.space_enabled,
					onClick: ht
				}, {
					icon: z(() => [E(F(_), {
						name: "save",
						size: 14
					})]),
					default: z(() => [r[20] ||= T("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : x("", !0)
			])]),
			G.value ? (j(), b(F(oe), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: r[3] ||= (e) => G.value = ""
			}, {
				default: z(() => [T(P(G.value), 1)]),
				_: 1
			})) : x("", !0),
			k.value && !k.value.space_enabled && A.value ? (j(), b(F(oe), {
				key: 1,
				type: "warning"
			}, {
				default: z(() => [...r[21] ||= [T("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : x("", !0),
			k.value && !k.value.target_locales.length && A.value ? (j(), b(F(oe), {
				key: 2,
				type: "info"
			}, {
				default: z(() => [...r[22] ||= [T("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : x("", !0),
			J.value ? (j(), S("div", er, [
				E(F(_), {
					name: F(Un)(J.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				C("strong", null, P(F(Wn)[J.value.status] || J.value.status), 1),
				C("span", null, "任务 #" + P(J.value.id), 1),
				E(F(c), {
					percentage: $e.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				C("span", null, [
					T(P(J.value.counts.succeeded || 0) + " / " + P(J.value.total) + " 已完成", 1),
					J.value.counts.failed ? (j(), S("span", tr, " · " + P(J.value.counts.failed) + " 失败", 1)) : x("", !0),
					J.value.counts.skipped ? (j(), S("span", nr, " · " + P(J.value.counts.skipped) + " 冲突跳过", 1)) : x("", !0)
				]),
				F(Un)(J.value) && Re.value ? (j(), b(F(p), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: $.value,
					onClick: St
				}, {
					default: z(() => [...r[23] ||= [T("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (j(), b(F(p), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: r[4] ||= (e) => J.value = null
				}, {
					default: z(() => [...r[24] ||= [T("收起", -1)]]),
					_: 1
				})),
				J.value.errors.length ? (j(), S("span", {
					key: 2,
					class: "translation-job__error",
					title: J.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, P(J.value.errors[0].error_code) + "（可重新提交补翻）", 9, rr)) : x("", !0)
			])) : x("", !0),
			C("div", ir, [(j(!0), S(se, null, me(We.value, (e) => (j(), S("button", {
				key: e.code,
				type: "button",
				class: le(["language-card", {
					"is-active": K.value === e.code,
					"is-disabled": !et(e.code)
				}]),
				disabled: !et(e.code),
				title: et(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => gt(e.code)
			}, [
				C("span", null, P(e.flag), 1),
				C("span", null, P(e.label), 1),
				C("strong", null, P(et(e.code) ? F(Rn)(e.done, e.total) + "%" : "未启用"), 1),
				E(F(c), {
					percentage: F(Rn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, ar))), 128))]),
			C("nav", or, [(j(!0), S(se, null, me(Ze.value, (e) => (j(), S("div", {
				key: e[0].module,
				class: "module-group"
			}, [(j(!0), S(se, null, me(e, (e) => (j(), b(F(p), {
				key: e.key,
				variant: fe.value === e.key ? "primary" : "text",
				plain: fe.value === e.key,
				size: "sm",
				disabled: !e.available || $.value,
				title: e.reason,
				"aria-pressed": fe.value === e.key,
				onClick: (t) => st(e)
			}, {
				default: z(() => [
					e.kind === "category" ? x("", !0) : (j(), b(F(_), {
						key: 0,
						name: nt(e.module),
						size: 14
					}, null, 8, ["name"])),
					T(P(e.label), 1),
					C("span", sr, P(e.count), 1)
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
			xe.value && !k.value ? (j(), S("main", cr, [E(F(ae))])) : (j(), S("main", lr, [C("aside", ur, [
				C("div", dr, [C("div", null, [C("strong", null, P(Xe.value), 1), C("span", null, P(B.value) + " 条" + P(He.value.kind === "category" ? "分类" : "内容"), 1)]), E(F(h), {
					modelValue: L.value,
					"onUpdate:modelValue": r[5] ||= (e) => L.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: ve(lt, ["enter"])
				}, {
					prefix: z(() => [E(F(_), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				C("div", {
					class: "content-browser__list",
					"aria-busy": ze.value,
					inert: U.value && Se.value || void 0
				}, [ze.value ? (j(), b(F(ae), { key: 0 })) : (j(), S(se, { key: 1 }, [(j(!0), S(se, null, me(pe.value, (e) => (j(), S("button", {
					key: e.id,
					type: "button",
					class: le(["content-item", { "is-selected": he.value === e.id }]),
					"aria-current": he.value === e.id ? "true" : void 0,
					disabled: $.value,
					onClick: (t) => ut(e.id)
				}, [C("span", mr, [C("strong", { title: e.title }, P(e.title), 9, hr), C("small", null, P(F(Gn)[e.publish_status || ""] || "分类") + " · " + P(e.done) + "/" + P(e.total), 1)]), E(F(c), {
					type: "circle",
					percentage: F(Rn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, pr))), 128)), !pe.value.length && !G.value ? (j(), b(F(t), {
					key: 0,
					kind: R.value ? "filtered" : "empty",
					title: R.value ? "没有匹配的内容" : "暂无可翻译内容"
				}, w({ _: 2 }, [R.value ? {
					name: "action",
					fn: z(() => [E(F(p), {
						size: "sm",
						disabled: $.value,
						onClick: r[6] ||= (e) => {
							L.value = "", lt();
						}
					}, {
						default: z(() => [...r[25] ||= [T("清除筛选", -1)]]),
						_: 1
					}, 8, ["disabled"])]),
					key: "0"
				} : void 0]), 1032, ["kind", "title"])) : x("", !0)], 64))], 8, fr),
				C("footer", gr, [
					E(F(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: ye.value <= 1 || Se.value || $.value,
						onClick: r[7] ||= (e) => ct(ye.value - 1)
					}, {
						default: z(() => [E(F(_), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					C("span", null, P(ye.value) + " / " + P(Math.max(1, Math.ceil(B.value / 30))), 1),
					E(F(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: ye.value * 30 >= B.value || Se.value || $.value,
						onClick: r[8] ||= (e) => ct(ye.value + 1)
					}, {
						default: z(() => [E(F(_), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), C("section", {
				class: "translation-editor",
				"aria-busy": U.value
			}, [U.value ? (j(), b(F(ae), { key: 0 })) : N.value ? (j(), S(se, { key: 1 }, [C("header", vr, [C("div", yr, [C("span", null, [T(P(Xe.value) + " ", 1), Be.value ? (j(), S("em", br, "有未保存修改")) : x("", !0)]), C("h2", { title: N.value.title }, P(N.value.title), 9, xr)]), E(F(re), {
				modelValue: I.value,
				"onUpdate:modelValue": r[9] ||= (e) => I.value = e
			}, {
				default: z(() => [(j(!0), S(se, null, me(N.value.fields, (e) => (j(), b(F(i), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? F(Hn)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ye.value ? (j(), S("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: q
			}, [
				C("section", Sr, [C("div", Cr, [C("strong", null, [T(P(Je.value) + " ", 1), E(F(ee), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: z(() => [...r[26] ||= [T("内容源语言", -1)]]),
					_: 1
				})]), r[27] ||= C("span", null, "只读原文", -1)]), C("textarea", {
					value: Ye.value.source,
					readonly: "",
					rows: Ye.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ye.value.label}`
				}, null, 8, wr)]),
				C("div", Tr, [r[28] ||= C("strong", null, "目标语言", -1), C("span", null, P(N.value.fields.find((e) => e.key === I.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ye.value.translatable ? Ye.value.translations.length ? (j(), S("div", {
					key: 2,
					class: le(["target-grid", { "is-body": I.value === "body_html" }])
				}, [(j(!0), S(se, null, me(Ye.value.translations, (e) => (j(), S("div", {
					key: e.locale,
					class: le(["target-field", { "is-focused": K.value === e.locale }]),
					"data-locale": e.locale
				}, [
					C("div", kr, [C("label", { for: `translation-${I.value}-${e.locale}` }, [T(P(tt(e.locale)?.native || e.locale) + " ", 1), C("small", null, P(e.locale), 1)], 8, Ar), e.status === "stale" ? (j(), S("span", jr, "原文已更新")) : e.status === "ready" ? (j(), S("span", Mr, P(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : x("", !0)]),
					_e(C("textarea", {
						id: `translation-${I.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => H.value[F(zn)(I.value, e.locale)] = t,
						class: "translation-textarea",
						rows: I.value === "body_html" ? 10 : 2,
						maxlength: Ye.value.max_length,
						disabled: !Ie.value || !k.value?.space_enabled || $.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${tt(e.locale)?.native || e.locale}翻译${I.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Nr), [[ge, H.value[F(zn)(I.value, e.locale)]]]),
					C("div", Pr, P((H.value[F(zn)(I.value, e.locale)] || "").length.toLocaleString()) + " / " + P(Ye.value.max_length.toLocaleString()), 1)
				], 10, Or))), 128))], 2)) : (j(), S("div", Dr, " 请先在“翻译配置”中启用目标语言。 ")) : (j(), S("div", Er, [E(F(_), {
					name: "info",
					size: 18
				}), r[29] ||= T("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : x("", !0)], 64)) : ze.value ? x("", !0) : (j(), S("div", Fr, [G.value ? (j(), b(F(t), {
				key: 0,
				kind: "failed",
				title: "内容加载失败",
				description: G.value
			}, {
				action: z(() => [E(F(p), {
					size: "sm",
					variant: "primary",
					onClick: dt
				}, {
					default: z(() => [...r[30] ||= [T("重新加载", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["description"])) : (j(), b(F(t), {
				key: 1,
				kind: "empty",
				title: "选择左侧内容开始翻译"
			}))]))], 8, _r)])),
			E(F(ne), {
				modelValue: Y.value,
				"onUpdate:modelValue": r[10] ||= (e) => Y.value = e,
				actions: we,
				locales: Ke.value,
				onBusy: r[11] ||= (e) => Ce.value = e,
				onSaved: dt
			}, null, 8, ["modelValue", "locales"]),
			E(F(f), {
				modelValue: Te.value,
				"onUpdate:modelValue": r[14] ||= (e) => Te.value = e,
				title: Ee.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !Oe.value
			}, {
				footer: z(() => [E(F(p), {
					size: "sm",
					disabled: Oe.value,
					onClick: r[13] ||= (e) => Te.value = !1
				}, {
					default: z(() => [...r[32] ||= [T("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), E(F(p), {
					variant: "primary",
					size: "sm",
					loading: Oe.value,
					disabled: !X.value.length,
					onClick: yt
				}, {
					default: z(() => [...r[33] ||= [T("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: z(() => [C("div", Ir, [
					C("p", null, P(Ee.value === "field" ? `当前内容的「${Ye.value?.label}」` : `当前空间「${Xe.value}」${R.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					E(F(a), { label: "目标语言" }, {
						default: z(() => [E(F(d), {
							modelValue: X.value,
							"onUpdate:modelValue": r[12] ||= (e) => X.value = e,
							options: qe.value,
							multiple: "",
							filterable: "",
							"max-tag-count": 5,
							disabled: Oe.value
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}),
					E(F(oe), { type: "warning" }, {
						default: z(() => [...r[31] ||= [T("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					De.value ? (j(), b(F(oe), {
						key: 0,
						type: "error"
					}, {
						default: z(() => [T(P(De.value), 1)]),
						_: 1
					})) : x("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			E(F(f), {
				modelValue: ke.value,
				"onUpdate:modelValue": r[15] ||= (e) => ke.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: at
			}, {
				footer: z(() => [E(F(p), {
					size: "sm",
					onClick: at
				}, {
					default: z(() => [...r[34] ||= [T("继续编辑", -1)]]),
					_: 1
				}), E(F(p), {
					size: "sm",
					variant: "warning",
					onClick: it
				}, {
					default: z(() => [...r[35] ||= [T("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, qn));
	}
}), [["__scopeId", "data-v-8b3916e2"]]), Rr = {
	key: 0,
	class: "mm-cms-site"
}, zr = ["disabled"], Br = ["value"], Vr = {
	key: 2,
	class: "mm-cms-page__loading",
	"aria-busy": "true"
}, Hr = /*#__PURE__*/ g(/* @__PURE__ */ D({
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
		let n = e, r = {
			"news/categories": Ae,
			"news/list": Ye,
			"academy/categories": nt,
			"academy/courses": wt,
			"help/categories": Rt,
			"help/articles": nn,
			"feedback/list": fn,
			"announcement/categories": yn,
			"announcement/list": Fn,
			"localization/translations": Lr
		}, i = n.runtime.mode === "white_label" && !!n.runtime.resolveSiteInRequest, a = M(!1), o = M(0), s = M([]), c = M(""), l = M(""), u = M(n.runtime.mode === "white_label" && !i), d = M(!1), f = y(() => s.value.find((e) => e.site_id === c.value)), ee = y(() => r[n.page]), te = y(() => n.runtime.hasPermission([
			"cms_news:add",
			"cms_academy:add",
			"cms_help:add",
			"cms_announcement:add"
		])), ne = new AbortController(), re = !0, ie = !1;
		function m(e) {
			ie = !0;
			try {
				s.value = e.sites, c.value = e.site_id ?? "", a.value = !0;
			} finally {
				ie = !1;
			}
		}
		let h = H(n.runtime, m);
		R(c, () => {
			!i || ie || (h.invalidate(), h = H(n.runtime, m, f.value?.space_id ?? null), o.value++);
		}, { flush: "sync" });
		function g(e, t) {
			if (!re || n.runtime.mode === "white_label" && f.value?.space_id !== t) throw Error("站点已切换，请重新操作");
			if (n.runtime.mode === "platform") return e;
			if (!t) throw Error("请选择已初始化的站点");
			if (e.data instanceof FormData) {
				let n = new FormData();
				return e.data.forEach((e, t) => n.append(t, e)), n.set("space_id", t), {
					...e,
					data: n
				};
			}
			return {
				...e,
				params: {
					...e.params,
					space_id: t
				}
			};
		}
		fe(B, {
			get mode() {
				return n.runtime.mode;
			},
			hasPermission: (e) => n.runtime.hasPermission(e),
			formatDateTime: (e) => n.runtime.formatDateTime(e),
			registerBeforeLeave: (e) => n.runtime.registerBeforeLeave?.(e),
			get request() {
				if (i) return h.request;
				let e = f.value?.space_id;
				return {
					get: (t, r) => n.runtime.request.get(g(t, e), r),
					post: (t, r) => n.runtime.request.post(g(t, e), r)
				};
			}
		});
		async function _() {
			let e = await n.runtime.request.get({
				url: "/cms/sites",
				signal: ne.signal
			});
			ne.signal.aborted || (s.value = e.sites, s.value.some((e) => e.site_id === c.value) || (c.value = s.value[0]?.site_id ?? ""));
		}
		async function v() {
			if (!f.value || d.value) return;
			let e = o.value;
			d.value = !0;
			try {
				let t = await n.runtime.request.post({
					url: "/cms/initialize",
					params: { site_id: f.value.site_id }
				}, { isOpenRetry: !1 });
				if (!re || i && e !== o.value) return;
				if (i) {
					if (!t.cms_context) throw Error("初始化接口未返回站点信息");
					h.invalidate(), h = H(n.runtime, m, t.cms_context.space_id), m(t.cms_context), o.value++;
				} else await _();
			} catch (e) {
				l.value = e instanceof Error ? e.message : "初始化失败";
			} finally {
				d.value = !1;
			}
		}
		return de(async () => {
			if (n.runtime.mode === "white_label" && !i) try {
				await _();
			} catch {
				ne.signal.aborted || (l.value = "加载站点失败，请刷新重试");
			} finally {
				u.value = !1;
			}
		}), ue(() => {
			re = !1, h.invalidate(), ne.abort();
		}), (n, r) => (j(), S("section", { class: le(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!F(i) || a.value) ? (j(), S("header", Rr, [C("label", null, [r[1] ||= T("内容站点 ", -1), _e(C("select", {
			"onUpdate:modelValue": r[0] ||= (e) => c.value = e,
			disabled: u.value
		}, [(j(!0), S(se, null, me(s.value, (e) => (j(), S("option", {
			key: e.site_id,
			value: e.site_id
		}, P(e.label), 9, Br))), 128))], 8, zr), [[I, c.value]])]), r[2] ||= C("span", null, "各站点内容独立管理", -1)])) : x("", !0), l.value ? (j(), b(F(t), {
			key: 1,
			kind: "failed",
			description: l.value
		}, null, 8, ["description"])) : u.value ? (j(), S("div", Vr, [E(F(ae))])) : e.runtime.mode === "white_label" && (!F(i) || a.value) && !f.value?.space_id ? (j(), b(F(t), {
			key: 3,
			kind: f.value ? "setup" : "empty",
			title: f.value ? "该站点尚未初始化内容空间" : "暂无可管理的内容站点"
		}, w({ _: 2 }, [f.value && te.value ? {
			name: "action",
			fn: z(() => [E(F(p), {
				size: "sm",
				variant: "primary",
				disabled: d.value,
				onClick: v
			}, {
				default: z(() => [...r[3] ||= [T("初始化空内容空间", -1)]]),
				_: 1
			}, 8, ["disabled"])]),
			key: "0"
		} : void 0]), 1032, ["kind", "title"])) : (j(), b(N(ee.value), { key: `${e.page}:${e.identityKey}:${F(i) ? o.value : f.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-ea53e6e8"]]);
//#endregion
//#region src/cms/permission-tree.ts
function Ur(e, t, n = "", r = 0) {
	let i = e.children ?? [], a = e.type === "C" && !!(e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:")), o = t(e), s = n ? `${n} / ${o}` : o, c = a || e.type === "M" && r > 0 ? s : n;
	return [...!i.length || a ? [{
		id: e.id,
		name: a || e.type === "A" && e.perms?.startsWith("cms_") ? s : o
	}] : [], ...i.flatMap((e) => Ur(e, t, c, r + 1))];
}
function Wr(e, t) {
	let n = new Set(t.map(String)), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		let t = e.children ?? [], o = (!t.length || e.type === "C" && (e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:"))) && n.has(String(e.id));
		for (let e of t) a(e) && (o = !0);
		return o && !r.has(String(e.id)) && (r.add(String(e.id)), i.push(e.id)), !!o;
	}
	return e.forEach(a), i;
}
//#endregion
export { Hr as MmCmsPage, s as MmMediaUpload, Ur as cmsPermissionItems, Wr as cmsPermissionSubmission, m as createMediaUploader };

//# sourceMappingURL=cms.js.map