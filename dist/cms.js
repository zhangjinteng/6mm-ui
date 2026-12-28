import { d as e, n as t, t as n, u as r } from "./_plugin-vue_export-helper-sov_keps.js";
import { Ai as i, Ca as a, I as o, Ji as s, Li as c, Ln as l, Mi as u, R as d, Rn as f, Ti as ee, Ur as te, Yi as ne, Zi as p, ji as re, ki as ie, qi as ae, ti as oe, ur as m, va as se, xa as h, y as g } from "./src-CJFRTm60.js";
import { Fragment as ce, computed as _, createBlock as v, createCommentVNode as y, createElementBlock as b, createElementVNode as x, createTextVNode as S, createVNode as C, defineComponent as w, inject as T, mergeModels as E, mergeProps as D, nextTick as le, normalizeClass as ue, onBeforeUnmount as de, onMounted as fe, openBlock as O, provide as k, reactive as pe, ref as A, renderList as me, resolveDynamicComponent as he, toDisplayString as j, unref as M, useModel as N, vModelSelect as P, vModelText as ge, vShow as F, watch as I, withCtx as L, withDirectives as R, withKeys as z, withModifiers as _e } from "vue";
//#region src/cms/runtime.ts
var B = Symbol("MmCms");
function V() {
	let e = T(B);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function ve(e) {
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
var ye = /* @__PURE__ */ w({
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
		return (t, r) => (O(), v(M(l), {
			label: "白标站点",
			error: e.error
		}, {
			default: L(() => [C(M(ne), {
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
function be(e, t) {
	let n = V().mode === "platform", r = A(!1), i = A(""), a;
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
	return de(o), {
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
}, G = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(t) {
		return (n, r) => (O(), b("div", { class: ue(["category-name", { child: t.child }]) }, [t.branch ? (O(), b("button", {
			key: 0,
			type: "button",
			"aria-expanded": t.expanded,
			"aria-label": (t.expanded ? "收起" : "展开") + t.name,
			onClick: r[0] ||= _e((e) => n.$emit("toggle"), ["stop"])
		}, [C(M(e), {
			name: t.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, U)) : (O(), b("span", W)), x("span", null, j(t.name), 1)], 2));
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
	let t = A(/* @__PURE__ */ new Set()), n = _(() => {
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
	fe(() => {
		if (n || t) return u();
	}), de(() => {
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
		return I(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), I([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), u(), le(() => {
				!o && !c(a, s(t.value)) && f();
			});
		}), {
			...e,
			query: f,
			reset: ee,
			proTableBindings: _(() => ({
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
var xe = /* @__PURE__ */ w({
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
		}, i = _(() => t.sourceType === "platform" ? t.platformLabel : t.sourceType ? n[t.sourceType] : "-"), o = _(() => t.sourceType ? r[t.sourceType] : "default");
		return (e, t) => (O(), v(M(a), {
			effect: "soft",
			round: "",
			size: "sm",
			type: o.value
		}, {
			default: L(() => [S(j(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function Se() {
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
	}, { isOpenRetry: !1 }), s = g(e, `${t}/upload`), c = [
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
var X = ["aria-checked", "disabled"], Ce = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (O(), b("button", {
			type: "button",
			role: "switch",
			class: ue(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, j(e.modelValue ? "已启用" : "已停用"), 1)], 10, X));
	}
}), [["__scopeId", "data-v-8b527db1"]]), we = { class: "news-categories" }, Te = ["aria-busy"], Ee = { class: "taxonomy-editor__field" }, De = { class: "taxonomy-editor__row" }, Z = "分类", Oe = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(n) {
		let { newsError: i, deleteNews: o, getNewsMetadata: s, getNewsList: u, getNewsDetail: d, saveNews: ee } = Se(), { hasPermission: ie, mode: ae } = V(), { formatDateTime: m } = V(), g = (e) => ie([`cms_news_category:${e}`]), ce = A(), w = A(), T = Y(s, (e) => {
			ce.value = e;
		}), E = [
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
				formatter: (e) => ce.value?.categories.find((t) => t.id === e)?.name || "一级分类"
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
		], le = [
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
		], ue = "", { proTableBindings: fe, rows: k, reload: me, currentPage: he, filters: N, query: P } = T.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: le,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				ue = String(e.is_enabled ?? "");
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => u("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (he.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (F.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		}));
		ae === "white_label" && I(() => N.value.is_enabled, (e) => {
			String(e ?? "") !== ue && P();
		});
		let { visibleRows: ge, expanded: F, groups: R, allExpanded: z, toggle: B, toggleAll: ve } = q(k), H = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), U = pe(H()), W = be(s, (e) => {
			w.value = e, e.categories.some((e) => e.id === U.parent_id && !e.parent_id) || (U.parent_id = "");
		}), { pending: X, failure: Oe } = W, Q = A(!1), $ = A(!1), ke = A(!1), Ae = A(!1), je = A(!1), Me = A(""), Ne = A(!1), Pe = A(""), Fe = A(!1), Ie = _(() => !g(U.id ? "edit" : "add")), Le = _(() => ke.value || Ae.value), Re = "", ze;
		async function Be(e) {
			W.reset(), ze?.abort(), ze = new AbortController();
			let t = ze;
			Object.assign(U, H(), { id: e || "" }), Pe.value = "", je.value = !1, Me.value = "", Ne.value = !1, Q.value = !0, $.value = !0, Re = JSON.stringify(U);
			try {
				if (w.value = await s(t.signal, W.scope(!e)), !e || t.signal.aborted) return;
				let n = await d("categories", e, t.signal);
				if (w.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				Object.assign(U, {
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), Re = JSON.stringify(U);
			} catch (e) {
				t.signal.aborted || (Ne.value = !0, Pe.value = i(e));
			} finally {
				t.signal.aborted || ($.value = !1);
			}
		}
		function Ve() {
			return Le.value ? !1 : !$.value && !Ne.value && JSON.stringify(U) !== Re ? (Fe.value = !0, !1) : (ze?.abort(), !0);
		}
		function He() {
			Le.value || (ze?.abort(), Q.value = !1);
		}
		function Ue() {
			Fe.value = !1, Q.value = !1;
		}
		async function We() {
			if (!(Ie.value || Le.value || $.value || Ne.value || X.value || Oe.value)) {
				if (!U.name.trim() || U.sort_order === null) {
					Pe.value = "请填写分类名称和排序";
					return;
				}
				ke.value = !0, Pe.value = "";
				try {
					await ee("categories", {
						target_space_ids: !U.id && W.enabled ? U.target_space_ids : void 0,
						name: U.name,
						parent_id: U.parent_id || null,
						sort_order: U.sort_order,
						is_enabled: U.is_enabled,
						id: U.id || void 0,
						row_version: U.id ? U.row_version : void 0
					}), Q.value = !1, se.success("保存成功"), await Promise.all([me(), Je()]);
				} catch (e) {
					Pe.value = i(e);
				} finally {
					ke.value = !1;
				}
			}
		}
		function Ge() {
			!U.id || !g("delete") || Le.value || $.value || Ne.value || (Me.value = "", je.value = !0);
		}
		async function Ke() {
			if (!(!je.value || !U.id || !g("delete") || Le.value || $.value || Ne.value)) {
				Ae.value = !0, Me.value = "";
				try {
					await o("categories", U.id, U.row_version), je.value = !1, Q.value = !1, se.success("分类已删除"), await Promise.all([me(), Je()]);
				} catch (e) {
					Me.value = i(e);
				} finally {
					Ae.value = !1;
				}
			}
		}
		let qe = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(w.value?.categories || []).filter((e) => !e.parent_id && e.id !== U.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Je = T.loadMetadata;
		return de(() => {
			ze?.abort();
		}), (n, i) => (O(), b("div", we, [
			C(M(te), D(M(fe), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Z}管理`,
				data: M(ge)
			}), {
				"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": L(() => [g("add") ? (O(), v(M(h), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => Be()
				}, {
					icon: L(() => [C(M(e), {
						name: "plus",
						size: 14
					})]),
					default: L(() => [S("新增" + j(Z))]),
					_: 1
				})) : y("", !0), C(M(h), {
					size: "sm",
					disabled: !M(R).children.size,
					onClick: M(ve)
				}, {
					icon: L(() => [C(M(e), {
						name: M(z) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: L(() => [S(" " + j(M(z) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": L(({ row: e }) => [C(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: M(R).children.has(e.id),
					expanded: M(F).has(e.id),
					onToggle: (t) => M(B)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": L(({ row: t }) => [C(M(h), {
					size: "sm",
					"icon-only": "",
					title: g("edit") ? `编辑${Z}` : `${Z}详情`,
					"aria-label": `编辑${Z}`,
					onClick: (e) => Be(t.id)
				}, {
					default: L(() => [C(M(e), {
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
			C(M(p), {
				modelValue: Q.value,
				"onUpdate:modelValue": i[6] ||= (e) => Q.value = e,
				title: `${U.id ? "编辑" : "新增"}新闻${Z}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ve
			}, {
				footer: L(() => [
					U.id && g("delete") ? (O(), v(M(h), {
						key: 0,
						variant: "danger",
						disabled: $.value || Ne.value || Le.value,
						onClick: Ge
					}, {
						icon: L(() => [C(M(e), {
							name: "trash-2",
							size: 14
						})]),
						default: L(() => [i[12] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						disabled: Le.value,
						onClick: He
					}, {
						default: L(() => [...i[13] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ie.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						variant: "primary",
						loading: ke.value,
						disabled: $.value || Ne.value || Ae.value || M(X) || !!M(Oe),
						onClick: We
					}, {
						default: L(() => [S("保存" + j(Z))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: L(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": $.value
				}, [
					$.value ? (O(), v(M(r), { key: 0 })) : y("", !0),
					Pe.value ? (O(), v(M(c), {
						key: 1,
						type: "error",
						closable: !1,
						description: Pe.value
					}, null, 8, ["description"])) : y("", !0),
					!$.value && !Ne.value ? (O(), v(M(f), {
						key: 2,
						model: U,
						"label-position": "top",
						onSubmit: _e(We, ["prevent"])
					}, {
						default: L(() => [
							!U.id && M(W).enabled ? (O(), v(ye, {
								key: 0,
								modelValue: U.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => U.target_space_ids = e, M(W).update],
								options: w.value?.cms_create_targets,
								disabled: Le.value || Ie.value,
								error: M(Oe)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : y("", !0),
							U.id ? (O(), v(M(l), {
								key: 1,
								label: "分类ID"
							}, {
								default: L(() => [C(M(t), {
									"model-value": U.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(M(l), {
								label: `${Z}名称`,
								required: ""
							}, {
								default: L(() => [C(M(t), {
									modelValue: U.name,
									"onUpdate:modelValue": i[2] ||= (e) => U.name = e,
									maxlength: 120,
									disabled: Ie.value || Le.value,
									"aria-label": `${Z}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(M(l), { label: "父分类" }, {
								default: L(() => [x("div", Ee, [C(M(ne), {
									modelValue: U.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => U.parent_id = e,
									options: qe.value,
									disabled: Ie.value || Le.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[11] ||= x("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							x("div", De, [C(M(l), {
								label: "前端排序",
								required: ""
							}, {
								default: L(() => [C(M(re), {
									modelValue: U.sort_order,
									"onUpdate:modelValue": i[4] ||= (e) => U.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ie.value || Le.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(M(l), { label: "启用状态" }, {
								default: L(() => [C(Ce, {
									modelValue: U.is_enabled,
									"onUpdate:modelValue": i[5] ||= (e) => U.is_enabled = e,
									disabled: Ie.value || Le.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, Te)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(M(p), {
				modelValue: je.value,
				"onUpdate:modelValue": i[8] ||= (e) => je.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Ae.value
			}, {
				footer: L(() => [C(M(h), {
					disabled: Ae.value,
					onClick: i[7] ||= (e) => je.value = !1
				}, {
					default: L(() => [...i[14] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "danger",
					loading: Ae.value,
					onClick: Ke
				}, {
					default: L(() => [...i[15] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [x("p", null, "确认删除分类“" + j(U.name) + "”？有关联新闻或子分类的分类无法删除。", 1), Me.value ? (O(), v(M(c), {
					key: 0,
					type: "error",
					closable: !1,
					description: Me.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(M(p), {
				modelValue: Fe.value,
				"onUpdate:modelValue": i[10] ||= (e) => Fe.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: i[9] ||= (e) => Fe.value = !1 }, {
					default: L(() => [...i[16] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: Ue
				}, {
					default: L(() => [...i[17] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-84c48625"]]), Q = {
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
function ke(e, t, n, r, i = Date.now()) {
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
function Ae(e, t) {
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
function je(e, t, n, r) {
	let i = A(), a = A(), o = A(null), s = A(Date.now()), c = pe({}), l = A(""), u = Object.fromEntries($.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), d = _(() => o.value ? ke(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), f = _(() => ({
		...c,
		...d.value
	})), ee = _(() => Object.keys(f.value).length);
	for (let t of $) I(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function te() {
		f.value.seo_description && a.value?.focus();
	}
	async function ne() {
		await le();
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
	async function p(e) {
		o.value = e === "draft" ? "draft" : "publish", s.value = Date.now(), l.value = "";
		for (let e of $) delete c[e];
		return ee.value ? (await ne(), !1) : !0;
	}
	function re(e) {
		let t = Ae(e, n);
		Object.assign(c, t.fields), l.value = t.general;
	}
	return {
		editorRoot: i,
		seoInput: a,
		fieldRules: u,
		fieldErrors: f,
		pendingCount: ee,
		saveError: l,
		validateSave: p,
		setSaveFailure: re,
		focusFirstError: ne,
		focusSeoError: te
	};
}
//#endregion
//#region src/cms/views/content/news/list/ArticleEditor.vue?vue&type=script&setup=true&lang.ts
var Me = ["aria-busy"], Ne = { class: "article-editor__header" }, Pe = { class: "article-editor__heading" }, Fe = { class: "article-editor__commands" }, Ie = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Le = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Re = {
	key: 0,
	class: "article-editor__loading"
}, ze = {
	key: 1,
	class: "article-editor__failure"
}, Be = {
	key: 0,
	class: "article-editor__error"
}, Ve = { class: "article-editor__body" }, He = { class: "article-editor__settings" }, Ue = { class: "article-editor__content" }, We = ["aria-invalid", "disabled"], Ge = ["aria-invalid", "disabled"], Ke = {
	class: "news-delete-dialog__icon",
	"aria-hidden": "true"
}, qe = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(n, { emit: i }) {
		let { newsError: a, newsCategoryLabel: s, deleteNews: d, getNewsDetail: ee, getNewsMetadata: te, saveNews: ie, uploadNewsCover: ae } = Se(), { hasPermission: oe } = V(), m = n, g = i, w = A(!0), T = A(!1), E = A(!1), D = A(""), le = A(!1), ue = A(!1), k = A(!1), me = A(!1), he = A(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), N = A(), P = A("draft"), F = A(!1), I = _(() => oe(["cms_news:publish"])), z = _(() => !oe([`cms_news:${m.articleId ? "edit" : "add"}`]) || !I.value && P.value !== "draft"), B = _(() => oe(["cms_news:delete"]) && (I.value || P.value === "draft"));
		async function H() {
			if (!(!B.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await d("articles", q.id, q.row_version), Ae = JSON.stringify(q), se.success("新闻已删除"), g("saved");
				} catch (e) {
					D.value = a(e), me.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let U = _(() => z.value || T.value), W = be(te, (e) => {
			N.value = e, e.categories.some((e) => e.id === q.category_id && e.parent_id && e.effective_enabled) || (q.category_id = "");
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
			scheduled_local: ""
		}), { editorRoot: J, seoInput: Y, fieldRules: xe, fieldErrors: X, pendingCount: we, saveError: Te, validateSave: Ee, setSaveFailure: De, focusFirstError: Z, focusSeoError: Oe } = je(q, () => N.value?.categories || [], "news", le), Q = _(() => (N.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(N.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), $ = _(() => N.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), ke = _({
			get: () => $.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), Ae = "", qe;
		function Je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Ye() {
			W.reset(), qe?.abort(), qe = new AbortController();
			let e = qe;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (N.value = await te(e.signal, W.scope(!m.articleId)), m.articleId) {
					let t = await ee("articles", m.articleId, e.signal);
					if (N.value = await te(e.signal, { space_id: String(t.space_id) }), he.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(q, { [e]: t[e] });
					q.category_id = t.category_id || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) q[e] = t[e] || "";
					q.scheduled_local = t.publish_status === "scheduled" ? Je(t.scheduled_at) : "", P.value = t.publish_status;
				}
				Ae = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (D.value = a(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Xe = () => !w.value && !E.value && Ae !== JSON.stringify(q);
		function Ze() {
			Xe() ? ue.value = !0 : g("close");
		}
		function Qe() {
			P.value === "draft" ? et("draft") : k.value = !0;
		}
		function $e() {
			k.value = !1, et("draft");
		}
		async function et(e) {
			if (U.value || w.value || E.value || F.value || G.value || K.value || (D.value = "", !await Ee(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ie("articles", {
					...q,
					target_space_ids: !q.id && W.enabled ? q.target_space_ids : void 0,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Ae = JSON.stringify(q), se.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), g("saved");
			} catch (e) {
				De(e);
			} finally {
				T.value = !1;
			}
			we.value && await Z();
		}
		function tt(e) {
			D.value = a(e);
		}
		let nt = (e) => {
			Xe() && (e.preventDefault(), e.returnValue = "");
		};
		return ve(() => !T.value && !F.value && (!Xe() || window.confirm("新闻有未保存的修改，确定离开？"))), fe(() => {
			Ye(), window.addEventListener("beforeunload", nt);
		}), de(() => {
			qe?.abort(), window.removeEventListener("beforeunload", nt);
		}), (i, a) => (O(), b("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", Ne, [
				C(M(h), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: T.value || F.value,
					onClick: Ze
				}, {
					default: L(() => [C(M(e), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", Pe, [x("h2", null, j(n.articleId ? "编辑新闻" : "新增新闻"), 1), x("span", null, j(N.value?.source_locale || "zh-CN") + " · " + j(he.value), 1)]),
				x("div", Fe, [
					n.articleId && B.value ? (O(), v(M(h), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value || F.value,
						onClick: a[0] ||= (e) => me.value = !0
					}, {
						default: L(() => [...a[29] ||= [S("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => le.value = !0
					}, {
						icon: L(() => [C(M(e), {
							name: "search",
							size: 14
						})]),
						default: L(() => [a[30] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					z.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || F.value || M(G) || !!M(K),
						onClick: Qe
					}, {
						icon: L(() => [C(M(e), {
							name: "save",
							size: 14
						})]),
						default: L(() => [a[31] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					M(Te) ? (O(), b("span", Ie, j(M(Te)), 1)) : y("", !0),
					!z.value && M(we) ? (O(), b("span", Le, "还有 " + j(M(we)) + " 项待完善", 1)) : y("", !0),
					!z.value && I.value ? (O(), v(M(h), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || F.value || M(G) || !!M(K),
						loading: T.value,
						onClick: a[2] ||= (e) => et(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: L(() => [C(M(e), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: L(() => [S(j(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (O(), b("div", Re, [C(M(r))])) : E.value ? (O(), b("div", ze, [C(M(c), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(M(h), { onClick: Ye }, {
				default: L(() => [...a[32] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (O(), b(ce, { key: 2 }, [D.value ? (O(), b("div", Be, [C(M(c), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Ve, [x("aside", He, [C(M(f), {
				model: q,
				rules: M(xe),
				"label-position": "top",
				onSubmit: a[13] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					!m.articleId && M(W).enabled ? (O(), v(ye, {
						key: 0,
						modelValue: q.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => q.target_space_ids = e, M(W).update],
						options: N.value?.cms_create_targets,
						disabled: U.value,
						error: M(K)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : y("", !0),
					C(M(l), {
						label: "新闻分类",
						prop: "category_id",
						error: M(X).category_id,
						required: ""
					}, {
						default: L(() => [C(M(ne), {
							modelValue: ke.value,
							"onUpdate:modelValue": a[4] ||= (e) => ke.value = e,
							options: Q.value,
							placeholder: $.value ? "原分类：" + $.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: U.value,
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
					C(M(l), {
						label: "新闻封面",
						prop: "cover_url",
						error: M(X).cover_url
					}, {
						default: L(() => [C(u, {
							modelValue: q.cover_url,
							"onUpdate:modelValue": a[5] ||= (e) => q.cover_url = e,
							label: "新闻封面",
							disabled: U.value,
							upload: M(ae),
							onBusyChange: a[6] ||= (e) => F.value = e,
							onStart: a[7] ||= (e) => D.value = "",
							onError: tt
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "内容来源",
						prop: "content_source",
						error: M(X).content_source
					}, {
						default: L(() => [C(M(t), {
							modelValue: q.content_source,
							"onUpdate:modelValue": a[8] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: U.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "作者署名",
						prop: "author_name",
						error: M(X).author_name
					}, {
						default: L(() => [C(M(t), {
							modelValue: q.author_name,
							"onUpdate:modelValue": a[9] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: U.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "前端排序",
						prop: "sort_order",
						error: M(X).sort_order
					}, {
						default: L(() => [C(M(re), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": a[10] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: U.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= x("h3", null, "发布设置", -1),
					C(M(l), {
						label: "启用状态",
						prop: "is_enabled",
						error: M(X).is_enabled
					}, {
						default: L(() => [C(Ce, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": a[11] ||= (e) => q.is_enabled = e,
							disabled: U.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: M(X).scheduled_local
					}, {
						default: L(() => [C(M(t), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": a[12] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: U.value || !I.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[35] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", Ue, [C(M(f), {
				model: q,
				rules: M(xe),
				"label-position": "top",
				onSubmit: a[17] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					C(M(l), {
						label: "标题",
						prop: "title",
						error: M(X).title,
						required: ""
					}, {
						default: L(() => [C(M(t), {
							modelValue: q.title,
							"onUpdate:modelValue": a[14] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: U.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "摘要",
						prop: "summary",
						error: M(X).summary
					}, {
						default: L(() => [R(x("textarea", {
							"onUpdate:modelValue": a[15] ||= (e) => q.summary = e,
							"aria-invalid": !!M(X).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: U.value,
							"aria-label": "新闻摘要"
						}, null, 8, We), [[ge, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "正文",
						prop: "body_html",
						error: M(X).body_html
					}, {
						default: L(() => [C(M(o), {
							modelValue: q.body_html,
							"onUpdate:modelValue": a[16] ||= (e) => q.body_html = e,
							readonly: z.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": L(({ url: e, setUrl: t, setBusy: n }) => [C(u, {
								label: "正文图片",
								"model-value": e,
								upload: M(ae),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: tt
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
			C(M(p), {
				modelValue: le.value,
				"onUpdate:modelValue": a[21] ||= (e) => le.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: L(() => [C(M(h), {
					variant: "primary",
					onClick: a[20] ||= (e) => le.value = !1
				}, {
					default: L(() => [...a[36] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: L(() => [C(M(f), {
					model: q,
					rules: M(xe),
					"label-position": "top",
					onSubmit: a[19] ||= _e(() => {}, ["prevent"])
				}, {
					default: L(() => [C(M(l), {
						label: "SEO 描述",
						prop: "seo_description",
						error: M(X).seo_description
					}, {
						default: L(() => [R(x("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": a[18] ||= (e) => q.seo_description = e,
							"aria-invalid": !!M(X).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: U.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ge), [[ge, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: me.value,
				"onUpdate:modelValue": a[23] ||= (e) => me.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": L(() => [x("span", Ke, [C(M(e), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: L(() => [C(M(h), {
					disabled: T.value,
					onClick: a[22] ||= (e) => me.value = !1
				}, {
					default: L(() => [...a[37] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "warning",
					loading: T.value,
					onClick: H
				}, {
					default: L(() => [...a[38] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [C(M(c), {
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
			C(M(p), {
				modelValue: ue.value,
				"onUpdate:modelValue": a[26] ||= (e) => ue.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[24] ||= (e) => ue.value = !1 }, {
					default: L(() => [...a[39] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: a[25] ||= (e) => g("close")
				}, {
					default: L(() => [...a[40] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: k.value,
				"onUpdate:modelValue": a[28] ||= (e) => k.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[27] ||= (e) => k.value = !1 }, {
					default: L(() => [...a[41] ||= [S("取消", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: $e
				}, {
					default: L(() => [...a[42] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Me));
	}
}), [["__scopeId", "data-v-0d54f82f"]]), Je = { class: "news-articles" }, Ye = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(t) {
		let { newsPublishStates: n, newsCategoryLabel: r, getNewsList: i, getNewsMetadata: o } = Se(), { hasPermission: s } = V(), { formatDateTime: c } = V(), l = A(!1), u = A(), d = (e) => s([`cms_news:${e}`]), f = A(), ee = Y(o, (e) => {
			f.value = e;
		}), ne = [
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
				formatter: (e, t) => t.category_path === void 0 ? r(f.value, e) : t.category_path ?? "—"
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
		], p = _(() => [
			...ee.fields,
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
				}, ...(f.value?.categories || []).map((e) => ({
					label: r(f.value, e.id),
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
		]), { proTableBindings: re, reload: ie } = ee.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: p,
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
		})), ae = ee.loadMetadata;
		function m(e) {
			u.value = e, l.value = !0;
		}
		function se() {
			l.value = !1, ie(), ae();
		}
		return (t, r) => (O(), b("div", Je, [l.value ? (O(), v(qe, {
			key: 0,
			"article-id": u.value,
			onClose: r[0] ||= (e) => l.value = !1,
			onSaved: se
		}, null, 8, ["article-id"])) : y("", !0), R(C(M(te), D(M(re), {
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
			"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": L(() => [d("add") ? (O(), v(M(h), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: r[1] ||= (e) => m()
			}, {
				icon: L(() => [C(M(e), {
					name: "plus",
					size: 14
				})]),
				default: L(() => [r[2] ||= S("新增新闻", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: L(() => [S(j(M(n).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": L(({ row: e }) => [S(j(M(c)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": L(({ row: t }) => [C(M(h), {
				size: "sm",
				"icon-only": "",
				title: d("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": d("edit") ? "编辑新闻" : "新闻详情",
				onClick: (e) => m(t.id)
			}, {
				default: L(() => [C(M(e), {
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
		}, 16), [[F, !l.value]])]));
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
		uploadAcademyCover: g(e, "/cms/academy/upload"),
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
var Ze = ["aria-busy"], Qe = { class: "taxonomy-editor__row" }, $e = "分类", et = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "CategoryTable",
	setup(n) {
		let { hasPermission: i } = V(), { formatDateTime: o } = V(), { academyDifficulties: s, academyError: u, getAcademyList: d, getAcademyMetadata: ee, getAcademyDetail: ne, saveAcademy: ie, deleteAcademyCategory: ae } = Xe(), g = (e) => i([`cms_academy_category:${e}`]), w = Y(ee), T = [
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
		], E = [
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
				}, ...s]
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
		], { proTableBindings: le, reload: ue, currentPage: fe, pageSize: k, total: me } = w.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), a = await d("categories", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: a.lists,
					total: a.count
				};
			}
		})), he = () => ({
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
		}), N = pe(he()), P = A(), ge = be(ee, (e) => {
			P.value = e;
		}), F = A(!1), I = A(!1), R = A(!1), z = A(!1), B = A(!1), ve = A(""), H = A(!1), U = A(""), W = A(!1), G = _(() => !g(N.id ? "edit" : "add")), K = _(() => R.value || z.value), q = "", Se;
		async function X(e) {
			Se?.abort(), Se = new AbortController();
			let t = Se;
			Object.assign(N, he(), { id: e || "" }), U.value = "", B.value = !1, ve.value = "", H.value = !1, F.value = !0, I.value = !!e || ge.enabled, q = JSON.stringify(N);
			try {
				if (!e) {
					ge.enabled && (P.value = await ee(t.signal, ge.scope(!0)));
					return;
				}
				let n = await ne("categories", e, t.signal);
				if (t.signal.aborted) return;
				Object.assign(N, {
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
				t.signal.aborted || (H.value = !0, U.value = u(e));
			} finally {
				t.signal.aborted || (I.value = !1);
			}
		}
		function Ce() {
			return K.value ? !1 : !I.value && !H.value && JSON.stringify(N) !== q ? (W.value = !0, !1) : (Se?.abort(), !0);
		}
		function we() {
			K.value || (Se?.abort(), F.value = !1);
		}
		function Te() {
			W.value = !1, F.value = !1;
		}
		async function Ee() {
			if (!(G.value || K.value || I.value || H.value)) {
				if (!N.name.trim() || N.sort_order === null) {
					U.value = "请填写名称和排序";
					return;
				}
				R.value = !0, U.value = "";
				try {
					await ie("categories", {
						...N,
						target_space_ids: !N.id && ge.enabled ? N.target_space_ids : void 0,
						id: N.id || void 0,
						row_version: N.id ? N.row_version : void 0
					}), F.value = !1, se.success("保存成功"), await ue();
				} catch (e) {
					U.value = u(e);
				} finally {
					R.value = !1;
				}
			}
		}
		function De() {
			!N.id || !g("delete") || K.value || I.value || H.value || (ve.value = "", B.value = !0);
		}
		async function Z() {
			if (!(!B.value || !N.id || !g("delete") || K.value || I.value || H.value)) {
				z.value = !0, ve.value = "";
				try {
					await ae({
						id: N.id,
						row_version: N.row_version
					}), B.value = !1, F.value = !1, se.success("分类已删除"), await ue(), fe.value = Math.min(fe.value, Math.max(1, Math.ceil(me.value / k.value)));
				} catch (e) {
					ve.value = u(e);
				} finally {
					z.value = !1;
				}
			}
		}
		return de(() => Se?.abort()), (n, i) => (O(), b(ce, null, [
			C(M(te), D(M(le), {
				"auto-refreshable": !1,
				columns: T,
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
				"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": L(() => [g("add") ? (O(), v(M(h), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => X()
				}, {
					icon: L(() => [C(M(e), {
						name: "plus",
						size: 14
					})]),
					default: L(() => [S("新增" + j($e))]),
					_: 1
				})) : y("", !0)]),
				"cell-is_enabled": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": L(({ row: t }) => [C(M(h), {
					size: "sm",
					"icon-only": "",
					title: g("edit") ? `编辑${$e}` : `${$e}详情`,
					"aria-label": `编辑${$e}`,
					onClick: (e) => X(t.id)
				}, {
					default: L(() => [C(M(e), {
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
			C(M(p), {
				modelValue: F.value,
				"onUpdate:modelValue": i[5] ||= (e) => F.value = e,
				title: `${N.id ? "编辑" : "新增"}课程${$e}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": Ce
			}, {
				footer: L(() => [
					N.id && g("delete") ? (O(), v(M(h), {
						key: 0,
						variant: "danger",
						disabled: I.value || H.value || K.value,
						onClick: De
					}, {
						icon: L(() => [C(M(e), {
							name: "trash-2",
							size: 14
						})]),
						default: L(() => [i[10] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						disabled: K.value,
						onClick: we
					}, {
						default: L(() => [...i[11] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						variant: "primary",
						loading: R.value,
						disabled: I.value || H.value || z.value,
						onClick: Ee
					}, {
						default: L(() => [S("保存" + j($e))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: L(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": I.value
				}, [
					I.value ? (O(), v(M(r), { key: 0 })) : y("", !0),
					U.value ? (O(), v(M(c), {
						key: 1,
						type: "error",
						closable: !1,
						description: U.value
					}, null, 8, ["description"])) : y("", !0),
					!I.value && !H.value ? (O(), v(M(f), {
						key: 2,
						model: N,
						"label-position": "top",
						onSubmit: _e(Ee, ["prevent"])
					}, {
						default: L(() => [
							!N.id && M(ge).enabled ? (O(), v(ye, {
								key: 0,
								modelValue: N.target_space_ids,
								"onUpdate:modelValue": i[1] ||= (e) => N.target_space_ids = e,
								options: P.value?.cms_create_targets,
								disabled: K.value || G.value
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : y("", !0),
							C(M(l), {
								label: `${$e}名称`,
								required: ""
							}, {
								default: L(() => [C(M(t), {
									modelValue: N.name,
									"onUpdate:modelValue": i[2] ||= (e) => N.name = e,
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
							x("div", Qe, [C(M(l), {
								label: "前端排序",
								required: ""
							}, {
								default: L(() => [C(M(re), {
									modelValue: N.sort_order,
									"onUpdate:modelValue": i[3] ||= (e) => N.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: G.value || K.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(M(l), { label: "启用状态" }, {
								default: L(() => [C(M(m), {
									modelValue: N.is_enabled,
									"onUpdate:modelValue": i[4] ||= (e) => N.is_enabled = e,
									disabled: G.value || K.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, Ze)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(M(p), {
				modelValue: B.value,
				"onUpdate:modelValue": i[7] ||= (e) => B.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !z.value
			}, {
				footer: L(() => [C(M(h), {
					disabled: z.value,
					onClick: i[6] ||= (e) => B.value = !1
				}, {
					default: L(() => [...i[12] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "danger",
					loading: z.value,
					onClick: Z
				}, {
					default: L(() => [...i[13] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [x("p", null, "确认删除分类“" + j(N.name) + "”？有关联课程的分类无法删除。", 1), ve.value ? (O(), v(M(c), {
					key: 0,
					type: "error",
					closable: !1,
					description: ve.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(M(p), {
				modelValue: W.value,
				"onUpdate:modelValue": i[9] ||= (e) => W.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: i[8] ||= (e) => W.value = !1 }, {
					default: L(() => [...i[14] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: Te
				}, {
					default: L(() => [...i[15] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-9dbbb553"]]), tt = { class: "academy-categories" }, nt = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		return (e, t) => (O(), b("div", tt, [C(et)]));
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
	key: 1,
	class: "course-editor__failure"
}, vt = {
	key: 2,
	class: "course-editor__body"
}, yt = { class: "course-editor__settings" }, bt = { class: "course-editor__content" }, xt = ["disabled", "aria-invalid"], St = ["disabled", "aria-invalid"], Ct = {
	class: "course-delete-dialog__icon",
	"aria-hidden": "true"
}, wt = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(n, { emit: i }) {
		let { hasPermission: a } = V(), { academyDifficulties: s, academyError: d, deleteAcademyCourse: ee, getAcademyDetail: te, getAcademyMetadata: ie, saveAcademy: ae, uploadAcademyCover: oe } = Xe(), g = n, ce = i, w = A(!0), T = A(!1), E = A(!1), D = A(""), ue = A(!1), k = A(!1), me = A(!1), he = A(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), N = A(), P = A("draft"), F = A(!1), z = A(!1), B = A(""), H = _(() => a(["cms_academy:publish"])), U = _(() => !!g.courseId && a(["cms_academy:delete"]) && (H.value || P.value === "draft")), W = _(() => !a([`cms_academy:${g.courseId ? "edit" : "add"}`]) || !H.value && P.value !== "draft"), G = _(() => W.value || T.value), K = be(ie, (e) => {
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
		}), xe = A(), Se = A(), X = A(null), Ce = A(Date.now()), we = pe({}), Te = A(""), Ee = Object.fromEntries(rt.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), De = _(() => X.value ? ot(Y, N.value?.categories || [], X.value === "draft" ? "draft" : Y.scheduled_local ? "scheduled" : "published", Ce.value) : {}), Z = _(() => ({
			...we,
			...De.value
		})), Oe = _(() => Object.keys(Z.value).length);
		for (let e of rt) I(() => Y[e], () => {
			delete we[e], Te.value = "", Ce.value = Date.now();
		}, { deep: !0 });
		function Q() {
			Z.value.seo_description && Se.value?.focus();
		}
		async function $() {
			await le();
			let e = [...xe.value?.querySelectorAll("[data-prop]") || []].find((e) => Z.value[e.dataset.prop]);
			if (!e && Z.value.seo_description) {
				ue.value ? Q() : ue.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let ke = _(() => (N.value?.categories || []).map((e) => ({
			label: e.name + (e.is_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.is_enabled
		}))), Ae = "", je;
		function Me(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Ne() {
			K.reset(), je?.abort(), je = new AbortController();
			let e = je;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (N.value = await ie(e.signal, K.scope(!g.courseId)), g.courseId) {
					let t = await te("courses", g.courseId, e.signal);
					if (N.value = await ie(e.signal, { space_id: String(t.space_id) }), he.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					Y.scheduled_local = t.publish_status === "scheduled" ? Me(t.scheduled_at) : "", P.value = t.publish_status;
				}
				Ae = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (D.value = d(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Pe = () => !w.value && !E.value && Ae !== JSON.stringify(Y);
		function Fe() {
			Pe() ? k.value = !0 : ce("close");
		}
		function Ie() {
			P.value === "draft" ? Re("draft") : me.value = !0;
		}
		function Le() {
			me.value = !1, Re("draft");
		}
		async function Re(e) {
			if (G.value || w.value || E.value || F.value || q.value || J.value) return;
			X.value = e === "draft" ? "draft" : "publish", Ce.value = Date.now(), Te.value = "";
			for (let e of rt) delete we[e];
			if (Oe.value) {
				await $();
				return;
			}
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ae("courses", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					difficulty_level: Y.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Ae = JSON.stringify(Y), se.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), ce("saved");
			} catch (e) {
				let t = ct(e);
				Object.assign(we, t.fields), Te.value = t.general;
			} finally {
				T.value = !1;
			}
			Oe.value && await $();
		}
		function ze() {
			B.value = "", z.value = !0;
		}
		async function Be() {
			if (!(!U.value || w.value || E.value || T.value || F.value)) {
				T.value = !0, B.value = "";
				try {
					await ee({
						id: Y.id,
						row_version: Y.row_version
					}), Ae = JSON.stringify(Y), z.value = !1, se.success("课程已删除"), ce("saved");
				} catch (e) {
					B.value = d(e);
				} finally {
					T.value = !1;
				}
			}
		}
		function Ve(e) {
			we.cover_url = d(e);
		}
		function He() {
			delete we.cover_url;
		}
		let Ue = (e) => {
			Pe() && (e.preventDefault(), e.returnValue = "");
		};
		return ve(() => !T.value && !F.value && (!Pe() || window.confirm("课程有未保存的修改，确定离开？"))), fe(() => {
			Ne(), window.addEventListener("beforeunload", Ue);
		}), de(() => {
			je?.abort(), window.removeEventListener("beforeunload", Ue);
		}), (i, a) => (O(), b("section", {
			ref_key: "editorRoot",
			ref: xe,
			class: "course-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", ut, [
				C(M(h), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: T.value || F.value,
					onClick: Fe
				}, {
					default: L(() => [C(M(e), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", dt, [x("h2", null, j(n.courseId ? "编辑课程" : "新增课程"), 1), x("span", null, j(N.value?.source_locale || "zh-CN") + " · " + j(he.value), 1)]),
				x("div", ft, [
					U.value ? (O(), v(M(h), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: w.value || E.value || T.value || F.value,
						onClick: ze
					}, {
						default: L(() => [...a[27] ||= [S("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[0] ||= (e) => ue.value = !0
					}, {
						icon: L(() => [C(M(e), {
							name: "search",
							size: 14
						})]),
						default: L(() => [a[28] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					W.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || F.value || M(q) || !!M(J),
						onClick: Ie
					}, {
						icon: L(() => [C(M(e), {
							name: "save",
							size: 14
						})]),
						default: L(() => [a[29] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					Te.value ? (O(), b("span", pt, j(Te.value), 1)) : y("", !0),
					W.value ? y("", !0) : (O(), b("div", mt, [Oe.value ? (O(), b("span", ht, "还有 " + j(Oe.value) + " 项待完善", 1)) : y("", !0), H.value ? (O(), v(M(h), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || F.value || M(q) || !!M(J),
						loading: T.value,
						onClick: a[1] ||= (e) => Re(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: L(() => [C(M(e), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: L(() => [S(j(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)]))
				])
			]),
			w.value ? (O(), b("div", gt, [C(M(r))])) : E.value ? (O(), b("div", _t, [C(M(c), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(M(h), { onClick: Ne }, {
				default: L(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (O(), b("div", vt, [x("aside", yt, [C(M(f), {
				model: Y,
				rules: M(Ee),
				"label-position": "top",
				onSubmit: a[11] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					!g.courseId && M(K).enabled ? (O(), v(ye, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [a[2] ||= (e) => Y.target_space_ids = e, M(K).update],
						options: N.value?.cms_create_targets,
						disabled: G.value,
						error: M(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : y("", !0),
					C(M(l), {
						label: "课程分类",
						prop: "category_ids",
						error: Z.value.category_ids,
						required: ""
					}, {
						default: L(() => [C(M(ne), {
							modelValue: Y.category_ids,
							"onUpdate:modelValue": a[3] ||= (e) => Y.category_ids = e,
							options: ke.value,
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
					a[32] ||= x("h3", null, "课程设置", -1),
					C(M(l), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Z.value.cover_url
					}, {
						default: L(() => [C(u, {
							modelValue: Y.cover_url,
							"onUpdate:modelValue": a[4] ||= (e) => Y.cover_url = e,
							label: "课程封面",
							disabled: G.value,
							upload: M(oe),
							onBusyChange: a[5] ||= (e) => F.value = e,
							onStart: a[6] ||= (e) => D.value = "",
							onError: Ve,
							onSuccess: He
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), a[31] ||= x("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Z.value.difficulty_level
					}, {
						default: L(() => [C(M(ne), {
							modelValue: Y.difficulty_level,
							"onUpdate:modelValue": a[7] ||= (e) => Y.difficulty_level = e,
							options: M(s),
							disabled: G.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "前端排序",
						prop: "sort_order",
						error: Z.value.sort_order
					}, {
						default: L(() => [C(M(re), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": a[8] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("h3", null, "发布设置", -1),
					C(M(l), {
						label: "启用状态",
						prop: "is_enabled",
						error: Z.value.is_enabled
					}, {
						default: L(() => [C(M(m), {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Z.value.scheduled_local
					}, {
						default: L(() => [C(M(t), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !H.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", bt, [C(M(f), {
				model: Y,
				rules: M(Ee),
				"label-position": "top",
				onSubmit: a[15] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					C(M(l), {
						label: "标题",
						prop: "title",
						error: Z.value.title,
						required: ""
					}, {
						default: L(() => [C(M(t), {
							modelValue: Y.title,
							"onUpdate:modelValue": a[12] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "摘要",
						prop: "summary",
						error: Z.value.summary
					}, {
						default: L(() => [R(x("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => Y.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-invalid": !!Z.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, xt), [[ge, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "正文",
						prop: "body_html",
						error: Z.value.body_html
					}, {
						default: L(() => [C(M(o), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => Y.body_html = e,
							readonly: W.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": L(({ url: e, setUrl: t, setBusy: n }) => [C(u, {
								label: "正文图片",
								"model-value": e,
								upload: M(oe),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: Ve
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
			C(M(p), {
				modelValue: ue.value,
				"onUpdate:modelValue": a[19] ||= (e) => ue.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: Q
			}, {
				footer: L(() => [C(M(h), {
					variant: "primary",
					onClick: a[18] ||= (e) => ue.value = !1
				}, {
					default: L(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: L(() => [C(M(f), {
					model: Y,
					rules: M(Ee),
					"label-position": "top",
					onSubmit: a[17] ||= _e(() => {}, ["prevent"])
				}, {
					default: L(() => [C(M(l), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Z.value.seo_description
					}, {
						default: L(() => [R(x("textarea", {
							ref_key: "seoInput",
							ref: Se,
							"onUpdate:modelValue": a[16] ||= (e) => Y.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-invalid": !!Z.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, St), [[ge, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: z.value,
				"onUpdate:modelValue": a[21] ||= (e) => z.value = e,
				title: "确认删除",
				subtitle: `操作对象：${Y.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": L(() => [x("span", Ct, [C(M(e), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: L(() => [C(M(h), {
					disabled: T.value,
					onClick: a[20] ||= (e) => z.value = !1
				}, {
					default: L(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "warning",
					loading: T.value,
					onClick: Be
				}, {
					default: L(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [C(M(c), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), B.value ? (O(), v(M(c), {
					key: 0,
					type: "error",
					closable: !1,
					description: B.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			C(M(p), {
				modelValue: k.value,
				"onUpdate:modelValue": a[24] ||= (e) => k.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[22] ||= (e) => k.value = !1 }, {
					default: L(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: a[23] ||= (e) => ce("close")
				}, {
					default: L(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: me.value,
				"onUpdate:modelValue": a[26] ||= (e) => me.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[25] ||= (e) => me.value = !1 }, {
					default: L(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: Le
				}, {
					default: L(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, lt));
	}
}), [["__scopeId", "data-v-e713aac4"]]), Tt = { class: "academy-courses" }, Et = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(t) {
		let { hasPermission: n } = V(), { formatDateTime: r } = V(), { academyDifficulties: i, academyPublishStates: o, getAcademyList: s, getAcademyMetadata: c } = Xe(), l = A(!1), u = A(), d = (e) => n([`cms_academy:${e}`]), f = A(), ee = Y(c, (e) => {
			f.value = e;
		}), ne = [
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
		], p = _(() => [
			...ee.fields,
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
				}, ...(f.value?.categories || []).map((e) => ({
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
				}, ...o]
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
		]), { proTableBindings: re, reload: ie } = ee.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: p,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), a = e.publish_range;
				Array.isArray(a) && a.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${a[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${a[1]}T23:59:59.999`)).toISOString());
				let o = await s("courses", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: o.lists,
					total: o.count
				};
			}
		})), ae = ee.loadMetadata;
		function m(e) {
			u.value = e, l.value = !0;
		}
		function se() {
			l.value = !1, ie(), ae();
		}
		return (t, n) => (O(), b("div", Tt, [l.value ? (O(), v(wt, {
			key: 0,
			"course-id": u.value,
			onClose: n[0] ||= (e) => l.value = !1,
			onSaved: se
		}, null, 8, ["course-id"])) : y("", !0), R(C(M(te), D(M(re), {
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
			"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": L(() => [d("add") ? (O(), v(M(h), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: L(() => [C(M(e), {
					name: "plus",
					size: 14
				})]),
				default: L(() => [n[2] ||= S("新增课程", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: L(() => [S(j(M(o).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": L(({ row: e }) => [S(j(M(r)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": L(({ row: t }) => [C(M(h), {
				size: "sm",
				"icon-only": "",
				title: d("edit") ? "编辑课程" : "课程详情",
				"aria-label": d("edit") ? "编辑课程" : "课程详情",
				onClick: (e) => m(t.id)
			}, {
				default: L(() => [C(M(e), {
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
		}, 16), [[F, !l.value]])]));
	}
}), [["__scopeId", "data-v-8efe9924"]]), Dt = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, Ot = [
	"name",
	"checked",
	"value",
	"disabled",
	"onClick",
	"onKeydown"
], kt = ["src"], At = {
	key: 0,
	class: "empty-hint"
}, jt = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "CategoryImagePicker",
	props: /*@__PURE__*/ E({
		options: {},
		groupName: {},
		disabled: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = N(e, "modelValue");
		function r(e) {
			t.disabled || (n.value = n.value === e ? "" : e);
		}
		return (t, i) => (O(), b("div", Dt, [(O(!0), b(ce, null, me(e.options, (t) => (O(), b("label", { key: t.media_id }, [
			x("input", {
				type: "radio",
				name: e.groupName,
				checked: n.value === t.media_id,
				value: t.media_id,
				disabled: e.disabled,
				onClick: (e) => r(t.media_id),
				onKeydown: z(_e((e) => !e.repeat && r(t.media_id), ["prevent"]), ["space"])
			}, null, 40, Ot),
			x("img", {
				src: t.url,
				alt: ""
			}, null, 8, kt),
			x("span", null, j(t.name), 1)
		]))), 128)), e.options.length ? y("", !0) : (O(), b("span", At, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-868b42f2"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Mt() {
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
	}, { isOpenRetry: !1 }), s = g(e, "/cms/help/categories/upload"), c = g(e, "/cms/help/upload"), l = [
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
var Nt = ["aria-checked", "disabled"], Pt = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (O(), b("button", {
			type: "button",
			role: "switch",
			class: ue(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, j(e.modelValue ? "已启用" : "已停用"), 1)], 10, Nt));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Ft = { class: "help-categories" }, It = ["aria-busy"], Lt = { class: "taxonomy-editor__field" }, Rt = { class: "taxonomy-editor__row" }, zt = "分类", Bt = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(n) {
		let { helpError: i, deleteHelp: o, getHelpMetadata: s, getHelpList: u, getHelpDetail: d, saveHelp: ee } = Mt(), { hasPermission: ie } = V(), { formatDateTime: ae } = V(), m = (e) => ie([`cms_help_category:${e}`]), g = A(), ce = A(), w = Y(s, (e) => {
			g.value = e;
		}), T = [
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
		], E = _(() => [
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
		]), { proTableBindings: le, rows: ue, reload: fe, currentPage: k } = w.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => u("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (k.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (he.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: me, expanded: he, groups: N, allExpanded: P, toggle: ge, toggleAll: F } = q(ue), I = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = pe(I()), z = be(s, (e) => {
			ce.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: B, failure: ve } = z, H = A(!1), U = A(!1), W = A(!1), Se = A(!1), X = A(!1), Ce = A(""), we = A(!1), Te = A(""), Ee = _(() => !m(R.id ? "edit" : "add")), De = _(() => W.value || Se.value), Z = "", Oe;
		async function Q(e) {
			z.reset(), Oe?.abort(), Oe = new AbortController();
			let t = Oe;
			Z = "", Object.assign(R, I(), { id: e || "" }), Te.value = "", X.value = !1, Ce.value = "", we.value = !1, H.value = !0, U.value = !0;
			try {
				if (ce.value = await s(t.signal, z.scope(!e)), !e || t.signal.aborted) return;
				let n = await d("categories", e, t.signal);
				if (ce.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				Z = n.image_media_id || "", Object.assign(R, {
					image_media_id: Z,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				});
			} catch (e) {
				t.signal.aborted || (we.value = !0, Te.value = i(e));
			} finally {
				t.signal.aborted || (U.value = !1);
			}
		}
		function $() {
			return De.value ? !1 : (Oe?.abort(), !0);
		}
		function ke() {
			$() && (H.value = !1);
		}
		async function Ae() {
			if (!(Ee.value || De.value || U.value || we.value || B.value || ve.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					Te.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, Te.value = "";
				try {
					await ee("categories", {
						target_space_ids: !R.id && z.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id !== Z ? { image_media_id: R.image_media_id || null } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), H.value = !1, se.success("保存成功"), await Promise.all([fe(), Pe()]);
				} catch (e) {
					Te.value = i(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function je() {
			!R.id || !m("delete") || De.value || U.value || we.value || (Ce.value = "", X.value = !0);
		}
		async function Me() {
			if (!(!X.value || !R.id || !m("delete") || De.value || U.value || we.value)) {
				Se.value = !0, Ce.value = "";
				try {
					await o("categories", R.id, R.row_version), X.value = !1, H.value = !1, se.success("分类已删除"), await Promise.all([fe(), Pe()]);
				} catch (e) {
					Ce.value = i(e);
				} finally {
					Se.value = !1;
				}
			}
		}
		let Ne = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(ce.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Pe = w.loadMetadata;
		return de(() => {
			Oe?.abort();
		}), (n, i) => (O(), b("div", Ft, [
			C(M(te), D(M(le), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${zt}管理`,
				data: M(me)
			}), {
				"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": L(() => [m("add") ? (O(), v(M(h), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => Q()
				}, {
					icon: L(() => [C(M(e), {
						name: "plus",
						size: 14
					})]),
					default: L(() => [S("新增" + j(zt))]),
					_: 1
				})) : y("", !0), C(M(h), {
					size: "sm",
					disabled: !M(N).children.size,
					onClick: M(F)
				}, {
					icon: L(() => [C(M(e), {
						name: M(P) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: L(() => [S(" " + j(M(P) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": L(({ row: e }) => [C(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: M(N).children.has(e.id),
					expanded: M(he).has(e.id),
					onToggle: (t) => M(ge)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": L(({ row: t }) => [C(M(h), {
					size: "sm",
					"icon-only": "",
					title: m("edit") ? `编辑${zt}` : `${zt}详情`,
					"aria-label": `编辑${zt}`,
					onClick: (e) => Q(t.id)
				}, {
					default: L(() => [C(M(e), {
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
			C(M(p), {
				modelValue: H.value,
				"onUpdate:modelValue": i[7] ||= (e) => H.value = e,
				title: `${R.id ? "编辑" : "新增"}帮助${zt}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": $
			}, {
				footer: L(() => [
					R.id && m("delete") ? (O(), v(M(h), {
						key: 0,
						variant: "danger",
						disabled: U.value || we.value || De.value,
						onClick: je
					}, {
						icon: L(() => [C(M(e), {
							name: "trash-2",
							size: 14
						})]),
						default: L(() => [i[11] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						disabled: De.value,
						onClick: ke
					}, {
						default: L(() => [...i[12] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ee.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || we.value || Se.value || M(B) || !!M(ve),
						onClick: Ae
					}, {
						default: L(() => [S("保存" + j(zt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: L(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (O(), v(M(r), { key: 0 })) : y("", !0),
					Te.value ? (O(), v(M(c), {
						key: 1,
						type: "error",
						closable: !1,
						description: Te.value
					}, null, 8, ["description"])) : y("", !0),
					!U.value && !we.value ? (O(), v(M(f), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: _e(Ae, ["prevent"])
					}, {
						default: L(() => [
							!R.id && M(z).enabled ? (O(), v(ye, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => R.target_space_ids = e, M(z).update],
								options: ce.value?.cms_create_targets,
								disabled: De.value || Ee.value,
								error: M(ve)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : y("", !0),
							R.id ? (O(), v(M(l), {
								key: 1,
								label: "分类ID"
							}, {
								default: L(() => [C(M(t), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(M(l), {
								label: `${zt}名称`,
								required: ""
							}, {
								default: L(() => [C(M(t), {
									modelValue: R.name,
									"onUpdate:modelValue": i[2] ||= (e) => R.name = e,
									maxlength: 120,
									disabled: Ee.value || De.value,
									"aria-label": `${zt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(M(l), { label: "父分类" }, {
								default: L(() => [x("div", Lt, [C(M(ne), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => R.parent_id = e,
									options: Ne.value,
									disabled: Ee.value || De.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[10] ||= x("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							R.parent_id ? y("", !0) : (O(), v(M(l), {
								key: 2,
								label: "分类图片"
							}, {
								default: L(() => [C(jt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": i[4] ||= (e) => R.image_media_id = e,
									options: ce.value?.category_image_presets || [],
									"group-name": "help-category-image",
									disabled: Ee.value || De.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							x("div", Rt, [C(M(l), {
								label: "前端排序",
								required: ""
							}, {
								default: L(() => [C(M(re), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": i[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ee.value || De.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(M(l), { label: "启用状态" }, {
								default: L(() => [C(Pt, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": i[6] ||= (e) => R.is_enabled = e,
									disabled: Ee.value || De.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, It)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(M(p), {
				modelValue: X.value,
				"onUpdate:modelValue": i[9] ||= (e) => X.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Se.value
			}, {
				footer: L(() => [C(M(h), {
					disabled: Se.value,
					onClick: i[8] ||= (e) => X.value = !1
				}, {
					default: L(() => [...i[13] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "danger",
					loading: Se.value,
					onClick: Me
				}, {
					default: L(() => [...i[14] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [x("p", null, "确认删除分类“" + j(R.name) + "”？有关联文章或子分类的分类无法删除。", 1), Ce.value ? (O(), v(M(c), {
					key: 0,
					type: "error",
					closable: !1,
					description: Ce.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"])
		]));
	}
}), [["__scopeId", "data-v-a57f19db"]]), Vt = ["aria-busy"], Ht = { class: "article-editor__header" }, Ut = { class: "article-editor__heading" }, Wt = { class: "article-editor__commands" }, Gt = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Kt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, qt = {
	key: 0,
	class: "article-editor__loading"
}, Jt = {
	key: 1,
	class: "article-editor__failure"
}, Yt = {
	key: 0,
	class: "article-editor__error"
}, Xt = { class: "article-editor__body" }, Zt = { class: "article-editor__settings" }, Qt = { class: "article-editor__related" }, $t = { class: "article-editor__content" }, en = ["aria-invalid", "disabled"], tn = ["aria-invalid", "disabled"], nn = {
	class: "help-delete-dialog__icon",
	"aria-hidden": "true"
}, rn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(n, { emit: i }) {
		let { helpError: a, helpCategoryLabel: s, deleteHelp: d, getHelpDetail: ee, getHelpMetadata: te, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Mt(), { hasPermission: m } = V(), g = n, w = i, T = A(!0), E = A(!1), D = A(!1), le = A(""), ue = A(!1), k = A(!1), me = A(!1), he = A(!1), N = A(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = A(), F = A("draft"), I = _(() => m(["cms_help:publish"])), B = _(() => !m([`cms_help:${g.articleId ? "edit" : "add"}`]) || !I.value && F.value !== "draft"), H = _(() => m(["cms_help:delete"]) && (I.value || F.value === "draft"));
		async function U() {
			if (!(!H.value || E.value || T.value || D.value)) {
				E.value = !0, le.value = "";
				try {
					await d("articles", J.id, J.row_version), Fe = JSON.stringify(J), se.success("文章已删除"), w("saved");
				} catch (e) {
					le.value = a(e), he.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let W = _(() => B.value || E.value), G = be(te, (e) => {
			P.value = e, e.categories.some((e) => e.id === J.category_id && e.parent_id && e.effective_enabled) || (J.category_id = "");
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
			search_keywords: "",
			helpful_enabled: !0,
			related_content_ids: [],
			scheduled_local: ""
		}), { editorRoot: Y, seoInput: xe, fieldRules: Se, fieldErrors: X, pendingCount: Ce, saveError: we, validateSave: Te, setSaveFailure: Ee, focusFirstError: De, focusSeoError: Z } = je(J, () => P.value?.categories || [], "help", ue), Oe = A(""), Q = A(!1), $ = A([]), ke = _(() => $.value.filter((e) => e.id !== g.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function Ae() {
			if (!(W.value || Q.value)) {
				Q.value = !0;
				try {
					let e = await ie("articles", {
						keyword: Oe.value,
						page_size: 100
					}, Ie?.signal), t = $.value.filter((e) => J.related_content_ids.includes(e.id));
					$.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					Ie?.signal.aborted || (le.value = a(e));
				} finally {
					Q.value = !1;
				}
			}
		}
		let Me = _(() => (P.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(P.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Ne = _(() => P.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), Pe = _({
			get: () => Ne.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), Fe = "", Ie;
		function Le(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Re() {
			G.reset(), Ie?.abort(), Ie = new AbortController();
			let e = Ie;
			T.value = !0, D.value = !1, le.value = "";
			try {
				if (P.value = await te(e.signal, G.scope(!g.articleId)), g.articleId) {
					let t = await ee("articles", g.articleId, e.signal);
					if (P.value = await te(e.signal, { space_id: String(t.space_id) }), N.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(J, { [e]: t[e] });
					J.category_id = t.category_id || "", J.search_keywords = t.search_keywords || "", J.helpful_enabled = t.helpful_enabled ?? !0, J.related_content_ids = t.related_content_ids || [], $.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) J[e] = t[e] || "";
					J.scheduled_local = t.publish_status === "scheduled" ? Le(t.scheduled_at) : "", F.value = t.publish_status;
				}
				Fe = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (le.value = a(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let ze = () => !T.value && !D.value && Fe !== JSON.stringify(J);
		function Be() {
			ze() ? k.value = !0 : w("close");
		}
		function Ve() {
			F.value === "draft" ? Ue("draft") : me.value = !0;
		}
		function He() {
			me.value = !1, Ue("draft");
		}
		async function Ue(e) {
			if (W.value || T.value || D.value || K.value || q.value || (le.value = "", !await Te(e))) return;
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			E.value = !0, le.value = "";
			try {
				await ae("articles", {
					...J,
					target_space_ids: !J.id && G.enabled ? J.target_space_ids : void 0,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					category_id: J.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Fe = JSON.stringify(J), se.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), w("saved");
			} catch (e) {
				Ee(e);
			} finally {
				E.value = !1;
			}
			Ce.value && await De();
		}
		function We(e) {
			le.value = a(e);
		}
		let Ge = (e) => {
			ze() && (e.preventDefault(), e.returnValue = "");
		};
		return ve(() => !E.value && (!ze() || window.confirm("文章有未保存的修改，确定离开？"))), fe(() => {
			Re(), window.addEventListener("beforeunload", Ge);
		}), de(() => {
			Ie?.abort(), window.removeEventListener("beforeunload", Ge);
		}), (i, a) => (O(), b("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			x("header", Ht, [
				C(M(h), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: E.value,
					onClick: Be
				}, {
					default: L(() => [C(M(e), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", Ut, [x("h2", null, j(n.articleId ? "编辑文章" : "新增文章"), 1), x("span", null, j(P.value?.source_locale || "zh-CN") + " · " + j(N.value), 1)]),
				x("div", Wt, [
					n.articleId && H.value ? (O(), v(M(h), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: a[0] ||= (e) => he.value = !0
					}, {
						default: L(() => [...a[30] ||= [S("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => ue.value = !0
					}, {
						icon: L(() => [C(M(e), {
							name: "search",
							size: 14
						})]),
						default: L(() => [a[31] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || M(K) || !!M(q),
						onClick: Ve
					}, {
						icon: L(() => [C(M(e), {
							name: "save",
							size: 14
						})]),
						default: L(() => [a[32] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					M(we) ? (O(), b("span", Gt, j(M(we)), 1)) : y("", !0),
					!B.value && M(Ce) ? (O(), b("span", Kt, "还有 " + j(M(Ce)) + " 项待完善", 1)) : y("", !0),
					!B.value && I.value ? (O(), v(M(h), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || M(K) || !!M(q),
						loading: E.value,
						onClick: a[2] ||= (e) => Ue(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: L(() => [C(M(e), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: L(() => [S(j(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			T.value ? (O(), b("div", qt, [C(M(r))])) : D.value ? (O(), b("div", Jt, [C(M(c), {
				type: "error",
				description: le.value,
				closable: !1
			}, null, 8, ["description"]), C(M(h), { onClick: Re }, {
				default: L(() => [...a[33] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (O(), b(ce, { key: 2 }, [le.value ? (O(), b("div", Yt, [C(M(c), {
				type: "error",
				description: le.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Xt, [x("aside", Zt, [C(M(f), {
				model: J,
				rules: M(Se),
				"label-position": "top",
				onSubmit: a[14] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					!g.articleId && M(G).enabled ? (O(), v(ye, {
						key: 0,
						modelValue: J.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => J.target_space_ids = e, M(G).update],
						options: P.value?.cms_create_targets,
						disabled: W.value,
						error: M(q)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : y("", !0),
					C(M(l), {
						label: "文章分类",
						prop: "category_id",
						error: M(X).category_id,
						required: ""
					}, {
						default: L(() => [C(M(ne), {
							modelValue: Pe.value,
							"onUpdate:modelValue": a[4] ||= (e) => Pe.value = e,
							options: Me.value,
							placeholder: Ne.value ? "原分类：" + Ne.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: W.value,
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
					C(M(l), {
						label: "内容来源",
						prop: "content_source",
						error: M(X).content_source
					}, {
						default: L(() => [C(M(t), {
							modelValue: J.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "作者署名",
						prop: "author_name",
						error: M(X).author_name
					}, {
						default: L(() => [C(M(t), {
							modelValue: J.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "前端排序",
						prop: "sort_order",
						error: M(X).sort_order
					}, {
						default: L(() => [C(M(re), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[37] ||= x("h3", null, "发布设置", -1),
					C(M(l), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: M(X).search_keywords
					}, {
						default: L(() => [C(M(t), {
							modelValue: J.search_keywords,
							"onUpdate:modelValue": a[8] ||= (e) => J.search_keywords = e,
							maxlength: 2e3,
							disabled: W.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: M(X).helpful_enabled
					}, {
						default: L(() => [C(Pt, {
							modelValue: J.helpful_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => J.helpful_enabled = e,
							disabled: W.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "相关文章",
						prop: "related_content_ids",
						error: M(X).related_content_ids
					}, {
						default: L(() => [x("div", Qt, [
							C(M(t), {
								modelValue: Oe.value,
								"onUpdate:modelValue": a[10] ||= (e) => Oe.value = e,
								disabled: W.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: z(_e(Ae, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							C(M(h), {
								size: "sm",
								disabled: W.value,
								loading: Q.value,
								onClick: Ae
							}, {
								default: L(() => [...a[34] ||= [S("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							C(M(ne), {
								modelValue: J.related_content_ids,
								"onUpdate:modelValue": a[11] ||= (e) => J.related_content_ids = e,
								options: ke.value,
								multiple: "",
								clearable: "",
								disabled: W.value,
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
					C(M(l), {
						label: "启用状态",
						prop: "is_enabled",
						error: M(X).is_enabled
					}, {
						default: L(() => [C(Pt, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": a[12] ||= (e) => J.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: M(X).scheduled_local
					}, {
						default: L(() => [C(M(t), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": a[13] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !I.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[38] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", $t, [C(M(f), {
				model: J,
				rules: M(Se),
				"label-position": "top",
				onSubmit: a[18] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					C(M(l), {
						label: "标题",
						prop: "title",
						error: M(X).title,
						required: ""
					}, {
						default: L(() => [C(M(t), {
							modelValue: J.title,
							"onUpdate:modelValue": a[15] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "摘要",
						prop: "summary",
						error: M(X).summary
					}, {
						default: L(() => [R(x("textarea", {
							"onUpdate:modelValue": a[16] ||= (e) => J.summary = e,
							"aria-invalid": !!M(X).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "文章摘要"
						}, null, 8, en), [[ge, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "正文",
						prop: "body_html",
						error: M(X).body_html
					}, {
						default: L(() => [C(M(o), {
							modelValue: J.body_html,
							"onUpdate:modelValue": a[17] ||= (e) => J.body_html = e,
							readonly: B.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": L(({ url: e, setUrl: t, setBusy: n }) => [C(u, {
								label: "正文图片",
								"model-value": e,
								upload: M(oe),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: We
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
			C(M(p), {
				modelValue: ue.value,
				"onUpdate:modelValue": a[22] ||= (e) => ue.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: L(() => [C(M(h), {
					variant: "primary",
					onClick: a[21] ||= (e) => ue.value = !1
				}, {
					default: L(() => [...a[39] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: L(() => [C(M(f), {
					model: J,
					rules: M(Se),
					"label-position": "top",
					onSubmit: a[20] ||= _e(() => {}, ["prevent"])
				}, {
					default: L(() => [C(M(l), {
						label: "SEO 描述",
						prop: "seo_description",
						error: M(X).seo_description
					}, {
						default: L(() => [R(x("textarea", {
							ref_key: "seoInput",
							ref: xe,
							"onUpdate:modelValue": a[19] ||= (e) => J.seo_description = e,
							"aria-invalid": !!M(X).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, tn), [[ge, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: he.value,
				"onUpdate:modelValue": a[24] ||= (e) => he.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": L(() => [x("span", nn, [C(M(e), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: L(() => [C(M(h), {
					disabled: E.value,
					onClick: a[23] ||= (e) => he.value = !1
				}, {
					default: L(() => [...a[40] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "warning",
					loading: E.value,
					onClick: U
				}, {
					default: L(() => [...a[41] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [C(M(c), {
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
			C(M(p), {
				modelValue: k.value,
				"onUpdate:modelValue": a[27] ||= (e) => k.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[25] ||= (e) => k.value = !1 }, {
					default: L(() => [...a[42] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: a[26] ||= (e) => w("close")
				}, {
					default: L(() => [...a[43] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: me.value,
				"onUpdate:modelValue": a[29] ||= (e) => me.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[28] ||= (e) => me.value = !1 }, {
					default: L(() => [...a[44] ||= [S("取消", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: He
				}, {
					default: L(() => [...a[45] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Vt));
	}
}), [["__scopeId", "data-v-0b415a91"]]), an = { class: "help-articles" }, on = {
	key: 0,
	class: "help-statistics-note"
}, sn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(t) {
		let n = V(), { helpPublishStates: r, helpCategoryLabel: i, getHelpList: o, getHelpMetadata: s } = Mt(), { hasPermission: c } = V(), { formatDateTime: l } = V(), u = A(!1), d = A(), f = (e) => c([`cms_help:${e}`]), ee = A(), ne = Y(s, (e) => {
			ee.value = e;
		}), p = [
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
				formatter: (e, t) => t.category_path === void 0 ? i(ee.value, e) : t.category_path ?? "—"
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
				formatter: l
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
				}, ...(ee.value?.categories || []).map((e) => ({
					label: i(ee.value, e.id),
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
		]), { proTableBindings: ie, reload: ae } = ne.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: re,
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
		})), m = ne.loadMetadata;
		function se(e) {
			d.value = e, u.value = !0;
		}
		function g() {
			u.value = !1, ae(), m();
		}
		return (t, i) => (O(), b("div", an, [
			!u.value && M(n).mode === "platform" ? (O(), b("p", on, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : y("", !0),
			u.value ? (O(), v(rn, {
				key: 1,
				"article-id": d.value,
				onClose: i[0] ||= (e) => u.value = !1,
				onSaved: g
			}, null, 8, ["article-id"])) : y("", !0),
			R(C(M(te), D(M(ie), {
				"auto-refreshable": !1,
				columns: p,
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
				"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": L(() => [f("add") ? (O(), v(M(h), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[1] ||= (e) => se()
				}, {
					icon: L(() => [C(M(e), {
						name: "plus",
						size: 14
					})]),
					default: L(() => [i[2] ||= S("新增文章", -1)]),
					_: 1
				})) : y("", !0)]),
				"cell-publish_status": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: L(() => [S(j(M(r).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": L(({ row: e }) => [S(j(M(l)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": L(({ row: t }) => [C(M(h), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? "编辑文章" : "文章详情",
					"aria-label": f("edit") ? "编辑文章" : "文章详情",
					onClick: (e) => se(t.id)
				}, {
					default: L(() => [C(M(e), {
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
			}, 16), [[F, !u.value]])
		]));
	}
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function cn() {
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
var ln = { class: "feedback-page" }, un = ["aria-busy"], dn = { class: "feedback-info" }, fn = { class: "feedback-content" }, pn = {
	key: 0,
	class: "muted"
}, mn = { class: "attachment-title" }, hn = ["src", "alt"], gn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(t) {
		let { getFeedbackList: n, getFeedbackMetadata: i, getFeedbackDetail: o, getFeedbackAttachment: s, feedbackSourceTypes: l, feedbackSourceLabel: u, feedbackError: d } = cn(), { formatDateTime: f } = V(), ee = A({
			scenes: [],
			issues: []
		}), ne = Y(i, (e) => {
			ee.value = e;
		}), re = [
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
				formatter: f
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
			...ne.fields.filter((e) => e.key !== "cms_source_type"),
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
				}, ...l]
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
				}, ...ee.value.scenes.map((e) => ({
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
				}, ...ee.value.issues.map((e) => ({
					label: `${ee.value.scenes.find((t) => t.id === e.scene_id)?.name || "—"} / ${e.name}`,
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
		]), { proTableBindings: ae } = ne.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ie,
			request: async ({ filters: e, page: t, pageSize: r, signal: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "submitted_range" && t !== "" && t != null)), o = e.submitted_range;
				Array.isArray(o) && o.length === 2 && (a.submitted_from = (/* @__PURE__ */ new Date(`${o[0]}T00:00:00`)).toISOString(), a.submitted_to = (/* @__PURE__ */ new Date(`${o[1]}T23:59:59.999`)).toISOString());
				let s = await n({
					...a,
					page_no: t,
					page_size: r
				}, i);
				return {
					rows: s.lists,
					total: s.count
				};
			}
		})), m = A(!1), se = A(!1), g = A(""), w = A(), T = A({}), E = A(""), le;
		async function ue(e) {
			le?.abort();
			let t = new AbortController();
			le = t, w.value = void 0, T.value = {}, g.value = "", E.value = "", m.value = !0, se.value = !0;
			try {
				let n = await o(e, t.signal);
				t.signal.aborted || (w.value = n);
			} catch (e) {
				t.signal.aborted || (g.value = d(e));
			} finally {
				t.signal.aborted || (se.value = !1);
			}
		}
		async function fe(e) {
			let t = le, n = w.value?.id;
			if (!(!t || !n || E.value)) {
				E.value = e, g.value = "";
				try {
					let r = await s(n, e, t.signal);
					!t.signal.aborted && /^data:image\/(png|jpeg|webp|svg\+xml|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/.test(r.data_url) && (T.value[e] = r.data_url);
				} catch (e) {
					t.signal.aborted || (g.value = d(e));
				} finally {
					t.signal.aborted || (E.value = "");
				}
			}
		}
		return I(m, (e) => {
			e || (le?.abort(), w.value = void 0, T.value = {}, g.value = "");
		}), de(() => {
			le?.abort();
		}), (t, n) => (O(), b("div", ln, [C(M(te), D(M(ae), {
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
			"cell-cms_source_type": L(({ row: e }) => [C(xe, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: L(() => [S(j(M(u)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": L(({ row: t }) => [C(M(h), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (e) => ue(t.id)
			}, {
				default: L(() => [C(M(e), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), C(M(p), {
			modelValue: m.value,
			"onUpdate:modelValue": n[1] ||= (e) => m.value = e,
			title: "反馈详情",
			subtitle: w.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: L(() => [C(M(h), { onClick: n[0] ||= (e) => m.value = !1 }, {
				default: L(() => [...n[14] ||= [S("关闭", -1)]]),
				_: 1
			})]),
			default: L(() => [x("div", {
				class: "feedback-detail",
				"aria-busy": se.value
			}, [
				se.value ? (O(), v(M(r), { key: 0 })) : y("", !0),
				g.value ? (O(), v(M(c), {
					key: 1,
					type: "error",
					closable: !1,
					description: g.value
				}, null, 8, ["description"])) : y("", !0),
				w.value && !se.value ? (O(), b(ce, { key: 2 }, [
					x("dl", dn, [
						x("div", null, [n[2] ||= x("dt", null, "UID", -1), x("dd", null, j(w.value.public_user_id_snapshot), 1)]),
						x("div", null, [n[3] ||= x("dt", null, "用户账号", -1), x("dd", null, j(w.value.username_snapshot || "—"), 1)]),
						x("div", null, [n[4] ||= x("dt", null, "来源类型", -1), x("dd", null, j(M(u)(w.value.source_type)), 1)]),
						x("div", null, [n[5] ||= x("dt", null, "来源名称", -1), x("dd", null, j(w.value.source_name_snapshot || "—"), 1)]),
						x("div", null, [n[6] ||= x("dt", null, "业务场景", -1), x("dd", null, j(w.value.scene_name_snapshot), 1)]),
						x("div", null, [n[7] ||= x("dt", null, "问题分类", -1), x("dd", null, j(w.value.issue_category_name_snapshot), 1)]),
						x("div", null, [n[8] ||= x("dt", null, "联系方式（脱敏）", -1), x("dd", null, j(w.value.contact_display), 1)]),
						x("div", null, [n[9] ||= x("dt", null, "提交时间", -1), x("dd", null, j(M(f)(w.value.submitted_at)), 1)])
					]),
					x("section", null, [n[10] ||= x("h3", null, "反馈内容", -1), x("div", fn, j(w.value.content), 1)]),
					x("section", null, [
						x("h3", null, [n[11] ||= S(" 附件 ", -1), x("span", null, j(w.value.attachments?.length || 0), 1)]),
						w.value.attachments?.length ? y("", !0) : (O(), b("p", pn, "暂无附件")),
						(O(!0), b(ce, null, me(w.value.attachments, (e) => (O(), b("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [x("div", mn, [x("span", null, j(e.original_name || "图片附件") + " · " + j(Math.ceil(e.byte_size / 1024)) + " KB", 1), C(M(h), {
							size: "sm",
							loading: E.value === e.id,
							onClick: (t) => fe(e.id)
						}, {
							default: L(() => [...n[12] ||= [S("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), T.value[e.id] ? (O(), b("img", {
							key: 0,
							src: T.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, hn)) : y("", !0)]))), 128))
					]),
					n[13] ||= x("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : y("", !0)
			], 8, un)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-fa4d5b2f"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function _n() {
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
	}, { isOpenRetry: !1 }), s = g(e, "/cms/announcement/upload"), c = g(e, "/cms/announcement/categories/upload"), l = [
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
var vn = { class: "announcement-categories" }, yn = ["aria-busy"], bn = { class: "taxonomy-editor__field" }, xn = { class: "taxonomy-editor__row" }, Sn = "分类", Cn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(n) {
		let { hasPermission: i } = V(), { formatDateTime: o } = V(), { announcementError: s, deleteAnnouncement: u, getAnnouncementMetadata: d, getAnnouncementList: ee, getAnnouncementDetail: ie, saveAnnouncement: ae } = _n(), m = (e) => i([`cms_announcement_category:${e}`]), g = A(), ce = A(), w = Y(d, (e) => {
			g.value = e;
		}), T = [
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
		], E = [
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
		], { proTableBindings: le, rows: ue, reload: fe, currentPage: k } = w.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await K(() => ee("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (k.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (he.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: me, expanded: he, groups: N, allExpanded: P, toggle: ge, toggleAll: F } = q(ue), I = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = pe(I()), z = be(d, (e) => {
			ce.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: B, failure: ve } = z, H = "", U = A(!1), W = A(!1), Se = A(!1), X = A(!1), we = A(!1), Te = A(""), Ee = A(!1), De = A(""), Z = A(!1), Oe = _(() => !m(R.id ? "edit" : "add")), Q = _(() => Se.value || X.value), $ = "", ke;
		async function Ae(e) {
			z.reset(), ke?.abort(), ke = new AbortController();
			let t = ke;
			H = "", Object.assign(R, I(), { id: e || "" }), De.value = "", we.value = !1, Te.value = "", Ee.value = !1, U.value = !0, W.value = !0, $ = JSON.stringify(R);
			try {
				if (ce.value = await d(t.signal, z.scope(!e)), !e || t.signal.aborted) return;
				let n = await ie("categories", e, t.signal);
				if (ce.value = await d(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				H = n.image_media_id || "", Object.assign(R, {
					image_media_id: H,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), $ = JSON.stringify(R);
			} catch (e) {
				t.signal.aborted || (Ee.value = !0, De.value = s(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		function je() {
			return Q.value ? !1 : !W.value && !Ee.value && JSON.stringify(R) !== $ ? (Z.value = !0, !1) : (ke?.abort(), !0);
		}
		function Me() {
			je() && (U.value = !1);
		}
		function Ne() {
			ke?.abort(), Z.value = !1, U.value = !1;
		}
		async function Pe() {
			if (!(Oe.value || Q.value || W.value || Ee.value || B.value || ve.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					De.value = "请填写分类名称和排序";
					return;
				}
				Se.value = !0, De.value = "";
				try {
					await ae("categories", {
						target_space_ids: !R.id && z.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id !== H ? { image_media_id: R.image_media_id || null } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), U.value = !1, se.success("保存成功"), await Promise.all([fe(), Re()]);
				} catch (e) {
					De.value = s(e);
				} finally {
					Se.value = !1;
				}
			}
		}
		function Fe() {
			!R.id || !m("delete") || Q.value || W.value || Ee.value || (Te.value = "", we.value = !0);
		}
		async function Ie() {
			if (!(!we.value || !R.id || !m("delete") || Q.value || W.value || Ee.value)) {
				X.value = !0, Te.value = "";
				try {
					await u("categories", R.id, R.row_version), we.value = !1, U.value = !1, se.success("分类已删除"), await Promise.all([fe(), Re()]);
				} catch (e) {
					Te.value = s(e);
				} finally {
					X.value = !1;
				}
			}
		}
		let Le = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(ce.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Re = w.loadMetadata;
		return de(() => {
			ke?.abort();
		}), (n, i) => (O(), b("div", vn, [
			C(M(te), D(M(le), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Sn}管理`,
				data: M(me)
			}), {
				"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": L(() => [m("add") ? (O(), v(M(h), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => Ae()
				}, {
					icon: L(() => [C(M(e), {
						name: "plus",
						size: 14
					})]),
					default: L(() => [S("新增" + j(Sn))]),
					_: 1
				})) : y("", !0), C(M(h), {
					size: "sm",
					disabled: !M(N).children.size,
					onClick: M(F)
				}, {
					icon: L(() => [C(M(e), {
						name: M(P) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: L(() => [S(" " + j(M(P) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": L(({ row: e }) => [C(G, {
					name: e.name,
					child: e.parent_id != null,
					branch: M(N).children.has(e.id),
					expanded: M(he).has(e.id),
					onToggle: (t) => M(ge)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": L(({ row: e }) => [C(M(a), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": L(({ row: t }) => [C(M(h), {
					size: "sm",
					"icon-only": "",
					title: m("edit") ? `编辑${Sn}` : `${Sn}详情`,
					"aria-label": m("edit") ? `编辑${Sn}` : `${Sn}详情`,
					onClick: (e) => Ae(t.id)
				}, {
					default: L(() => [C(M(e), {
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
			C(M(p), {
				modelValue: U.value,
				"onUpdate:modelValue": i[7] ||= (e) => U.value = e,
				title: `${R.id ? "编辑" : "新增"}公告${Sn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": je
			}, {
				footer: L(() => [
					R.id && m("delete") ? (O(), v(M(h), {
						key: 0,
						variant: "danger",
						disabled: W.value || Ee.value || Q.value,
						onClick: Fe
					}, {
						icon: L(() => [C(M(e), {
							name: "trash-2",
							size: 14
						})]),
						default: L(() => [i[13] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						disabled: Q.value,
						onClick: Me
					}, {
						default: L(() => [...i[14] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Oe.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						variant: "primary",
						loading: Se.value,
						disabled: W.value || Ee.value || X.value || M(B) || !!M(ve),
						onClick: Pe
					}, {
						default: L(() => [S("保存" + j(Sn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: L(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": W.value
				}, [
					W.value ? (O(), v(M(r), { key: 0 })) : y("", !0),
					De.value ? (O(), v(M(c), {
						key: 1,
						type: "error",
						closable: !1,
						description: De.value
					}, null, 8, ["description"])) : y("", !0),
					!W.value && !Ee.value ? (O(), v(M(f), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: _e(Pe, ["prevent"])
					}, {
						default: L(() => [
							!R.id && M(z).enabled ? (O(), v(ye, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => R.target_space_ids = e, M(z).update],
								options: ce.value?.cms_create_targets,
								disabled: Q.value || Oe.value,
								error: M(ve)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : y("", !0),
							R.id ? (O(), v(M(l), {
								key: 1,
								label: "分类ID"
							}, {
								default: L(() => [C(M(t), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(M(l), {
								label: `${Sn}名称`,
								required: ""
							}, {
								default: L(() => [C(M(t), {
									modelValue: R.name,
									"onUpdate:modelValue": i[2] ||= (e) => R.name = e,
									maxlength: 120,
									disabled: Oe.value || Q.value,
									"aria-label": `${Sn}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(M(l), { label: "父分类" }, {
								default: L(() => [x("div", bn, [C(M(ne), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => R.parent_id = e,
									options: Le.value,
									disabled: Oe.value || Q.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[12] ||= x("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							R.parent_id ? y("", !0) : (O(), v(M(l), {
								key: 2,
								label: "分类图片"
							}, {
								default: L(() => [C(jt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": i[4] ||= (e) => R.image_media_id = e,
									options: ce.value?.category_image_presets || [],
									"group-name": "announcement-category-image",
									disabled: Oe.value || Q.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							x("div", xn, [C(M(l), {
								label: "前端排序",
								required: ""
							}, {
								default: L(() => [C(M(re), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": i[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Oe.value || Q.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(M(l), { label: "启用状态" }, {
								default: L(() => [C(Ce, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": i[6] ||= (e) => R.is_enabled = e,
									disabled: Oe.value || Q.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, yn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(M(p), {
				modelValue: we.value,
				"onUpdate:modelValue": i[9] ||= (e) => we.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !X.value
			}, {
				footer: L(() => [C(M(h), {
					disabled: X.value,
					onClick: i[8] ||= (e) => we.value = !1
				}, {
					default: L(() => [...i[15] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "danger",
					loading: X.value,
					onClick: Ie
				}, {
					default: L(() => [...i[16] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [x("p", null, "确认删除分类“" + j(R.name) + "”？有关联公告或子分类的分类无法删除。", 1), Te.value ? (O(), v(M(c), {
					key: 0,
					type: "error",
					closable: !1,
					description: Te.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(M(p), {
				modelValue: Z.value,
				"onUpdate:modelValue": i[11] ||= (e) => Z.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: i[10] ||= (e) => Z.value = !1 }, {
					default: L(() => [...i[17] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: Ne
				}, {
					default: L(() => [...i[18] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-7d81efff"]]), wn = ["aria-busy"], Tn = { class: "article-editor__header" }, En = { class: "article-editor__heading" }, Dn = { class: "article-editor__commands" }, On = {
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
	class: "article-editor__loading"
}, jn = {
	key: 1,
	class: "article-editor__failure"
}, Mn = {
	key: 0,
	class: "article-editor__error"
}, Nn = { class: "article-editor__body" }, Pn = { class: "article-editor__settings" }, Fn = { class: "article-editor__content" }, In = ["aria-invalid", "disabled"], Ln = ["aria-invalid", "disabled"], Rn = {
	class: "announcement-delete-dialog__icon",
	"aria-hidden": "true"
}, zn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(n, { emit: i }) {
		let { hasPermission: a } = V(), { announcementError: s, announcementCategoryLabel: d, deleteAnnouncement: ee, getAnnouncementDetail: te, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = _n(), m = n, g = i, w = A(!0), T = A(!1), E = A(!1), D = A(""), le = A(!1), ue = A(!1), k = A(!1), me = A(!1), he = A(V().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), N = A(), P = A("draft"), F = _(() => a(["cms_announcement:publish"])), I = _(() => !a([`cms_announcement:${m.articleId ? "edit" : "add"}`]) || !F.value && P.value !== "draft"), z = _(() => a(["cms_announcement:delete"]) && (F.value || P.value === "draft"));
		async function B() {
			if (!(!z.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await ee("articles", K.id, K.row_version), Q = JSON.stringify(K), se.success("公告已删除"), g("saved");
				} catch (e) {
					D.value = s(e), me.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let H = _(() => I.value || T.value), U = be(ie, (e) => {
			N.value = e, e.categories.some((e) => e.id === K.category_id && e.parent_id && e.effective_enabled) || (K.category_id = "");
		}), { pending: W, failure: G } = U, K = pe({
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
		}), { editorRoot: q, seoInput: J, fieldRules: Y, fieldErrors: xe, pendingCount: Se, saveError: X, validateSave: Ce, setSaveFailure: we, focusFirstError: Te, focusSeoError: Ee } = je(K, () => N.value?.categories || [], "announcement", le), De = _(() => (N.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: d(N.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Z = _(() => N.value?.categories.find((e) => e.id === K.category_id && e.parent_id == null)), Oe = _({
			get: () => Z.value ? "" : K.category_id,
			set: (e) => {
				K.category_id = e;
			}
		}), Q = "", $;
		function ke(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Ae() {
			U.reset(), $?.abort(), $ = new AbortController();
			let e = $;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (N.value = await ie(e.signal, U.scope(!m.articleId)), m.articleId) {
					let t = await te("articles", m.articleId, e.signal);
					if (N.value = await ie(e.signal, { space_id: String(t.space_id) }), he.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(K, { [e]: t[e] });
					K.category_id = t.category_id || "", K.helpful_enabled = t.helpful_enabled ?? !0;
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) K[e] = t[e] || "";
					K.scheduled_local = t.publish_status === "scheduled" ? ke(t.scheduled_at) : "", P.value = t.publish_status;
				}
				Q = JSON.stringify(K);
			} catch (t) {
				e.signal.aborted || (D.value = s(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Me = () => !w.value && !E.value && Q !== JSON.stringify(K);
		function Ne() {
			Me() ? ue.value = !0 : g("close");
		}
		function Pe() {
			P.value === "draft" ? Ie("draft") : k.value = !0;
		}
		function Fe() {
			k.value = !1, Ie("draft");
		}
		async function Ie(e) {
			if (H.value || w.value || E.value || W.value || G.value || (D.value = "", !await Ce(e))) return;
			let t = K.scheduled_local ? new Date(K.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ae("articles", {
					...K,
					target_space_ids: !K.id && U.enabled ? K.target_space_ids : void 0,
					id: K.id || void 0,
					row_version: K.id ? K.row_version : void 0,
					category_id: K.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Q = JSON.stringify(K), se.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), g("saved");
			} catch (e) {
				we(e);
			} finally {
				T.value = !1;
			}
			Se.value && await Te();
		}
		function Le(e) {
			D.value = s(e);
		}
		let Re = (e) => {
			Me() && (e.preventDefault(), e.returnValue = "");
		};
		return ve(() => !T.value && (!Me() || window.confirm("公告有未保存的修改，确定离开？"))), fe(() => {
			Ae(), window.addEventListener("beforeunload", Re);
		}), de(() => {
			$?.abort(), window.removeEventListener("beforeunload", Re);
		}), (i, a) => (O(), b("section", {
			ref_key: "editorRoot",
			ref: q,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", Tn, [
				C(M(h), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: T.value,
					onClick: Ne
				}, {
					default: L(() => [C(M(e), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", En, [x("h2", null, j(n.articleId ? "编辑公告" : "新增公告"), 1), x("span", null, j(N.value?.source_locale || "zh-CN") + " · " + j(he.value), 1)]),
				x("div", Dn, [
					n.articleId && z.value ? (O(), v(M(h), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value,
						onClick: a[0] ||= (e) => me.value = !0
					}, {
						default: L(() => [...a[27] ||= [S("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(M(h), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => le.value = !0
					}, {
						icon: L(() => [C(M(e), {
							name: "search",
							size: 14
						})]),
						default: L(() => [a[28] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					I.value ? y("", !0) : (O(), v(M(h), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || M(W) || !!M(G),
						onClick: Pe
					}, {
						icon: L(() => [C(M(e), {
							name: "save",
							size: 14
						})]),
						default: L(() => [a[29] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					M(X) ? (O(), b("span", On, j(M(X)), 1)) : y("", !0),
					!I.value && M(Se) ? (O(), b("span", kn, "还有 " + j(M(Se)) + " 项待完善", 1)) : y("", !0),
					!I.value && F.value ? (O(), v(M(h), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || M(W) || !!M(G),
						loading: T.value,
						onClick: a[2] ||= (e) => Ie(K.scheduled_local ? "scheduled" : "published")
					}, {
						icon: L(() => [C(M(e), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: L(() => [S(j(K.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (O(), b("div", An, [C(M(r))])) : E.value ? (O(), b("div", jn, [C(M(c), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(M(h), { onClick: Ae }, {
				default: L(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (O(), b(ce, { key: 2 }, [D.value ? (O(), b("div", Mn, [C(M(c), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Nn, [x("aside", Pn, [C(M(f), {
				model: K,
				rules: M(Y),
				"label-position": "top",
				onSubmit: a[11] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					!m.articleId && M(U).enabled ? (O(), v(ye, {
						key: 0,
						modelValue: K.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => K.target_space_ids = e, M(U).update],
						options: N.value?.cms_create_targets,
						disabled: H.value,
						error: M(G)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : y("", !0),
					C(M(l), {
						label: "公告分类",
						prop: "category_id",
						error: M(xe).category_id,
						required: ""
					}, {
						default: L(() => [C(M(ne), {
							modelValue: Oe.value,
							"onUpdate:modelValue": a[4] ||= (e) => Oe.value = e,
							options: De.value,
							placeholder: Z.value ? "原分类：" + Z.value.name + "（一级）" : "请选择二级分类",
							clearable: "",
							disabled: H.value,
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
					C(M(l), {
						label: "内容来源",
						prop: "content_source",
						error: M(xe).content_source
					}, {
						default: L(() => [C(M(t), {
							modelValue: K.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => K.content_source = e,
							maxlength: 160,
							disabled: H.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "作者署名",
						prop: "author_name",
						error: M(xe).author_name
					}, {
						default: L(() => [C(M(t), {
							modelValue: K.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => K.author_name = e,
							maxlength: 120,
							disabled: H.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "前端排序",
						prop: "sort_order",
						error: M(xe).sort_order
					}, {
						default: L(() => [C(M(re), {
							modelValue: K.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => K.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: H.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[32] ||= x("h3", null, "发布设置", -1),
					C(M(l), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: M(xe).helpful_enabled
					}, {
						default: L(() => [C(Pt, {
							modelValue: K.helpful_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => K.helpful_enabled = e,
							disabled: H.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "启用状态",
						prop: "is_enabled",
						error: M(xe).is_enabled
					}, {
						default: L(() => [C(Pt, {
							modelValue: K.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => K.is_enabled = e,
							disabled: H.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: M(xe).scheduled_local
					}, {
						default: L(() => [C(M(t), {
							modelValue: K.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => K.scheduled_local = e,
							type: "datetime-local",
							disabled: H.value || !F.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", Fn, [C(M(f), {
				model: K,
				rules: M(Y),
				"label-position": "top",
				onSubmit: a[15] ||= _e(() => {}, ["prevent"])
			}, {
				default: L(() => [
					C(M(l), {
						label: "标题",
						prop: "title",
						error: M(xe).title,
						required: ""
					}, {
						default: L(() => [C(M(t), {
							modelValue: K.title,
							"onUpdate:modelValue": a[12] ||= (e) => K.title = e,
							maxlength: 255,
							disabled: H.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "摘要",
						prop: "summary",
						error: M(xe).summary
					}, {
						default: L(() => [R(x("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => K.summary = e,
							"aria-invalid": !!M(xe).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: H.value,
							"aria-label": "公告摘要"
						}, null, 8, In), [[ge, K.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(M(l), {
						label: "正文",
						prop: "body_html",
						error: M(xe).body_html
					}, {
						default: L(() => [C(M(o), {
							modelValue: K.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => K.body_html = e,
							readonly: I.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": L(({ url: e, setUrl: t, setBusy: n }) => [C(u, {
								label: "正文图片",
								"model-value": e,
								upload: M(oe),
								"onUpdate:modelValue": t,
								onBusyChange: n,
								onError: Le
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
			C(M(p), {
				modelValue: le.value,
				"onUpdate:modelValue": a[19] ||= (e) => le.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: L(() => [C(M(h), {
					variant: "primary",
					onClick: a[18] ||= (e) => le.value = !1
				}, {
					default: L(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: L(() => [C(M(f), {
					model: K,
					rules: M(Y),
					"label-position": "top",
					onSubmit: a[17] ||= _e(() => {}, ["prevent"])
				}, {
					default: L(() => [C(M(l), {
						label: "SEO 描述",
						prop: "seo_description",
						error: M(xe).seo_description
					}, {
						default: L(() => [R(x("textarea", {
							ref_key: "seoInput",
							ref: J,
							"onUpdate:modelValue": a[16] ||= (e) => K.seo_description = e,
							"aria-invalid": !!M(xe).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: H.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ln), [[ge, K.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: me.value,
				"onUpdate:modelValue": a[21] ||= (e) => me.value = e,
				title: "确认删除",
				subtitle: `操作对象：${K.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": L(() => [x("span", Rn, [C(M(e), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: L(() => [C(M(h), {
					disabled: T.value,
					onClick: a[20] ||= (e) => me.value = !1
				}, {
					default: L(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "warning",
					loading: T.value,
					onClick: B
				}, {
					default: L(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: L(() => [C(M(c), {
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
			C(M(p), {
				modelValue: ue.value,
				"onUpdate:modelValue": a[24] ||= (e) => ue.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[22] ||= (e) => ue.value = !1 }, {
					default: L(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: a[23] ||= (e) => g("close")
				}, {
					default: L(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(M(p), {
				modelValue: k.value,
				"onUpdate:modelValue": a[26] ||= (e) => k.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: L(() => [C(M(h), { onClick: a[25] ||= (e) => k.value = !1 }, {
					default: L(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(M(h), {
					variant: "primary",
					onClick: Fe
				}, {
					default: L(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, wn));
	}
}), [["__scopeId", "data-v-73c74279"]]), Bn = { class: "announcement-articles" }, Vn = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(t) {
		let { hasPermission: n } = V(), { formatDateTime: r } = V(), { announcementPublishStates: i, announcementCategoryLabel: o, getAnnouncementList: s, getAnnouncementMetadata: c } = _n(), l = A(!1), u = A(), d = (e) => n([`cms_announcement:${e}`]), f = A(), ee = Y(c, (e) => {
			f.value = e;
		}), ne = [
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
				formatter: (e, t) => t.category_path === void 0 ? o(f.value, e) : t.category_path ?? "—"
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
		], p = _(() => [
			...ee.fields,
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
				}, ...(f.value?.categories || []).map((e) => ({
					label: o(f.value, e.id),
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
		]), { proTableBindings: re, reload: ie } = ee.bindTable(oe({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: p,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "publish_range" && t !== "" && t != null)), a = e.publish_range;
				Array.isArray(a) && a.length === 2 && (i.published_from = (/* @__PURE__ */ new Date(`${a[0]}T00:00:00`)).toISOString(), i.published_to = (/* @__PURE__ */ new Date(`${a[1]}T23:59:59.999`)).toISOString());
				let o = await s("articles", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: o.lists,
					total: o.count
				};
			}
		})), ae = ee.loadMetadata;
		function m(e) {
			u.value = e, l.value = !0;
		}
		function se() {
			l.value = !1, ie(), ae();
		}
		return (t, n) => (O(), b("div", Bn, [l.value ? (O(), v(zn, {
			key: 0,
			"article-id": u.value,
			onClose: n[0] ||= (e) => l.value = !1,
			onSaved: se
		}, null, 8, ["article-id"])) : y("", !0), R(C(M(te), D(M(re), {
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
			"cell-cms_source_type": L(({ row: e }) => [C(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": L(() => [d("add") ? (O(), v(M(h), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: L(() => [C(M(e), {
					name: "plus",
					size: 14
				})]),
				default: L(() => [n[2] ||= S("新增公告", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: L(() => [S(j(M(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": L(({ row: e }) => [C(M(a), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: L(() => [S(j(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": L(({ row: e }) => [S(j(M(r)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": L(({ row: t }) => [C(M(h), {
				size: "sm",
				"icon-only": "",
				title: d("edit") ? "编辑公告" : "公告详情",
				"aria-label": d("edit") ? "编辑公告" : "公告详情",
				onClick: (e) => m(t.id)
			}, {
				default: L(() => [C(M(e), {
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
		}, 16), [[F, !l.value]])]));
	}
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function Hn() {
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
function Un() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
var Wn = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, Gn = (e, t) => `${e}:${t}`;
function Kn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[Gn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function qn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [Gn(e.key, t.locale), t.text])));
}
function Jn(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var Yn = (e) => !!e && ["queued", "running"].includes(e.status), Xn = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, Zn = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function Qn(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var $n = ["aria-busy"], er = { class: "translation-toolbar surface" }, tr = { class: "translation-title" }, nr = { class: "translation-title__icon" }, rr = { class: "translation-progress" }, ir = { class: "translation-toolbar__actions" }, ar = { class: "source-language" }, or = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, sr = { key: 0 }, cr = { key: 1 }, lr = ["title"], ur = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, dr = [
	"disabled",
	"title",
	"onClick"
], fr = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, pr = { class: "module-count" }, mr = {
	key: 4,
	class: "translation-workspace surface"
}, hr = {
	key: 5,
	class: "translation-workspace surface"
}, gr = { class: "content-browser" }, _r = { class: "content-browser__header" }, vr = ["aria-busy", "inert"], yr = [
	"aria-current",
	"disabled",
	"onClick"
], br = { class: "content-item__text" }, xr = ["title"], Sr = {
	key: 0,
	class: "region-status"
}, Cr = { class: "content-browser__footer" }, wr = ["aria-busy"], Tr = { class: "translation-editor__header" }, Er = { class: "translation-editor__title" }, Dr = { key: 0 }, Or = ["title"], kr = { class: "source-field" }, Ar = { class: "section-heading" }, jr = [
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
}, Ur = { class: "job-confirm" }, Wr = /*#__PURE__*/ n(/* @__PURE__ */ w({
	__name: "index",
	setup(n) {
		let { cancelTranslationJob: o, createTranslationJob: u, getTranslationDetail: f, getTranslationJob: te, getTranslationList: re, getTranslationMetadata: oe, getTranslationSettings: m, saveTranslations: g, saveTranslationSettings: w, testTranslationConnection: T } = Hn(), { hasPermission: E } = V(), D = A(), k = A(""), pe = A("news:content"), he = A([]), N = A(), P = A(""), F = A("title"), I = A(""), _e = A(""), B = A(1), H = A(0), ye = A({}), be = A(!1), U = A(!1), W = A(!1), G = A(!1), K = A(""), q = A(""), J = A(), Y = A(null), xe = A(!1), Se = A(!1), X = {
			load: () => m(k.value, je.signal),
			save: (e, t) => {
				if (ze.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return w(e, t);
			},
			testConnection: (e, t) => T(e.space_id, e.space_revision, t)
		}, Ce = A(!1), we = A("field"), Te = A([]), Ee = A(""), De = A(!1), Z = A(!1), Oe, Q, $, ke, Ae, je = new AbortController(), Me, Ne = "", Pe = _(() => E(["cms_translation:edit"])), Fe = _(() => E(["cms_translation:config"])), Ie = _(() => E(["cms_translation:translate"])), Le = _(() => (be.value || U.value) && !W.value), Re = _(() => G.value || Se.value || De.value), ze = _(() => Kn(N.value, ye.value).length > 0), Be = _(() => Wn(D.value?.done || 0, D.value?.total || 0)), Ve = _(() => ({
			space_id: k.value,
			module: pe.value.split(":")[0],
			kind: pe.value.endsWith(":category") ? "category" : "content"
		})), He = _(() => D.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), Ue = _(() => D.value?.locales.filter((e) => e.code !== D.value?.source_locale) || []), We = _(() => Ue.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ge = _(() => D.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), Ke = _(() => We.value.filter((e) => $e(String(e.value)))), qe = _(() => D.value?.locales.find((e) => e.code === D.value?.source_locale)?.label || D.value?.source_locale || "简体中文"), Je = _(() => N.value?.fields.find((e) => e.key === F.value)), Ye = _(() => {
			let e = D.value?.modules.find((e) => e.key === pe.value);
			return e?.kind === "category" ? `${D.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Xe = _(() => {
			let e = [];
			for (let t of D.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Ze = _(() => !!k.value && D.value?.space_enabled && !!D.value.target_locales.length && !Yn(Y.value) && !Re.value && !ze.value && !be.value && !U.value), Qe = _(() => Y.value ? Wn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (Y.value?.counts[t] || 0), 0) + (Yn(Y.value) ? 0 : Y.value.counts.failed || 0), Y.value.total) : 0), $e = (e) => D.value?.target_locales.includes(e) ?? !1, et = (e) => D.value?.locales.find((t) => t.code === e), tt = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function nt(e) {
			Re.value || (ze.value ? (Oe = e, Z.value = !0) : e());
		}
		function rt() {
			let e = Oe;
			Oe = void 0, Z.value = !1, ye.value = N.value ? qn(N.value) : {}, e?.();
		}
		function it() {
			Z.value = !1, Oe = void 0, Ae?.(!1), Ae = void 0;
		}
		function at(e) {
			e !== k.value && nt(() => {
				k.value = e, I.value = "", _e.value = "", B.value = 1, Y.value = null, ut();
			});
		}
		function ot(e) {
			e.available && pe.value !== e.key && nt(() => {
				pe.value = e.key, I.value = "", _e.value = "", B.value = 1, ft();
			});
		}
		function st(e) {
			nt(() => {
				B.value = e, ft();
			});
		}
		function ct() {
			nt(() => {
				_e.value = I.value.trim(), B.value = 1, ft();
			});
		}
		function lt(e) {
			e !== P.value && nt(() => {
				pt(e);
			});
		}
		async function ut() {
			ke?.abort();
			let e = ke = new AbortController();
			be.value = !0, K.value = "";
			try {
				let t = await oe(k.value || void 0, e.signal);
				if (e.signal.aborted) return;
				D.value = t, k.value = t.space_id || "", await ft(), bt();
			} catch (t) {
				e.signal.aborted || (K.value = Qn(t));
			} finally {
				e.signal.aborted || (be.value = !1);
			}
		}
		async function dt() {
			let e = k.value;
			if (e) try {
				let t = await oe(e, je.signal);
				e === k.value && (D.value = t);
			} catch {}
		}
		async function ft() {
			Q?.abort(), $?.abort();
			let e = Q = new AbortController();
			if (U.value = !0, W.value = !1, N.value = void 0, P.value = "", ye.value = {}, K.value = "", !k.value) {
				he.value = [], H.value = 0, U.value = !1;
				return;
			}
			let t = { ...Ve.value };
			try {
				let n = await re(t, _e.value, B.value, e.signal);
				if (e.signal.aborted) return;
				he.value = n.lists, H.value = n.count, he.value[0] && await pt(he.value[0].id);
			} catch (t) {
				e.signal.aborted || (he.value = [], H.value = 0, K.value = Qn(t));
			} finally {
				e.signal.aborted || (U.value = !1);
			}
		}
		async function pt(e) {
			$?.abort();
			let t = $ = new AbortController();
			W.value = !0, P.value = e, N.value = void 0, ye.value = {}, K.value = "";
			try {
				let n = await f({ ...Ve.value }, e, t.signal);
				if (t.signal.aborted) return;
				N.value = n, ye.value = qn(n), n.fields.some((e) => e.key === F.value) || (F.value = n.fields[0]?.key || ""), J.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (K.value = Qn(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		async function mt() {
			if (!N.value || !Pe.value || Re.value) return;
			let e = Kn(N.value, ye.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					K.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				G.value = !0, K.value = "";
				try {
					let t = await g({ ...Ve.value }, N.value.id, e);
					N.value = t, ye.value = qn(t);
					let n = he.value.findIndex((e) => e.id === t.id);
					n >= 0 && (he.value[n] = t), se.success("翻译已保存"), dt();
				} catch (e) {
					K.value = Qn(e);
				} finally {
					G.value = !1;
				}
			}
		}
		async function ht(e) {
			q.value = e, await le();
			let t = J.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function gt() {
			Fe.value && k.value && !ze.value ? xe.value = !0 : ze.value && se.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function _t(e) {
			we.value = e, Te.value = [...D.value?.target_locales || []], Ee.value = "", Ne = Un(), Ce.value = !0;
		}
		async function vt() {
			if (!(!Te.value.length || De.value)) {
				De.value = !0, Ee.value = "";
				try {
					let e = await u({ ...Ve.value }, {
						request_key: Ne,
						target_locales: Te.value,
						...we.value === "field" ? {
							id: P.value,
							field_name: F.value
						} : { keyword: _e.value }
					});
					Y.value = e.job, Ce.value = !1, se.success("翻译任务已提交"), yt();
				} catch (e) {
					Ee.value = Qn(e);
				} finally {
					De.value = !1;
				}
			}
		}
		function yt() {
			clearTimeout(Me), Yn(Y.value) && (Me = setTimeout(() => {
				bt();
			}, 3e3));
		}
		async function bt() {
			let e = k.value;
			if (!e || je.signal.aborted) return;
			let t = Yn(Y.value);
			try {
				let n = await te(e, je.signal);
				if (e !== k.value) return;
				Y.value = n.job, t && !Yn(Y.value) && (await dt(), !ze.value && !Re.value && P.value && await pt(P.value));
			} catch {}
			yt();
		}
		async function xt() {
			if (Y.value) try {
				let e = await o(k.value, Y.value.id);
				Y.value = e.job, clearTimeout(Me), dt();
			} catch (e) {
				K.value = Qn(e);
			}
		}
		function St(e) {
			(ze.value || Re.value) && (e.preventDefault(), e.returnValue = "");
		}
		return ve(() => !ze.value && !Re.value || !Re.value && new Promise((e) => {
			Ae?.(!1), Ae = e, Oe = () => {
				Ae = void 0, e(!0);
			}, Z.value = !0;
		})), fe(() => {
			window.addEventListener("beforeunload", St), ut();
		}), de(() => {
			Ae?.(!1), je.abort(), Q?.abort(), $?.abort(), ke?.abort(), clearTimeout(Me), window.removeEventListener("beforeunload", St);
		}), (n, o) => (O(), b("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": be.value
		}, [
			x("header", er, [x("div", tr, [x("span", nr, [C(M(e), {
				name: "globe",
				size: 21
			})]), x("div", null, [o[15] ||= x("h1", null, "语言翻译管理", -1), x("div", rr, [
				x("strong", null, j(Be.value) + "%", 1),
				C(M(d), {
					percentage: Be.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				x("span", null, j(D.value?.done.toLocaleString() || 0) + " / " + j(D.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), x("div", ir, [
				C(M(ne), {
					"model-value": k.value,
					options: He.value,
					size: "sm",
					disabled: be.value || Re.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": o[0] ||= (e) => at(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				x("span", ar, [o[16] ||= S("内容源语言 ", -1), x("b", null, j(qe.value), 1)]),
				Fe.value ? (O(), v(M(ie), {
					key: 0,
					disabled: !k.value || Re.value,
					onClick: gt
				}, null, 8, ["disabled"])) : y("", !0),
				Ie.value ? (O(), v(M(h), {
					key: 1,
					size: "sm",
					disabled: !Ze.value,
					onClick: o[1] ||= (e) => _t("batch")
				}, {
					icon: L(() => [C(M(e), {
						name: "rocket",
						size: 14
					})]),
					default: L(() => [o[17] ||= S("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Ie.value ? (O(), v(M(h), {
					key: 2,
					size: "sm",
					disabled: !Ze.value || !N.value || !Je.value?.translatable,
					onClick: o[2] ||= (e) => _t("field")
				}, {
					icon: L(() => [C(M(e), {
						name: "globe",
						size: 14
					})]),
					default: L(() => [o[18] ||= S("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Pe.value ? (O(), v(M(h), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: G.value,
					disabled: !ze.value || Re.value || !D.value?.space_enabled,
					onClick: mt
				}, {
					icon: L(() => [C(M(e), {
						name: "save",
						size: 14
					})]),
					default: L(() => [o[19] ||= S("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : y("", !0)
			])]),
			K.value ? (O(), v(M(c), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: o[3] ||= (e) => K.value = ""
			}, {
				default: L(() => [S(j(K.value), 1)]),
				_: 1
			})) : y("", !0),
			D.value && !D.value.space_enabled && k.value ? (O(), v(M(c), {
				key: 1,
				type: "warning"
			}, {
				default: L(() => [...o[20] ||= [S("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			D.value && !D.value.target_locales.length && k.value ? (O(), v(M(c), {
				key: 2,
				type: "info"
			}, {
				default: L(() => [...o[21] ||= [S("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			Y.value ? (O(), b("div", or, [
				C(M(e), {
					name: M(Yn)(Y.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				x("strong", null, j(M(Xn)[Y.value.status] || Y.value.status), 1),
				x("span", null, "任务 #" + j(Y.value.id), 1),
				C(M(d), {
					percentage: Qe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				x("span", null, [
					S(j(Y.value.counts.succeeded || 0) + " / " + j(Y.value.total) + " 已完成", 1),
					Y.value.counts.failed ? (O(), b("span", sr, " · " + j(Y.value.counts.failed) + " 失败", 1)) : y("", !0),
					Y.value.counts.skipped ? (O(), b("span", cr, " · " + j(Y.value.counts.skipped) + " 冲突跳过", 1)) : y("", !0)
				]),
				M(Yn)(Y.value) && Ie.value ? (O(), v(M(h), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Re.value,
					onClick: xt
				}, {
					default: L(() => [...o[22] ||= [S("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (O(), v(M(h), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: o[4] ||= (e) => Y.value = null
				}, {
					default: L(() => [...o[23] ||= [S("收起", -1)]]),
					_: 1
				})),
				Y.value.errors.length ? (O(), b("span", {
					key: 2,
					class: "translation-job__error",
					title: Y.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, j(Y.value.errors[0].error_code) + "（可重新提交补翻）", 9, lr)) : y("", !0)
			])) : y("", !0),
			x("div", ur, [(O(!0), b(ce, null, me(Ue.value, (e) => (O(), b("button", {
				key: e.code,
				type: "button",
				class: ue(["language-card", {
					"is-active": q.value === e.code,
					"is-disabled": !$e(e.code)
				}]),
				disabled: !$e(e.code),
				title: $e(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => ht(e.code)
			}, [
				x("span", null, j(e.flag), 1),
				x("span", null, j(e.label), 1),
				x("strong", null, j($e(e.code) ? M(Wn)(e.done, e.total) + "%" : "未启用"), 1),
				C(M(d), {
					percentage: M(Wn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, dr))), 128))]),
			x("nav", fr, [(O(!0), b(ce, null, me(Xe.value, (t) => (O(), b("div", {
				key: t[0].module,
				class: "module-group"
			}, [(O(!0), b(ce, null, me(t, (t) => (O(), v(M(h), {
				key: t.key,
				variant: pe.value === t.key ? "primary" : "text",
				plain: pe.value === t.key,
				size: "sm",
				disabled: !t.available || Re.value,
				title: t.reason,
				"aria-pressed": pe.value === t.key,
				onClick: (e) => ot(t)
			}, {
				default: L(() => [
					t.kind === "category" ? y("", !0) : (O(), v(M(e), {
						key: 0,
						name: tt(t.module),
						size: 14
					}, null, 8, ["name"])),
					S(j(t.label), 1),
					x("span", pr, j(t.count), 1)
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
			be.value && !D.value ? (O(), b("main", mr, [C(M(r))])) : (O(), b("main", hr, [x("aside", gr, [
				x("div", _r, [x("div", null, [x("strong", null, j(Ye.value), 1), x("span", null, j(H.value) + " 条" + j(Ve.value.kind === "category" ? "分类" : "内容"), 1)]), C(M(t), {
					modelValue: I.value,
					"onUpdate:modelValue": o[5] ||= (e) => I.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: z(ct, ["enter"])
				}, {
					prefix: L(() => [C(M(e), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				x("div", {
					class: "content-browser__list",
					"aria-busy": Le.value,
					inert: W.value && U.value || void 0
				}, [Le.value ? (O(), v(M(r), { key: 0 })) : (O(), b(ce, { key: 1 }, [(O(!0), b(ce, null, me(he.value, (e) => (O(), b("button", {
					key: e.id,
					type: "button",
					class: ue(["content-item", { "is-selected": P.value === e.id }]),
					"aria-current": P.value === e.id ? "true" : void 0,
					disabled: Re.value,
					onClick: (t) => lt(e.id)
				}, [x("span", br, [x("strong", { title: e.title }, j(e.title), 9, xr), x("small", null, j(M(Zn)[e.publish_status || ""] || "分类") + " · " + j(e.done) + "/" + j(e.total), 1)]), C(M(d), {
					type: "circle",
					percentage: M(Wn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, yr))), 128)), he.value.length ? y("", !0) : (O(), b("p", Sr, j(_e.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, vr),
				x("footer", Cr, [
					C(M(h), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: B.value <= 1 || U.value || Re.value,
						onClick: o[6] ||= (e) => st(B.value - 1)
					}, {
						default: L(() => [C(M(e), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					x("span", null, j(B.value) + " / " + j(Math.max(1, Math.ceil(H.value / 30))), 1),
					C(M(h), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: B.value * 30 >= H.value || U.value || Re.value,
						onClick: o[7] ||= (e) => st(B.value + 1)
					}, {
						default: L(() => [C(M(e), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), x("section", {
				class: "translation-editor",
				"aria-busy": W.value
			}, [W.value ? (O(), v(M(r), { key: 0 })) : N.value ? (O(), b(ce, { key: 1 }, [x("header", Tr, [x("div", Er, [x("span", null, [S(j(Ye.value) + " ", 1), ze.value ? (O(), b("em", Dr, "有未保存修改")) : y("", !0)]), x("h2", { title: N.value.title }, j(N.value.title), 9, Or)]), C(M(ae), {
				modelValue: F.value,
				"onUpdate:modelValue": o[8] ||= (e) => F.value = e
			}, {
				default: L(() => [(O(!0), b(ce, null, me(N.value.fields, (e) => (O(), v(M(s), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? M(Jn)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Je.value ? (O(), b("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: J
			}, [
				x("section", kr, [x("div", Ar, [x("strong", null, [S(j(qe.value) + " ", 1), C(M(a), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: L(() => [...o[24] ||= [S("内容源语言", -1)]]),
					_: 1
				})]), o[25] ||= x("span", null, "只读原文", -1)]), x("textarea", {
					value: Je.value.source,
					readonly: "",
					rows: Je.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Je.value.label}`
				}, null, 8, jr)]),
				x("div", Mr, [o[26] ||= x("strong", null, "目标语言", -1), x("span", null, j(N.value.fields.find((e) => e.key === F.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Je.value.translatable ? Je.value.translations.length ? (O(), b("div", {
					key: 2,
					class: ue(["target-grid", { "is-body": F.value === "body_html" }])
				}, [(O(!0), b(ce, null, me(Je.value.translations, (e) => (O(), b("div", {
					key: e.locale,
					class: ue(["target-field", { "is-focused": q.value === e.locale }]),
					"data-locale": e.locale
				}, [
					x("div", Ir, [x("label", { for: `translation-${F.value}-${e.locale}` }, [S(j(et(e.locale)?.native || e.locale) + " ", 1), x("small", null, j(e.locale), 1)], 8, Lr), e.status === "stale" ? (O(), b("span", Rr, "原文已更新")) : e.status === "ready" ? (O(), b("span", zr, j(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : y("", !0)]),
					R(x("textarea", {
						id: `translation-${F.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => ye.value[M(Gn)(F.value, e.locale)] = t,
						class: "translation-textarea",
						rows: F.value === "body_html" ? 10 : 2,
						maxlength: Je.value.max_length,
						disabled: !Pe.value || !D.value?.space_enabled || Re.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${et(e.locale)?.native || e.locale}翻译${F.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Br), [[ge, ye.value[M(Gn)(F.value, e.locale)]]]),
					x("div", Vr, j((ye.value[M(Gn)(F.value, e.locale)] || "").length.toLocaleString()) + " / " + j(Je.value.max_length.toLocaleString()), 1)
				], 10, Fr))), 128))], 2)) : (O(), b("div", Pr, " 请先在“翻译配置”中启用目标语言。 ")) : (O(), b("div", Nr, [C(M(e), {
					name: "info",
					size: 18
				}), o[27] ||= S("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : y("", !0)], 64)) : Le.value ? y("", !0) : (O(), b("div", Hr, [C(M(ee), { description: K.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), K.value ? (O(), v(M(h), {
				key: 0,
				size: "sm",
				onClick: ut
			}, {
				default: L(() => [...o[28] ||= [S("重新加载", -1)]]),
				_: 1
			})) : y("", !0)]))], 8, wr)])),
			C(M(i), {
				modelValue: xe.value,
				"onUpdate:modelValue": o[9] ||= (e) => xe.value = e,
				actions: X,
				locales: Ge.value,
				onBusy: o[10] ||= (e) => Se.value = e,
				onSaved: ut
			}, null, 8, ["modelValue", "locales"]),
			C(M(p), {
				modelValue: Ce.value,
				"onUpdate:modelValue": o[13] ||= (e) => Ce.value = e,
				title: we.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !De.value
			}, {
				footer: L(() => [C(M(h), {
					size: "sm",
					disabled: De.value,
					onClick: o[12] ||= (e) => Ce.value = !1
				}, {
					default: L(() => [...o[30] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(M(h), {
					variant: "primary",
					size: "sm",
					loading: De.value,
					disabled: !Te.value.length,
					onClick: vt
				}, {
					default: L(() => [...o[31] ||= [S("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: L(() => [x("div", Ur, [
					x("p", null, j(we.value === "field" ? `当前内容的「${Je.value?.label}」` : `当前空间「${Ye.value}」${_e.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					C(M(l), { label: "目标语言" }, {
						default: L(() => [C(M(ne), {
							modelValue: Te.value,
							"onUpdate:modelValue": o[11] ||= (e) => Te.value = e,
							options: Ke.value,
							multiple: "",
							filterable: "",
							"max-tag-count": 5,
							disabled: De.value
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}),
					C(M(c), { type: "warning" }, {
						default: L(() => [...o[29] ||= [S("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					Ee.value ? (O(), v(M(c), {
						key: 0,
						type: "error"
					}, {
						default: L(() => [S(j(Ee.value), 1)]),
						_: 1
					})) : y("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			C(M(p), {
				modelValue: Z.value,
				"onUpdate:modelValue": o[14] ||= (e) => Z.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: it
			}, {
				footer: L(() => [C(M(h), {
					size: "sm",
					onClick: it
				}, {
					default: L(() => [...o[32] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(M(h), {
					size: "sm",
					variant: "warning",
					onClick: rt
				}, {
					default: L(() => [...o[33] ||= [S("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, $n));
	}
}), [["__scopeId", "data-v-867a05fc"]]), Gr = {
	key: 0,
	class: "mm-cms-site"
}, Kr = ["disabled"], qr = ["value"], Jr = {
	key: 1,
	role: "alert"
}, Yr = {
	key: 2,
	class: "mm-cms-page__loading",
	"aria-busy": "true"
}, Xr = { key: 3 }, Zr = ["disabled"], Qr = /*#__PURE__*/ n(/* @__PURE__ */ w({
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
			"news/categories": Oe,
			"news/list": Ye,
			"academy/categories": nt,
			"academy/courses": Et,
			"help/categories": Bt,
			"help/articles": sn,
			"feedback/list": gn,
			"announcement/categories": Cn,
			"announcement/list": Vn,
			"localization/translations": Wr
		}, i = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, a = A(!1), o = A(0), s = A([]), c = A(""), l = A(""), u = A(t.runtime.mode === "white_label" && !i), d = A(!1), f = _(() => s.value.find((e) => e.site_id === c.value)), ee = _(() => n[t.page]), te = _(() => t.runtime.hasPermission([
			"cms_news:add",
			"cms_academy:add",
			"cms_help:add",
			"cms_announcement:add"
		])), ne = new AbortController(), p = !0, re = !1;
		function ie(e) {
			re = !0;
			try {
				s.value = e.sites, c.value = e.site_id ?? "", a.value = !0;
			} finally {
				re = !1;
			}
		}
		let ae = H(t.runtime, ie);
		I(c, () => {
			!i || re || (ae.invalidate(), ae = H(t.runtime, ie, f.value?.space_id ?? null), o.value++);
		}, { flush: "sync" });
		function oe(e, n) {
			if (!p || t.runtime.mode === "white_label" && f.value?.space_id !== n) throw Error("站点已切换，请重新操作");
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
		k(B, {
			get mode() {
				return t.runtime.mode;
			},
			hasPermission: (e) => t.runtime.hasPermission(e),
			formatDateTime: (e) => t.runtime.formatDateTime(e),
			registerBeforeLeave: (e) => t.runtime.registerBeforeLeave?.(e),
			get request() {
				if (i) return ae.request;
				let e = f.value?.space_id;
				return {
					get: (n, r) => t.runtime.request.get(oe(n, e), r),
					post: (n, r) => t.runtime.request.post(oe(n, e), r)
				};
			}
		});
		async function m() {
			let e = await t.runtime.request.get({
				url: "/cms/sites",
				signal: ne.signal
			});
			ne.signal.aborted || (s.value = e.sites, s.value.some((e) => e.site_id === c.value) || (c.value = s.value[0]?.site_id ?? ""));
		}
		async function se() {
			if (!f.value || d.value) return;
			let e = o.value;
			d.value = !0;
			try {
				let n = await t.runtime.request.post({
					url: "/cms/initialize",
					params: { site_id: f.value.site_id }
				}, { isOpenRetry: !1 });
				if (!p || i && e !== o.value) return;
				if (i) {
					if (!n.cms_context) throw Error("初始化接口未返回站点信息");
					ae.invalidate(), ae = H(t.runtime, ie, n.cms_context.space_id), ie(n.cms_context), o.value++;
				} else await m();
			} catch (e) {
				l.value = e instanceof Error ? e.message : "初始化失败";
			} finally {
				d.value = !1;
			}
		}
		return fe(async () => {
			if (t.runtime.mode === "white_label" && !i) try {
				await m();
			} catch {
				ne.signal.aborted || (l.value = "加载站点失败，请刷新重试");
			} finally {
				u.value = !1;
			}
		}), de(() => {
			p = !1, ae.invalidate(), ne.abort();
		}), (t, n) => (O(), b("section", { class: ue(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!M(i) || a.value) ? (O(), b("header", Gr, [x("label", null, [n[1] ||= S("内容站点 ", -1), R(x("select", {
			"onUpdate:modelValue": n[0] ||= (e) => c.value = e,
			disabled: u.value
		}, [(O(!0), b(ce, null, me(s.value, (e) => (O(), b("option", {
			key: e.site_id,
			value: e.site_id
		}, j(e.label), 9, qr))), 128))], 8, Kr), [[P, c.value]])]), n[2] ||= x("span", null, "各站点内容独立管理", -1)])) : y("", !0), l.value ? (O(), b("p", Jr, j(l.value), 1)) : u.value ? (O(), b("div", Yr, [C(M(r))])) : e.runtime.mode === "white_label" && (!M(i) || a.value) && !f.value?.space_id ? (O(), b("div", Xr, [x("p", null, j(f.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), f.value && te.value ? (O(), b("button", {
			key: 0,
			type: "button",
			disabled: d.value,
			onClick: se
		}, "初始化空内容空间", 8, Zr)) : y("", !0)])) : (O(), v(he(ee.value), { key: `${e.page}:${e.identityKey}:${M(i) ? o.value : f.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-3a11d0b7"]]);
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
export { Qr as MmCmsPage, u as MmMediaUpload, $r as cmsPermissionItems, ei as cmsPermissionSubmission, g as createMediaUploader };

//# sourceMappingURL=cms.js.map