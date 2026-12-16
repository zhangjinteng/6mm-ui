import { Ai as e, Di as t, Fi as n, Gi as r, I as i, Ki as a, Ln as o, Oi as s, R as c, Rn as l, Ur as ee, Yi as u, ai as te, ga as d, ki as ne, qi as re, qr as ie, ur as ae, xa as oe, y as f, ya as p } from "./src-A8MPBVPl.js";
import { a as m, i as h, n as g } from "./Loading-DsPriS-4.js";
import { Fragment as _, computed as v, createBlock as y, createCommentVNode as b, createElementBlock as x, createElementVNode as S, createTextVNode as C, createVNode as w, defineComponent as T, inject as E, mergeModels as D, mergeProps as O, nextTick as k, normalizeClass as se, onBeforeUnmount as ce, onMounted as le, openBlock as A, provide as j, reactive as ue, ref as M, renderList as de, resolveDynamicComponent as fe, toDisplayString as N, unref as P, useModel as F, vModelRadio as I, vModelSelect as L, vModelText as pe, vShow as R, watch as z, withCtx as B, withDirectives as V, withKeys as me, withModifiers as he } from "vue";
//#region src/cms/runtime.ts
var H = Symbol("MmCms");
function U() {
	let e = E(H);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function ge(e) {
	U().registerBeforeLeave?.(e);
}
//#endregion
//#region src/cms/site-transport.ts
function W(e, t, n) {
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
var _e = /* @__PURE__ */ T({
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
		return (t, r) => (A(), y(P(o), {
			label: "白标站点",
			error: e.error
		}, {
			default: B(() => [w(P(re), {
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
function ve(e, t) {
	let n = U().mode === "platform", r = M(!1), i = M(""), a;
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
	return ce(o), {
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
var G = ["aria-expanded", "aria-label"], K = {
	key: 1,
	class: "spacer",
	"aria-hidden": "true"
}, q = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(e) {
		return (t, n) => (A(), x("div", { class: se(["category-name", { child: e.child }]) }, [e.branch ? (A(), x("button", {
			key: 0,
			type: "button",
			"aria-expanded": e.expanded,
			"aria-label": (e.expanded ? "收起" : "展开") + e.name,
			onClick: n[0] ||= he((e) => t.$emit("toggle"), ["stop"])
		}, [w(P(g), {
			name: e.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, G)) : (A(), x("span", K)), S("span", null, N(e.name), 1)], 2));
	}
}), [["__scopeId", "data-v-dd16b37d"]]);
//#endregion
//#region src/cms/views/content/categoryTree.ts
async function J(e, t) {
	t.throwIfAborted();
	let n = await e();
	return t.throwIfAborted(), {
		rows: n.lists,
		total: n.count
	};
}
function Y(e) {
	let t = M(/* @__PURE__ */ new Set()), n = v(() => {
		let t = [], n = /* @__PURE__ */ new Map(), r = new Set(e.value.map((e) => e.id));
		for (let i of e.value) {
			let e = String(i.parent_id ?? "");
			!e || !r.has(e) ? t.push(i) : (n.has(e) || n.set(e, []), n.get(e).push(i));
		}
		return {
			roots: t,
			children: n
		};
	}), r = v(() => n.value.roots.flatMap((e) => [e, ...t.value.has(e.id) ? n.value.children.get(e.id) ?? [] : []])), i = v(() => n.value.children.size > 0 && [...n.value.children.keys()].every((e) => t.value.has(e)));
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
function X() {
	return U().mode === "white_label" ? [] : [{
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
function ye(e, t) {
	let n = U().mode === "platform", r = ue(n ? [{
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
		return z(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), z([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), ee(), k(() => {
				!o && !c(a, s(t.value)) && te();
			});
		}), {
			...e,
			query: te,
			reset: d,
			proTableBindings: v(() => ({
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
var be = /* @__PURE__ */ T({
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
		}, i = v(() => t.sourceType === "platform" ? t.platformLabel : t.sourceType ? n[t.sourceType] : "-"), a = v(() => t.sourceType ? r[t.sourceType] : "default");
		return (e, t) => (A(), y(P(oe), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: B(() => [C(N(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function Z() {
	let e = U().request, t = "/cms/news", n = (n, r = {}) => e.get({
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
var xe = ["aria-checked", "disabled"], Se = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (A(), x("button", {
			type: "button",
			role: "switch",
			class: se(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= S("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [S("span")], -1), S("span", null, N(e.modelValue ? "已启用" : "已停用"), 1)], 10, xe));
	}
}), [["__scopeId", "data-v-8b527db1"]]), Ce = { class: "news-categories" }, we = ["aria-busy"], Te = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Q = { class: "taxonomy-editor__field" }, Ee = { class: "taxonomy-editor__row" }, $ = "分类", De = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { newsError: t, deleteNews: r, getNewsMetadata: i, getNewsList: a, getNewsDetail: s, saveNews: c } = Z(), { hasPermission: ie, mode: ae } = U(), { formatDateTime: f } = U(), h = (e) => ie([`cms_news_category:${e}`]), _ = M(), T = M(), E = ye(i, (e) => {
			_.value = e;
		}), D = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...X(),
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
				formatter: (e) => _.value?.categories.find((t) => t.id === e)?.name || "一级分类"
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
				formatter: f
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
			...E.fields,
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
		], se = "", { proTableBindings: le, rows: j, reload: de, currentPage: fe, filters: F, query: I } = E.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: k,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				se = String(e.is_enabled ?? "");
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await J(() => a("categories", {
					...o,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(s.total / n));
				return t > c && (fe.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (pe.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		}));
		ae === "white_label" && z(() => F.value.is_enabled, (e) => {
			String(e ?? "") !== se && I();
		});
		let { visibleRows: L, expanded: pe, groups: R, allExpanded: V, toggle: me, toggleAll: H } = Y(j), ge = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), W = ue(ge()), G = ve(i, (e) => {
			T.value = e, e.categories.some((e) => e.id === W.parent_id && !e.parent_id) || (W.parent_id = "");
		}), { pending: K, failure: xe } = G, De = M(!1), Oe = M(!1), ke = M(!1), Ae = M(!1), je = M(!1), Me = M(""), Ne = M(!1), Pe = M(""), Fe = M(!1), Ie = v(() => !h(W.id ? "edit" : "add")), Le = v(() => ke.value || Ae.value), Re = "", ze;
		async function Be(e) {
			G.reset(), ze?.abort(), ze = new AbortController();
			let n = ze;
			Object.assign(W, ge(), { id: e || "" }), Pe.value = "", je.value = !1, Me.value = "", Ne.value = !1, De.value = !0, Oe.value = !0, Re = JSON.stringify(W);
			try {
				if (T.value = await i(n.signal, G.scope(!e)), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (T.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Object.assign(W, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				}), Re = JSON.stringify(W);
			} catch (e) {
				n.signal.aborted || (Ne.value = !0, Pe.value = t(e));
			} finally {
				n.signal.aborted || (Oe.value = !1);
			}
		}
		function Ve() {
			return Le.value ? !1 : !Oe.value && !Ne.value && JSON.stringify(W) !== Re ? (Fe.value = !0, !1) : (ze?.abort(), !0);
		}
		function He() {
			Le.value || (ze?.abort(), De.value = !1);
		}
		function Ue() {
			Fe.value = !1, De.value = !1;
		}
		async function We() {
			if (!(Ie.value || Le.value || Oe.value || Ne.value || K.value || xe.value)) {
				if (!W.name.trim() || W.sort_order === null) {
					Pe.value = "请填写分类名称和排序";
					return;
				}
				ke.value = !0, Pe.value = "";
				try {
					await c("categories", {
						target_space_ids: !W.id && G.enabled ? W.target_space_ids : void 0,
						name: W.name,
						parent_id: W.parent_id || null,
						sort_order: W.sort_order,
						is_enabled: W.is_enabled,
						id: W.id || void 0,
						row_version: W.id ? W.row_version : void 0
					}), De.value = !1, d.success("保存成功"), await Promise.all([de(), Je()]);
				} catch (e) {
					Pe.value = t(e);
				} finally {
					ke.value = !1;
				}
			}
		}
		function Ge() {
			!W.id || !h("delete") || Le.value || Oe.value || Ne.value || (Me.value = "", je.value = !0);
		}
		async function Ke() {
			if (!(!je.value || !W.id || !h("delete") || Le.value || Oe.value || Ne.value)) {
				Ae.value = !0, Me.value = "";
				try {
					await r("categories", W.id, W.row_version), je.value = !1, De.value = !1, d.success("分类已删除"), await Promise.all([de(), Je()]);
				} catch (e) {
					Me.value = t(e);
				} finally {
					Ae.value = !1;
				}
			}
		}
		let qe = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(T.value?.categories || []).filter((e) => !e.parent_id && e.id !== W.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Je = E.loadMetadata;
		return ce(() => {
			ze?.abort();
		}), (e, t) => (A(), x("div", Ce, [
			w(P(ee), O(P(le), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${$}管理`,
				data: P(L)
			}), {
				"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": B(() => [h("add") ? (A(), y(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Be()
				}, {
					icon: B(() => [w(P(g), {
						name: "plus",
						size: 14
					})]),
					default: B(() => [C("新增" + N($))]),
					_: 1
				})) : b("", !0), w(P(p), {
					size: "sm",
					disabled: !P(R).children.size,
					onClick: P(H)
				}, {
					icon: B(() => [w(P(g), {
						name: P(V) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: B(() => [C(" " + N(P(V) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": B(({ row: e }) => [w(q, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(R).children.has(e.id),
					expanded: P(pe).has(e.id),
					onToggle: (t) => P(me)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": B(({ row: e }) => [w(P(p), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${$}` : `${$}详情`,
					"aria-label": `编辑${$}`,
					onClick: (t) => Be(e.id)
				}, {
					default: B(() => [w(P(g), {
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
			}, 16, ["aria-label", "data"]),
			w(P(u), {
				modelValue: De.value,
				"onUpdate:modelValue": t[6] ||= (e) => De.value = e,
				title: `${W.id ? "编辑" : "新增"}新闻${$}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ve
			}, {
				footer: B(() => [
					W.id && h("delete") ? (A(), y(P(p), {
						key: 0,
						variant: "danger",
						disabled: Oe.value || Ne.value || Le.value,
						onClick: Ge
					}, {
						icon: B(() => [w(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: B(() => [t[12] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						disabled: Le.value,
						onClick: He
					}, {
						default: B(() => [...t[13] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ie.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						variant: "primary",
						loading: ke.value,
						disabled: Oe.value || Ne.value || Ae.value || P(K) || !!P(xe),
						onClick: We
					}, {
						default: B(() => [C("保存" + N($))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: B(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": Oe.value
				}, [
					Oe.value ? (A(), x("div", Te, [w(P(g), {
						name: "loader-circle",
						class: "news-spin",
						size: 24
					}), S("span", null, "正在读取" + N($) + "...")])) : b("", !0),
					Pe.value ? (A(), y(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Pe.value
					}, null, 8, ["description"])) : b("", !0),
					!Oe.value && !Ne.value ? (A(), y(P(l), {
						key: 2,
						model: W,
						"label-position": "top",
						onSubmit: he(We, ["prevent"])
					}, {
						default: B(() => [
							!W.id && P(G).enabled ? (A(), y(_e, {
								key: 0,
								modelValue: W.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => W.target_space_ids = e, P(G).update],
								options: T.value?.cms_create_targets,
								disabled: Le.value || Ie.value,
								error: P(xe)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							W.id ? (A(), y(P(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: B(() => [w(P(m), {
									"model-value": W.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(P(o), {
								label: `${$}名称`,
								required: ""
							}, {
								default: B(() => [w(P(m), {
									modelValue: W.name,
									"onUpdate:modelValue": t[2] ||= (e) => W.name = e,
									maxlength: 120,
									disabled: Ie.value || Le.value,
									"aria-label": `${$}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(P(o), { label: "父分类" }, {
								default: B(() => [S("div", Q, [w(P(re), {
									modelValue: W.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => W.parent_id = e,
									options: qe.value,
									disabled: Ie.value || Le.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[11] ||= S("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							S("div", Ee, [w(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: B(() => [w(P(ne), {
									modelValue: W.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => W.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ie.value || Le.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(P(o), { label: "启用状态" }, {
								default: B(() => [w(Se, {
									modelValue: W.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => W.is_enabled = e,
									disabled: Ie.value || Le.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, we)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(P(u), {
				modelValue: je.value,
				"onUpdate:modelValue": t[8] ||= (e) => je.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Ae.value
			}, {
				footer: B(() => [w(P(p), {
					disabled: Ae.value,
					onClick: t[7] ||= (e) => je.value = !1
				}, {
					default: B(() => [...t[14] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "danger",
					loading: Ae.value,
					onClick: Ke
				}, {
					default: B(() => [...t[15] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [S("p", null, "确认删除分类“" + N(W.name) + "”？有关联新闻或子分类的分类无法删除。", 1), Me.value ? (A(), y(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Me.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(P(u), {
				modelValue: Fe.value,
				"onUpdate:modelValue": t[10] ||= (e) => Fe.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: t[9] ||= (e) => Fe.value = !1 }, {
					default: B(() => [...t[16] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Ue
				}, {
					default: B(() => [...t[17] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-f2510cb1"]]), Oe = {
	news: "新闻",
	help: "文章",
	announcement: "公告"
}, ke = [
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
function Ae(e, t, n, r, i = Date.now()) {
	let a = {}, o = Oe[n];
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
function je(e, t) {
	let n = {}, r = [], i = Oe[t], a = {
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
			let i = ke.includes(s) ? s : e === t ? a[o] : void 0;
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
function Me(e, t, n, r) {
	let i = M(), a = M(), o = M(null), s = M(Date.now()), c = ue({}), l = M(""), ee = Object.fromEntries(ke.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), u = v(() => o.value ? Ae(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), te = v(() => ({
		...c,
		...u.value
	})), d = v(() => Object.keys(te.value).length);
	for (let t of ke) z(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function ne() {
		te.value.seo_description && a.value?.focus();
	}
	async function re() {
		await k();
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
		for (let e of ke) delete c[e];
		return d.value ? (await re(), !1) : !0;
	}
	function ae(e) {
		let t = je(e, n);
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
var Ne = ["aria-busy"], Pe = { class: "article-editor__header" }, Fe = { class: "article-editor__heading" }, Ie = { class: "article-editor__commands" }, Le = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Re = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, ze = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Be = {
	key: 1,
	class: "article-editor__failure"
}, Ve = {
	key: 0,
	class: "article-editor__error"
}, He = { class: "article-editor__body" }, Ue = { class: "article-editor__settings" }, We = { class: "article-editor__content" }, Ge = ["aria-invalid", "disabled"], Ke = ["aria-invalid", "disabled"], qe = {
	class: "news-delete-dialog__icon",
	"aria-hidden": "true"
}, Je = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { newsError: a, newsCategoryLabel: s, deleteNews: c, getNewsDetail: ee, getNewsMetadata: te, saveNews: ie, uploadNewsCover: ae } = Z(), { hasPermission: oe } = U(), f = t, h = r, T = M(!0), E = M(!1), D = M(!1), O = M(""), k = M(!1), se = M(!1), j = M(!1), de = M(!1), fe = M(U().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = M(), I = M("draft"), L = M(!1), R = v(() => oe(["cms_news:publish"])), z = v(() => !oe([`cms_news:${f.articleId ? "edit" : "add"}`]) || !R.value && I.value !== "draft"), me = v(() => oe(["cms_news:delete"]) && (R.value || I.value === "draft"));
		async function H() {
			if (!(!me.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await c("articles", J.id, J.row_version), ke = JSON.stringify(J), d.success("新闻已删除"), h("saved");
				} catch (e) {
					O.value = a(e), de.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let W = v(() => z.value || E.value), G = ve(te, (e) => {
			F.value = e, e.categories.some((e) => e.id === J.category_id && e.parent_id && e.effective_enabled) || (J.category_id = "");
		}), { pending: K, failure: q } = G, J = ue({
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
		}), { editorRoot: Y, seoInput: X, fieldRules: ye, fieldErrors: be, pendingCount: xe, saveError: Ce, validateSave: we, setSaveFailure: Te, focusFirstError: Q, focusSeoError: Ee } = Me(J, () => F.value?.categories || [], "news", k), $ = v(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), De = v(() => F.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), Oe = v({
			get: () => De.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), ke = "", Ae;
		function je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Je() {
			G.reset(), Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (F.value = await te(e.signal, G.scope(!f.articleId)), f.articleId) {
					let t = await ee("articles", f.articleId, e.signal);
					if (F.value = await te(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					J.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", I.value = t.publish_status;
				}
				ke = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (O.value = a(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ye = () => !T.value && !D.value && ke !== JSON.stringify(J);
		function Xe() {
			Ye() ? se.value = !0 : h("close");
		}
		function Ze() {
			I.value === "draft" ? $e("draft") : j.value = !0;
		}
		function Qe() {
			j.value = !1, $e("draft");
		}
		async function $e(e) {
			if (W.value || T.value || D.value || L.value || K.value || q.value || (O.value = "", !await we(e))) return;
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ie("articles", {
					...J,
					target_space_ids: !J.id && G.enabled ? J.target_space_ids : void 0,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					category_id: J.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ke = JSON.stringify(J), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), h("saved");
			} catch (e) {
				Te(e);
			} finally {
				E.value = !1;
			}
			xe.value && await Q();
		}
		function et(e) {
			O.value = a(e);
		}
		let tt = (e) => {
			Ye() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && !L.value && (!Ye() || window.confirm("新闻有未保存的修改，确定离开？"))), le(() => {
			Je(), window.addEventListener("beforeunload", tt);
		}), ce(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", tt);
		}), (r, a) => (A(), x("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", Pe, [
				w(P(p), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: E.value || L.value,
					onClick: Xe
				}, {
					default: B(() => [w(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Fe, [S("h2", null, N(t.articleId ? "编辑新闻" : "新增新闻"), 1), S("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				S("div", Ie, [
					t.articleId && me.value ? (A(), y(P(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value || L.value,
						onClick: a[0] ||= (e) => de.value = !0
					}, {
						default: B(() => [...a[29] ||= [C("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => k.value = !0
					}, {
						icon: B(() => [w(P(g), {
							name: "search",
							size: 14
						})]),
						default: B(() => [a[30] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					z.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || L.value || P(K) || !!P(q),
						onClick: Ze
					}, {
						icon: B(() => [w(P(g), {
							name: "save",
							size: 14
						})]),
						default: B(() => [a[31] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(Ce) ? (A(), x("span", Le, N(P(Ce)), 1)) : b("", !0),
					!z.value && P(xe) ? (A(), x("span", Re, "还有 " + N(P(xe)) + " 项待完善", 1)) : b("", !0),
					!z.value && R.value ? (A(), y(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || L.value || P(K) || !!P(q),
						loading: E.value,
						onClick: a[2] ||= (e) => $e(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: B(() => [w(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: B(() => [C(N(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (A(), x("div", ze, [w(P(g), {
				name: "loader-circle",
				class: "news-spin",
				size: 28
			}), a[32] ||= S("span", null, "正在读取新闻资料...", -1)])) : D.value ? (A(), x("div", Be, [w(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(P(p), { onClick: Je }, {
				default: B(() => [...a[33] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (A(), x(_, { key: 2 }, [O.value ? (A(), x("div", Ve, [w(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", He, [S("aside", Ue, [w(P(l), {
				model: J,
				rules: P(ye),
				"label-position": "top",
				onSubmit: a[13] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					!f.articleId && P(G).enabled ? (A(), y(_e, {
						key: 0,
						modelValue: J.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => J.target_space_ids = e, P(G).update],
						options: F.value?.cms_create_targets,
						disabled: W.value,
						error: P(q)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(P(o), {
						label: "新闻分类",
						prop: "category_id",
						error: P(be).category_id,
						required: ""
					}, {
						default: B(() => [w(P(re), {
							modelValue: Oe.value,
							"onUpdate:modelValue": a[4] ||= (e) => Oe.value = e,
							options: $.value,
							placeholder: De.value ? "原分类：" + De.value.name + "（请选择二级分类）" : "请选择二级分类",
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
					a[34] ||= S("h3", null, "新闻设置", -1),
					w(P(o), {
						label: "新闻封面",
						prop: "cover_url",
						error: P(be).cover_url
					}, {
						default: B(() => [w(e, {
							modelValue: J.cover_url,
							"onUpdate:modelValue": a[5] ||= (e) => J.cover_url = e,
							label: "新闻封面",
							disabled: W.value,
							upload: P(ae),
							onBusyChange: a[6] ||= (e) => L.value = e,
							onStart: a[7] ||= (e) => O.value = "",
							onError: et
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(be).content_source
					}, {
						default: B(() => [w(P(m), {
							modelValue: J.content_source,
							"onUpdate:modelValue": a[8] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(be).author_name
					}, {
						default: B(() => [w(P(m), {
							modelValue: J.author_name,
							"onUpdate:modelValue": a[9] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(be).sort_order
					}, {
						default: B(() => [w(P(ne), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": a[10] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[35] ||= S("h3", null, "发布设置", -1),
					w(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(be).is_enabled
					}, {
						default: B(() => [w(Se, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": a[11] ||= (e) => J.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(be).scheduled_local
					}, {
						default: B(() => [w(P(m), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": a[12] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !R.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[36] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", We, [w(P(l), {
				model: J,
				rules: P(ye),
				"label-position": "top",
				onSubmit: a[17] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					w(P(o), {
						label: "标题",
						prop: "title",
						error: P(be).title,
						required: ""
					}, {
						default: B(() => [w(P(m), {
							modelValue: J.title,
							"onUpdate:modelValue": a[14] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(be).summary
					}, {
						default: B(() => [V(S("textarea", {
							"onUpdate:modelValue": a[15] ||= (e) => J.summary = e,
							"aria-invalid": !!P(be).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "新闻摘要"
						}, null, 8, Ge), [[pe, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(be).body_html
					}, {
						default: B(() => [w(P(i), {
							modelValue: J.body_html,
							"onUpdate:modelValue": a[16] ||= (e) => J.body_html = e,
							readonly: z.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": B(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(ae),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: et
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
			w(P(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[21] ||= (e) => k.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: B(() => [w(P(p), {
					variant: "primary",
					onClick: a[20] ||= (e) => k.value = !1
				}, {
					default: B(() => [...a[37] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: B(() => [w(P(l), {
					model: J,
					rules: P(ye),
					"label-position": "top",
					onSubmit: a[19] ||= he(() => {}, ["prevent"])
				}, {
					default: B(() => [w(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(be).seo_description
					}, {
						default: B(() => [V(S("textarea", {
							ref_key: "seoInput",
							ref: X,
							"onUpdate:modelValue": a[18] ||= (e) => J.seo_description = e,
							"aria-invalid": !!P(be).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ke), [[pe, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[23] ||= (e) => de.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": B(() => [S("span", qe, [w(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: B(() => [w(P(p), {
					disabled: E.value,
					onClick: a[22] ||= (e) => de.value = !1
				}, {
					default: B(() => [...a[38] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "warning",
					loading: E.value,
					onClick: H
				}, {
					default: B(() => [...a[39] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [w(P(n), {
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
			w(P(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[26] ||= (e) => se.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[24] ||= (e) => se.value = !1 }, {
					default: B(() => [...a[40] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: a[25] ||= (e) => h("close")
				}, {
					default: B(() => [...a[41] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[28] ||= (e) => j.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[27] ||= (e) => j.value = !1 }, {
					default: B(() => [...a[42] ||= [C("取消", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Qe
				}, {
					default: B(() => [...a[43] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Ne));
	}
}), [["__scopeId", "data-v-7c99dfcc"]]), Ye = { class: "news-articles" }, Xe = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: n, getNewsList: r, getNewsMetadata: i } = Z(), { hasPermission: a } = U(), { formatDateTime: o } = U(), s = M(!1), c = M(), l = (e) => a([`cms_news:${e}`]), u = M(), d = ye(i, (e) => {
			u.value = e;
		}), ne = [
			...X(),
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
				formatter: (e, t) => t.category_path === void 0 ? n(u.value, e) : t.category_path ?? "—"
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
		], re = v(() => [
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
		return (e, n) => (A(), x("div", Ye, [s.value ? (A(), y(Je, {
			key: 0,
			"article-id": c.value,
			onClose: n[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), V(w(P(ee), O(P(ie), {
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
			"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": B(() => [l("add") ? (A(), y(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: B(() => [w(P(g), {
					name: "plus",
					size: 14
				})]),
				default: B(() => [n[2] ||= C("新增新闻", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: B(() => [C(N(P(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": B(({ row: e }) => [C(N(P(o)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": B(({ row: e }) => [w(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": l("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => m(e.id)
			}, {
				default: B(() => [w(P(g), {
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
		}, 16), [[R, !s.value]])]));
	}
}), [["__scopeId", "data-v-8976149c"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function Ze() {
	let e = U().request, t = "/cms/academy";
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
var Qe = ["aria-busy"], $e = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, et = { class: "taxonomy-editor__row" }, tt = "分类", nt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryTable",
	setup(e) {
		let { hasPermission: t } = U(), { formatDateTime: r } = U(), { academyDifficulties: i, academyError: a, getAcademyList: s, getAcademyMetadata: c, getAcademyDetail: re, saveAcademy: ie, deleteAcademyCategory: f } = Ze(), h = (e) => t([`cms_academy_category:${e}`]), T = ye(c), E = [
			...X(),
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
		], { proTableBindings: k, reload: se, currentPage: le, pageSize: j, total: de } = T.bindTable(te({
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
		}), F = ue(fe()), I = M(), L = ve(c, (e) => {
			I.value = e;
		}), pe = M(!1), R = M(!1), z = M(!1), V = M(!1), me = M(!1), H = M(""), ge = M(!1), W = M(""), G = M(!1), K = v(() => !h(F.id ? "edit" : "add")), q = v(() => z.value || V.value), J = "", Y;
		async function Z(e) {
			Y?.abort(), Y = new AbortController();
			let t = Y;
			Object.assign(F, fe(), { id: e || "" }), W.value = "", me.value = !1, H.value = "", ge.value = !1, pe.value = !0, R.value = !!e || L.enabled, J = JSON.stringify(F);
			try {
				if (!e) {
					L.enabled && (I.value = await c(t.signal, L.scope(!0)));
					return;
				}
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
				}), J = JSON.stringify(F);
			} catch (e) {
				t.signal.aborted || (ge.value = !0, W.value = a(e));
			} finally {
				t.signal.aborted || (R.value = !1);
			}
		}
		function xe() {
			return q.value ? !1 : !R.value && !ge.value && JSON.stringify(F) !== J ? (G.value = !0, !1) : (Y?.abort(), !0);
		}
		function Se() {
			q.value || (Y?.abort(), pe.value = !1);
		}
		function Ce() {
			G.value = !1, pe.value = !1;
		}
		async function we() {
			if (!(K.value || q.value || R.value || ge.value)) {
				if (!F.name.trim() || F.sort_order === null) {
					W.value = "请填写名称和排序";
					return;
				}
				z.value = !0, W.value = "";
				try {
					await ie("categories", {
						...F,
						target_space_ids: !F.id && L.enabled ? F.target_space_ids : void 0,
						id: F.id || void 0,
						row_version: F.id ? F.row_version : void 0
					}), pe.value = !1, d.success("保存成功"), await se();
				} catch (e) {
					W.value = a(e);
				} finally {
					z.value = !1;
				}
			}
		}
		function Te() {
			!F.id || !h("delete") || q.value || R.value || ge.value || (H.value = "", me.value = !0);
		}
		async function Q() {
			if (!(!me.value || !F.id || !h("delete") || q.value || R.value || ge.value)) {
				V.value = !0, H.value = "";
				try {
					await f({
						id: F.id,
						row_version: F.row_version
					}), me.value = !1, pe.value = !1, d.success("分类已删除"), await se(), le.value = Math.min(le.value, Math.max(1, Math.ceil(de.value / j.value)));
				} catch (e) {
					H.value = a(e);
				} finally {
					V.value = !1;
				}
			}
		}
		return ce(() => Y?.abort()), (e, t) => (A(), x(_, null, [
			w(P(ee), O(P(k), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${tt}管理`,
				"page-sizes": [
					20,
					50,
					100
				]
			}), {
				"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": B(() => [h("add") ? (A(), y(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Z()
				}, {
					icon: B(() => [w(P(g), {
						name: "plus",
						size: 14
					})]),
					default: B(() => [C("新增" + N(tt))]),
					_: 1
				})) : b("", !0)]),
				"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": B(({ row: e }) => [w(P(p), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${tt}` : `${tt}详情`,
					"aria-label": `编辑${tt}`,
					onClick: (t) => Z(e.id)
				}, {
					default: B(() => [w(P(g), {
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
			w(P(u), {
				modelValue: pe.value,
				"onUpdate:modelValue": t[5] ||= (e) => pe.value = e,
				title: `${F.id ? "编辑" : "新增"}课程${tt}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": xe
			}, {
				footer: B(() => [
					F.id && h("delete") ? (A(), y(P(p), {
						key: 0,
						variant: "danger",
						disabled: R.value || ge.value || q.value,
						onClick: Te
					}, {
						icon: B(() => [w(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: B(() => [t[10] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						disabled: q.value,
						onClick: Se
					}, {
						default: B(() => [...t[11] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					K.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						variant: "primary",
						loading: z.value,
						disabled: R.value || ge.value || V.value,
						onClick: we
					}, {
						default: B(() => [C("保存" + N(tt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: B(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": R.value
				}, [
					R.value ? (A(), x("div", $e, [w(P(g), {
						name: "loader-circle",
						class: "academy-spin",
						size: 24
					}), S("span", null, "正在读取" + N(tt) + "...")])) : b("", !0),
					W.value ? (A(), y(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: W.value
					}, null, 8, ["description"])) : b("", !0),
					!R.value && !ge.value ? (A(), y(P(l), {
						key: 2,
						model: F,
						"label-position": "top",
						onSubmit: he(we, ["prevent"])
					}, {
						default: B(() => [
							!F.id && P(L).enabled ? (A(), y(_e, {
								key: 0,
								modelValue: F.target_space_ids,
								"onUpdate:modelValue": t[1] ||= (e) => F.target_space_ids = e,
								options: I.value?.cms_create_targets,
								disabled: q.value || K.value
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : b("", !0),
							w(P(o), {
								label: `${tt}名称`,
								required: ""
							}, {
								default: B(() => [w(P(m), {
									modelValue: F.name,
									"onUpdate:modelValue": t[2] ||= (e) => F.name = e,
									maxlength: 120,
									disabled: K.value || q.value,
									"aria-label": `${tt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							S("div", et, [w(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: B(() => [w(P(ne), {
									modelValue: F.sort_order,
									"onUpdate:modelValue": t[3] ||= (e) => F.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: K.value || q.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(P(o), { label: "启用状态" }, {
								default: B(() => [w(P(ae), {
									modelValue: F.is_enabled,
									"onUpdate:modelValue": t[4] ||= (e) => F.is_enabled = e,
									disabled: K.value || q.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Qe)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(P(u), {
				modelValue: me.value,
				"onUpdate:modelValue": t[7] ||= (e) => me.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !V.value
			}, {
				footer: B(() => [w(P(p), {
					disabled: V.value,
					onClick: t[6] ||= (e) => me.value = !1
				}, {
					default: B(() => [...t[12] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "danger",
					loading: V.value,
					onClick: Q
				}, {
					default: B(() => [...t[13] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [S("p", null, "确认删除分类“" + N(F.name) + "”？有关联课程的分类无法删除。", 1), H.value ? (A(), y(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: H.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(P(u), {
				modelValue: G.value,
				"onUpdate:modelValue": t[9] ||= (e) => G.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: t[8] ||= (e) => G.value = !1 }, {
					default: B(() => [...t[14] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Ce
				}, {
					default: B(() => [...t[15] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-264baa58"]]), rt = { class: "academy-categories" }, it = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		return (e, t) => (A(), x("div", rt, [w(nt)]));
	}
}), [["__scopeId", "data-v-8f5e5114"]]), at = [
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
function ot(e) {
	if (/[\x00-\x20\\]/.test(e)) return !1;
	if (e.startsWith("/") && !e.startsWith("//")) return !0;
	try {
		let t = new URL(e);
		return /^https?:\/\//i.test(e) && ["http:", "https:"].includes(t.protocol);
	} catch {
		return !1;
	}
}
function st(e) {
	return e.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&nbsp;|&#0*(?:160|9|10|13|32);|&#x0*(?:a0|9|a|d|20);/gi, " ").trim().length > 0;
}
function ct(e, t, n, r = Date.now()) {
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
	(e.sort_order === null || !Number.isInteger(e.sort_order) || e.sort_order < 0 || e.sort_order > 2147483647) && (i.sort_order = "请填写 0–2147483647 之间的整数"), e.cover_url && !ot(e.cover_url) && (i.cover_url = "封面地址必须为 HTTP(S) 或站内绝对路径");
	let o = e.category_ids.map((e) => t.find((t) => t.id === e));
	if (a && !o.length ? i.category_ids = "请选择课程分类" : o.some((e) => !e) ? i.category_ids = "所选分类已不可用，请重新选择" : a && o.some((e) => !e?.is_enabled) ? i.category_ids = "发布课程必须选择已启用的分类" : o.length > 50 && (i.category_ids = "最多选择 50 个课程分类"), a && !e.difficulty_level ? i.difficulty_level = "请选择课程难度" : e.difficulty_level !== "" && ![
		1,
		2,
		3
	].includes(e.difficulty_level) && (i.difficulty_level = "请选择有效的课程难度"), a && !st(e.body_html) && (i.body_html = "请填写课程正文"), n === "scheduled") {
		let t = new Date(e.scheduled_local).getTime();
		(!Number.isFinite(t) || t <= r) && (i.scheduled_local = "计划发布时间必须晚于当前时间");
	}
	return i;
}
var lt = {
	课程标题不能为空: "title",
	"封面地址必须为 HTTP(S) 或站内绝对路径": "cover_url",
	计划发布时间必须晚于当前时间: "scheduled_local",
	发布课程必须选择分类: "category_ids",
	所选分类不存在或不属于当前学院模板: "category_ids",
	"发布课程必须选择已启用的分类，存在已停用分类": "category_ids",
	发布课程需要填写正文和课程难度: "body_html"
};
function ut(e) {
	let t = {}, n = [], r = e && typeof e == "object" ? e : {};
	for (let [e, i] of Object.entries(r.errors || {})) {
		let r = e.split(".")[0], a = r === "scheduled_at" ? "scheduled_local" : r;
		for (let r of Array.isArray(i) ? i : [i]) {
			if (typeof r != "string" || !r) continue;
			let i = at.includes(a) ? a : e === "academy" ? lt[r] : void 0;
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
var dt = ["aria-busy"], ft = { class: "course-editor__header" }, pt = { class: "course-editor__heading" }, mt = { class: "course-editor__commands" }, ht = {
	key: 2,
	class: "course-editor__save-error",
	role: "alert"
}, gt = {
	key: 3,
	class: "course-editor__publish-actions"
}, _t = {
	key: 0,
	class: "course-editor__pending",
	role: "status",
	"aria-live": "polite"
}, vt = {
	key: 0,
	class: "course-editor__loading",
	role: "status"
}, yt = {
	key: 1,
	class: "course-editor__failure"
}, bt = {
	key: 2,
	class: "course-editor__body"
}, xt = { class: "course-editor__settings" }, St = { class: "course-editor__content" }, Ct = ["disabled", "aria-invalid"], wt = ["disabled", "aria-invalid"], Tt = {
	class: "course-delete-dialog__icon",
	"aria-hidden": "true"
}, Et = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = U(), { academyDifficulties: s, academyError: c, deleteAcademyCourse: ee, getAcademyDetail: te, getAcademyMetadata: ie, saveAcademy: oe, uploadAcademyCover: f } = Ze(), h = t, _ = r, T = M(!0), E = M(!1), D = M(!1), O = M(""), se = M(!1), j = M(!1), de = M(!1), fe = M(U().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = M(), I = M("draft"), L = M(!1), R = M(!1), me = M(""), H = v(() => a(["cms_academy:publish"])), W = v(() => !!h.courseId && a(["cms_academy:delete"]) && (H.value || I.value === "draft")), G = v(() => !a([`cms_academy:${h.courseId ? "edit" : "add"}`]) || !H.value && I.value !== "draft"), K = v(() => G.value || E.value), q = ve(ie, (e) => {
			F.value = e, X.category_ids = X.category_ids.filter((t) => e.categories.some((e) => e.id === t && e.is_enabled));
		}), { pending: J, failure: Y } = q, X = ue({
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
		}), ye = M(), be = M(), Z = M(null), xe = M(Date.now()), Se = ue({}), Ce = M(""), we = Object.fromEntries(at.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), Te = v(() => Z.value ? ct(X, F.value?.categories || [], Z.value === "draft" ? "draft" : X.scheduled_local ? "scheduled" : "published", xe.value) : {}), Q = v(() => ({
			...Se,
			...Te.value
		})), Ee = v(() => Object.keys(Q.value).length);
		for (let e of at) z(() => X[e], () => {
			delete Se[e], Ce.value = "", xe.value = Date.now();
		}, { deep: !0 });
		function $() {
			Q.value.seo_description && be.value?.focus();
		}
		async function De() {
			await k();
			let e = [...ye.value?.querySelectorAll("[data-prop]") || []].find((e) => Q.value[e.dataset.prop]);
			if (!e && Q.value.seo_description) {
				se.value ? $() : se.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let Oe = v(() => (F.value?.categories || []).map((e) => ({
			label: e.name + (e.is_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.is_enabled
		}))), ke = "", Ae;
		function je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Me() {
			q.reset(), Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (F.value = await ie(e.signal, q.scope(!h.courseId)), h.courseId) {
					let t = await te("courses", h.courseId, e.signal);
					if (F.value = await ie(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"category_ids",
						"sort_order",
						"is_enabled"
					]) Object.assign(X, { [e]: t[e] });
					X.difficulty_level = t.difficulty_level || "";
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url"
					]) X[e] = t[e] || "";
					X.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", I.value = t.publish_status;
				}
				ke = JSON.stringify(X);
			} catch (t) {
				e.signal.aborted || (O.value = c(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ne = () => !T.value && !D.value && ke !== JSON.stringify(X);
		function Pe() {
			Ne() ? j.value = !0 : _("close");
		}
		function Fe() {
			I.value === "draft" ? Le("draft") : de.value = !0;
		}
		function Ie() {
			de.value = !1, Le("draft");
		}
		async function Le(e) {
			if (K.value || T.value || D.value || L.value || J.value || Y.value) return;
			Z.value = e === "draft" ? "draft" : "publish", xe.value = Date.now(), Ce.value = "";
			for (let e of at) delete Se[e];
			if (Ee.value) {
				await De();
				return;
			}
			let t = X.scheduled_local ? new Date(X.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await oe("courses", {
					...X,
					target_space_ids: !X.id && q.enabled ? X.target_space_ids : void 0,
					id: X.id || void 0,
					row_version: X.id ? X.row_version : void 0,
					difficulty_level: X.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ke = JSON.stringify(X), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), _("saved");
			} catch (e) {
				let t = ut(e);
				Object.assign(Se, t.fields), Ce.value = t.general;
			} finally {
				E.value = !1;
			}
			Ee.value && await De();
		}
		function Re() {
			me.value = "", R.value = !0;
		}
		async function ze() {
			if (!(!W.value || T.value || D.value || E.value || L.value)) {
				E.value = !0, me.value = "";
				try {
					await ee({
						id: X.id,
						row_version: X.row_version
					}), ke = JSON.stringify(X), R.value = !1, d.success("课程已删除"), _("saved");
				} catch (e) {
					me.value = c(e);
				} finally {
					E.value = !1;
				}
			}
		}
		function Be(e) {
			Se.cover_url = c(e);
		}
		function Ve() {
			delete Se.cover_url;
		}
		let He = (e) => {
			Ne() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && !L.value && (!Ne() || window.confirm("课程有未保存的修改，确定离开？"))), le(() => {
			Me(), window.addEventListener("beforeunload", He);
		}), ce(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", He);
		}), (r, a) => (A(), x("section", {
			ref_key: "editorRoot",
			ref: ye,
			class: "course-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", ft, [
				w(P(p), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: E.value || L.value,
					onClick: Pe
				}, {
					default: B(() => [w(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", pt, [S("h2", null, N(t.courseId ? "编辑课程" : "新增课程"), 1), S("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				S("div", mt, [
					W.value ? (A(), y(P(p), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: T.value || D.value || E.value || L.value,
						onClick: Re
					}, {
						default: B(() => [...a[27] ||= [C("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[0] ||= (e) => se.value = !0
					}, {
						icon: B(() => [w(P(g), {
							name: "search",
							size: 14
						})]),
						default: B(() => [a[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || L.value || P(J) || !!P(Y),
						onClick: Fe
					}, {
						icon: B(() => [w(P(g), {
							name: "save",
							size: 14
						})]),
						default: B(() => [a[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					Ce.value ? (A(), x("span", ht, N(Ce.value), 1)) : b("", !0),
					G.value ? b("", !0) : (A(), x("div", gt, [Ee.value ? (A(), x("span", _t, "还有 " + N(Ee.value) + " 项待完善", 1)) : b("", !0), H.value ? (A(), y(P(p), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || L.value || P(J) || !!P(Y),
						loading: E.value,
						onClick: a[1] ||= (e) => Le(X.scheduled_local ? "scheduled" : "published")
					}, {
						icon: B(() => [w(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: B(() => [C(N(X.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)]))
				])
			]),
			T.value ? (A(), x("div", vt, [w(P(g), {
				name: "loader-circle",
				class: "academy-spin",
				size: 28
			}), a[30] ||= S("span", null, "正在读取课程资料...", -1)])) : D.value ? (A(), x("div", yt, [w(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(P(p), { onClick: Me }, {
				default: B(() => [...a[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (A(), x("div", bt, [S("aside", xt, [w(P(l), {
				model: X,
				rules: P(we),
				"label-position": "top",
				onSubmit: a[11] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					!h.courseId && P(q).enabled ? (A(), y(_e, {
						key: 0,
						modelValue: X.target_space_ids,
						"onUpdate:modelValue": [a[2] ||= (e) => X.target_space_ids = e, P(q).update],
						options: F.value?.cms_create_targets,
						disabled: K.value,
						error: P(Y)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(P(o), {
						label: "课程分类",
						prop: "category_ids",
						error: Q.value.category_ids,
						required: ""
					}, {
						default: B(() => [w(P(re), {
							modelValue: X.category_ids,
							"onUpdate:modelValue": a[3] ||= (e) => X.category_ids = e,
							options: Oe.value,
							multiple: "",
							filterable: "",
							clearable: "",
							disabled: K.value,
							"aria-label": "课程分类"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= S("h3", null, "课程设置", -1),
					w(P(o), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Q.value.cover_url
					}, {
						default: B(() => [w(e, {
							modelValue: X.cover_url,
							"onUpdate:modelValue": a[4] ||= (e) => X.cover_url = e,
							label: "课程封面",
							disabled: K.value,
							upload: P(f),
							onBusyChange: a[5] ||= (e) => L.value = e,
							onStart: a[6] ||= (e) => O.value = "",
							onError: Be,
							onSuccess: Ve
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), a[32] ||= S("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Q.value.difficulty_level
					}, {
						default: B(() => [w(P(re), {
							modelValue: X.difficulty_level,
							"onUpdate:modelValue": a[7] ||= (e) => X.difficulty_level = e,
							options: P(s),
							disabled: K.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: Q.value.sort_order
					}, {
						default: B(() => [w(P(ne), {
							modelValue: X.sort_order,
							"onUpdate:modelValue": a[8] ||= (e) => X.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: K.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= S("h3", null, "发布设置", -1),
					w(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: Q.value.is_enabled
					}, {
						default: B(() => [w(P(ae), {
							modelValue: X.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => X.is_enabled = e,
							disabled: K.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Q.value.scheduled_local
					}, {
						default: B(() => [w(P(m), {
							modelValue: X.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => X.scheduled_local = e,
							type: "datetime-local",
							disabled: K.value || !H.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", St, [w(P(l), {
				model: X,
				rules: P(we),
				"label-position": "top",
				onSubmit: a[15] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					w(P(o), {
						label: "标题",
						prop: "title",
						error: Q.value.title,
						required: ""
					}, {
						default: B(() => [w(P(m), {
							modelValue: X.title,
							"onUpdate:modelValue": a[12] ||= (e) => X.title = e,
							maxlength: 255,
							disabled: K.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "摘要",
						prop: "summary",
						error: Q.value.summary
					}, {
						default: B(() => [V(S("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => X.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: K.value,
							"aria-invalid": !!Q.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, Ct), [[pe, X.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "正文",
						prop: "body_html",
						error: Q.value.body_html
					}, {
						default: B(() => [w(P(i), {
							modelValue: X.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => X.body_html = e,
							readonly: G.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": B(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(f),
								"onUpdate:modelValue": n,
								onBusyChange: r,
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
			}, 8, ["model", "rules"])])])),
			w(P(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[19] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: $
			}, {
				footer: B(() => [w(P(p), {
					variant: "primary",
					onClick: a[18] ||= (e) => se.value = !1
				}, {
					default: B(() => [...a[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: B(() => [w(P(l), {
					model: X,
					rules: P(we),
					"label-position": "top",
					onSubmit: a[17] ||= he(() => {}, ["prevent"])
				}, {
					default: B(() => [w(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Q.value.seo_description
					}, {
						default: B(() => [V(S("textarea", {
							ref_key: "seoInput",
							ref: be,
							"onUpdate:modelValue": a[16] ||= (e) => X.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: K.value,
							"aria-invalid": !!Q.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, wt), [[pe, X.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: R.value,
				"onUpdate:modelValue": a[21] ||= (e) => R.value = e,
				title: "确认删除",
				subtitle: `操作对象：${X.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": B(() => [S("span", Tt, [w(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: B(() => [w(P(p), {
					disabled: E.value,
					onClick: a[20] ||= (e) => R.value = !1
				}, {
					default: B(() => [...a[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "warning",
					loading: E.value,
					onClick: ze
				}, {
					default: B(() => [...a[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [w(P(n), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), me.value ? (A(), y(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: me.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			w(P(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[24] ||= (e) => j.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[22] ||= (e) => j.value = !1 }, {
					default: B(() => [...a[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: a[23] ||= (e) => _("close")
				}, {
					default: B(() => [...a[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[26] ||= (e) => de.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[25] ||= (e) => de.value = !1 }, {
					default: B(() => [...a[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Ie
				}, {
					default: B(() => [...a[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, dt));
	}
}), [["__scopeId", "data-v-dc249d8c"]]), Dt = { class: "academy-courses" }, Ot = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = U(), { formatDateTime: n } = U(), { academyDifficulties: r, academyPublishStates: i, getAcademyList: a, getAcademyMetadata: o } = Ze(), s = M(!1), c = M(), l = (e) => t([`cms_academy:${e}`]), u = M(), d = ye(o, (e) => {
			u.value = e;
		}), ne = [
			...X(),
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
		], re = v(() => [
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
		return (e, t) => (A(), x("div", Dt, [s.value ? (A(), y(Et, {
			key: 0,
			"course-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["course-id"])) : b("", !0), V(w(P(ee), O(P(ie), {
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
			"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": B(() => [l("add") ? (A(), y(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: B(() => [w(P(g), {
					name: "plus",
					size: 14
				})]),
				default: B(() => [t[2] ||= C("新增课程", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: B(() => [C(N(P(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": B(({ row: e }) => [C(N(P(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": B(({ row: e }) => [w(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑课程" : "课程详情",
				"aria-label": l("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => m(e.id)
			}, {
				default: B(() => [w(P(g), {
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
		}, 16), [[R, !s.value]])]));
	}
}), [["__scopeId", "data-v-8efe9924"]]), kt = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, At = [
	"name",
	"value",
	"disabled"
], jt = ["src"], Mt = {
	key: 0,
	class: "empty-hint"
}, Nt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryImagePicker",
	props: /*@__PURE__*/ D({
		options: {},
		groupName: {},
		disabled: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = F(e, "modelValue");
		return (n, r) => (A(), x("div", kt, [(A(!0), x(_, null, de(e.options, (n) => (A(), x("label", { key: n.media_id }, [
			V(S("input", {
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
				type: "radio",
				name: e.groupName,
				value: n.media_id,
				disabled: e.disabled
			}, null, 8, At), [[I, t.value]]),
			S("img", {
				src: n.url,
				alt: ""
			}, null, 8, jt),
			S("span", null, N(n.name), 1)
		]))), 128)), e.options.length ? b("", !0) : (A(), x("span", Mt, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-df4d9618"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Pt() {
	let e = U().request, t = "/cms/help", n = (n, r = {}) => e.get({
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
var Ft = ["aria-checked", "disabled"], It = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (A(), x("button", {
			type: "button",
			role: "switch",
			class: se(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= S("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [S("span")], -1), S("span", null, N(e.modelValue ? "已启用" : "已停用"), 1)], 10, Ft));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Lt = { class: "help-categories" }, Rt = ["aria-busy"], zt = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Bt = { class: "taxonomy-editor__field" }, Vt = { class: "taxonomy-editor__row" }, Ht = "分类", Ut = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { helpError: t, deleteHelp: r, getHelpMetadata: i, getHelpList: a, getHelpDetail: s, saveHelp: c } = Pt(), { hasPermission: ie } = U(), { formatDateTime: ae } = U(), f = (e) => ie([`cms_help_category:${e}`]), h = M(), _ = M(), T = ye(i, (e) => {
			h.value = e;
		}), E = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...X(),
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
		], D = v(() => [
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
		]), { proTableBindings: k, rows: se, reload: le, currentPage: j } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await J(() => a("categories", {
					...o,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(s.total / n));
				return t > c && (j.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (fe.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		})), { visibleRows: de, expanded: fe, groups: F, allExpanded: I, toggle: L, toggleAll: pe } = Y(se), R = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), z = ue(R()), V = ve(i, (e) => {
			_.value = e, e.categories.some((e) => e.id === z.parent_id && !e.parent_id) || (z.parent_id = "");
		}), { pending: me, failure: H } = V, ge = M(!1), W = M(!1), G = M(!1), K = M(!1), Z = M(!1), xe = M(""), Se = M(!1), Ce = M(""), we = v(() => !f(z.id ? "edit" : "add")), Te = v(() => G.value || K.value), Q = "", Ee;
		async function $(e) {
			V.reset(), Ee?.abort(), Ee = new AbortController();
			let n = Ee;
			Q = "", Object.assign(z, R(), { id: e || "" }), Ce.value = "", Z.value = !1, xe.value = "", Se.value = !1, ge.value = !0, W.value = !0;
			try {
				if (_.value = await i(n.signal, V.scope(!e)), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (_.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Q = t.image_media_id || "", Object.assign(z, {
					image_media_id: Q,
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				});
			} catch (e) {
				n.signal.aborted || (Se.value = !0, Ce.value = t(e));
			} finally {
				n.signal.aborted || (W.value = !1);
			}
		}
		function De() {
			return Te.value ? !1 : (Ee?.abort(), !0);
		}
		function Oe() {
			De() && (ge.value = !1);
		}
		async function ke() {
			if (!(we.value || Te.value || W.value || Se.value || me.value || H.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					Ce.value = "请填写分类名称和排序";
					return;
				}
				G.value = !0, Ce.value = "";
				try {
					await c("categories", {
						target_space_ids: !z.id && V.enabled ? z.target_space_ids : void 0,
						name: z.name,
						parent_id: z.parent_id || null,
						...!z.parent_id && z.image_media_id && z.image_media_id !== Q ? { image_media_id: z.image_media_id } : {},
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), ge.value = !1, d.success("保存成功"), await Promise.all([le(), Ne()]);
				} catch (e) {
					Ce.value = t(e);
				} finally {
					G.value = !1;
				}
			}
		}
		function Ae() {
			!z.id || !f("delete") || Te.value || W.value || Se.value || (xe.value = "", Z.value = !0);
		}
		async function je() {
			if (!(!Z.value || !z.id || !f("delete") || Te.value || W.value || Se.value)) {
				K.value = !0, xe.value = "";
				try {
					await r("categories", z.id, z.row_version), Z.value = !1, ge.value = !1, d.success("分类已删除"), await Promise.all([le(), Ne()]);
				} catch (e) {
					xe.value = t(e);
				} finally {
					K.value = !1;
				}
			}
		}
		let Me = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(_.value?.categories || []).filter((e) => !e.parent_id && e.id !== z.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Ne = T.loadMetadata;
		return ce(() => {
			Ee?.abort();
		}), (e, t) => (A(), x("div", Lt, [
			w(P(ee), O(P(k), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Ht}管理`,
				data: P(de)
			}), {
				"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": B(() => [f("add") ? (A(), y(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => $()
				}, {
					icon: B(() => [w(P(g), {
						name: "plus",
						size: 14
					})]),
					default: B(() => [C("新增" + N(Ht))]),
					_: 1
				})) : b("", !0), w(P(p), {
					size: "sm",
					disabled: !P(F).children.size,
					onClick: P(pe)
				}, {
					icon: B(() => [w(P(g), {
						name: P(I) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: B(() => [C(" " + N(P(I) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": B(({ row: e }) => [w(q, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(F).children.has(e.id),
					expanded: P(fe).has(e.id),
					onToggle: (t) => P(L)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": B(({ row: e }) => [w(P(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Ht}` : `${Ht}详情`,
					"aria-label": `编辑${Ht}`,
					onClick: (t) => $(e.id)
				}, {
					default: B(() => [w(P(g), {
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
			w(P(u), {
				modelValue: ge.value,
				"onUpdate:modelValue": t[7] ||= (e) => ge.value = e,
				title: `${z.id ? "编辑" : "新增"}帮助${Ht}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": De
			}, {
				footer: B(() => [
					z.id && f("delete") ? (A(), y(P(p), {
						key: 0,
						variant: "danger",
						disabled: W.value || Se.value || Te.value,
						onClick: Ae
					}, {
						icon: B(() => [w(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: B(() => [t[11] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						disabled: Te.value,
						onClick: Oe
					}, {
						default: B(() => [...t[12] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					we.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						variant: "primary",
						loading: G.value,
						disabled: W.value || Se.value || K.value || P(me) || !!P(H),
						onClick: ke
					}, {
						default: B(() => [C("保存" + N(Ht))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: B(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": W.value
				}, [
					W.value ? (A(), x("div", zt, [w(P(g), {
						name: "loader-circle",
						class: "help-spin",
						size: 24
					}), S("span", null, "正在读取" + N(Ht) + "...")])) : b("", !0),
					Ce.value ? (A(), y(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Ce.value
					}, null, 8, ["description"])) : b("", !0),
					!W.value && !Se.value ? (A(), y(P(l), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: he(ke, ["prevent"])
					}, {
						default: B(() => [
							!z.id && P(V).enabled ? (A(), y(_e, {
								key: 0,
								modelValue: z.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => z.target_space_ids = e, P(V).update],
								options: _.value?.cms_create_targets,
								disabled: Te.value || we.value,
								error: P(H)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							z.id ? (A(), y(P(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: B(() => [w(P(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(P(o), {
								label: `${Ht}名称`,
								required: ""
							}, {
								default: B(() => [w(P(m), {
									modelValue: z.name,
									"onUpdate:modelValue": t[2] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: we.value || Te.value,
									"aria-label": `${Ht}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(P(o), { label: "父分类" }, {
								default: B(() => [S("div", Bt, [w(P(re), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => z.parent_id = e,
									options: Me.value,
									disabled: we.value || Te.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[10] ||= S("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							z.parent_id ? b("", !0) : (A(), y(P(o), {
								key: 2,
								label: "分类图片"
							}, {
								default: B(() => [w(Nt, {
									modelValue: z.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => z.image_media_id = e,
									options: _.value?.category_image_presets || [],
									"group-name": "help-category-image",
									disabled: we.value || Te.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							S("div", Vt, [w(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: B(() => [w(P(ne), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: we.value || Te.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(P(o), { label: "启用状态" }, {
								default: B(() => [w(It, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => z.is_enabled = e,
									disabled: we.value || Te.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Rt)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(P(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": t[9] ||= (e) => Z.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !K.value
			}, {
				footer: B(() => [w(P(p), {
					disabled: K.value,
					onClick: t[8] ||= (e) => Z.value = !1
				}, {
					default: B(() => [...t[13] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "danger",
					loading: K.value,
					onClick: je
				}, {
					default: B(() => [...t[14] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [S("p", null, "确认删除分类“" + N(z.name) + "”？有关联文章或子分类的分类无法删除。", 1), xe.value ? (A(), y(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: xe.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"])
		]));
	}
}), [["__scopeId", "data-v-71dc42fb"]]), Wt = ["aria-busy"], Gt = { class: "article-editor__header" }, Kt = { class: "article-editor__heading" }, qt = { class: "article-editor__commands" }, Jt = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Yt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Xt = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Zt = {
	key: 1,
	class: "article-editor__failure"
}, Qt = {
	key: 0,
	class: "article-editor__error"
}, $t = { class: "article-editor__body" }, en = { class: "article-editor__settings" }, tn = { class: "article-editor__related" }, nn = { class: "article-editor__content" }, rn = ["aria-invalid", "disabled"], an = ["aria-invalid", "disabled"], on = {
	class: "help-delete-dialog__icon",
	"aria-hidden": "true"
}, sn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { helpError: a, helpCategoryLabel: s, deleteHelp: c, getHelpDetail: ee, getHelpMetadata: te, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Pt(), { hasPermission: f } = U(), h = t, T = r, E = M(!0), D = M(!1), O = M(!1), k = M(""), se = M(!1), j = M(!1), de = M(!1), fe = M(!1), F = M(U().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = v(() => f(["cms_help:publish"])), z = v(() => !f([`cms_help:${h.articleId ? "edit" : "add"}`]) || !R.value && L.value !== "draft"), H = v(() => f(["cms_help:delete"]) && (R.value || L.value === "draft"));
		async function W() {
			if (!(!H.value || D.value || E.value || O.value)) {
				D.value = !0, k.value = "";
				try {
					await c("articles", Y.id, Y.row_version), Pe = JSON.stringify(Y), d.success("文章已删除"), T("saved");
				} catch (e) {
					k.value = a(e), fe.value = !1;
				} finally {
					D.value = !1;
				}
			}
		}
		let G = v(() => z.value || D.value), K = ve(te, (e) => {
			I.value = e, e.categories.some((e) => e.id === Y.category_id && e.parent_id && e.effective_enabled) || (Y.category_id = "");
		}), { pending: q, failure: J } = K, Y = ue({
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
		}), { editorRoot: X, seoInput: ye, fieldRules: be, fieldErrors: Z, pendingCount: xe, saveError: Se, validateSave: Ce, setSaveFailure: we, focusFirstError: Te, focusSeoError: Q } = Me(Y, () => I.value?.categories || [], "help", se), Ee = M(""), $ = M(!1), De = M([]), Oe = v(() => De.value.filter((e) => e.id !== h.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function ke() {
			if (!(G.value || $.value)) {
				$.value = !0;
				try {
					let e = await ie("articles", {
						keyword: Ee.value,
						page_size: 100
					}, Fe?.signal), t = De.value.filter((e) => Y.related_content_ids.includes(e.id));
					De.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					Fe?.signal.aborted || (k.value = a(e));
				} finally {
					$.value = !1;
				}
			}
		}
		let Ae = v(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), je = v(() => I.value?.categories.find((e) => e.id === Y.category_id && e.parent_id == null)), Ne = v({
			get: () => je.value ? "" : Y.category_id,
			set: (e) => {
				Y.category_id = e;
			}
		}), Pe = "", Fe;
		function Ie(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Le() {
			K.reset(), Fe?.abort(), Fe = new AbortController();
			let e = Fe;
			E.value = !0, O.value = !1, k.value = "";
			try {
				if (I.value = await te(e.signal, K.scope(!h.articleId)), h.articleId) {
					let t = await ee("articles", h.articleId, e.signal);
					if (I.value = await te(e.signal, { space_id: String(t.space_id) }), F.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(Y, { [e]: t[e] });
					Y.category_id = t.category_id || "", Y.search_keywords = t.search_keywords || "", Y.helpful_enabled = t.helpful_enabled ?? !0, Y.related_content_ids = t.related_content_ids || [], De.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) Y[e] = t[e] || "";
					Y.scheduled_local = t.publish_status === "scheduled" ? Ie(t.scheduled_at) : "", L.value = t.publish_status;
				}
				Pe = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (k.value = a(t), O.value = !0);
			} finally {
				e.signal.aborted || (E.value = !1);
			}
		}
		let Re = () => !E.value && !O.value && Pe !== JSON.stringify(Y);
		function ze() {
			Re() ? j.value = !0 : T("close");
		}
		function Be() {
			L.value === "draft" ? He("draft") : de.value = !0;
		}
		function Ve() {
			de.value = !1, He("draft");
		}
		async function He(e) {
			if (G.value || E.value || O.value || q.value || J.value || (k.value = "", !await Ce(e))) return;
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			D.value = !0, k.value = "";
			try {
				await ae("articles", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					category_id: Y.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Pe = JSON.stringify(Y), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), T("saved");
			} catch (e) {
				we(e);
			} finally {
				D.value = !1;
			}
			xe.value && await Te();
		}
		function Ue(e) {
			k.value = a(e);
		}
		let We = (e) => {
			Re() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !D.value && (!Re() || window.confirm("文章有未保存的修改，确定离开？"))), le(() => {
			Le(), window.addEventListener("beforeunload", We);
		}), ce(() => {
			Fe?.abort(), window.removeEventListener("beforeunload", We);
		}), (r, a) => (A(), x("section", {
			ref_key: "editorRoot",
			ref: X,
			class: "article-editor",
			"aria-busy": E.value || D.value
		}, [
			S("header", Gt, [
				w(P(p), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: D.value,
					onClick: ze
				}, {
					default: B(() => [w(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Kt, [S("h2", null, N(t.articleId ? "编辑文章" : "新增文章"), 1), S("span", null, N(I.value?.source_locale || "zh-CN") + " · " + N(F.value), 1)]),
				S("div", qt, [
					t.articleId && H.value ? (A(), y(P(p), {
						key: 0,
						size: "sm",
						disabled: E.value || O.value || D.value,
						onClick: a[0] ||= (e) => fe.value = !0
					}, {
						default: B(() => [...a[30] ||= [C("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						size: "sm",
						disabled: E.value || O.value,
						onClick: a[1] ||= (e) => se.value = !0
					}, {
						icon: B(() => [w(P(g), {
							name: "search",
							size: 14
						})]),
						default: B(() => [a[31] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					z.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						size: "sm",
						disabled: E.value || O.value || D.value || P(q) || !!P(J),
						onClick: Be
					}, {
						icon: B(() => [w(P(g), {
							name: "save",
							size: 14
						})]),
						default: B(() => [a[32] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(Se) ? (A(), x("span", Jt, N(P(Se)), 1)) : b("", !0),
					!z.value && P(xe) ? (A(), x("span", Yt, "还有 " + N(P(xe)) + " 项待完善", 1)) : b("", !0),
					!z.value && R.value ? (A(), y(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: E.value || O.value || P(q) || !!P(J),
						loading: D.value,
						onClick: a[2] ||= (e) => He(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: B(() => [w(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: B(() => [C(N(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			E.value ? (A(), x("div", Xt, [w(P(g), {
				name: "loader-circle",
				class: "help-spin",
				size: 28
			}), a[33] ||= S("span", null, "正在读取文章资料...", -1)])) : O.value ? (A(), x("div", Zt, [w(P(n), {
				type: "error",
				description: k.value,
				closable: !1
			}, null, 8, ["description"]), w(P(p), { onClick: Le }, {
				default: B(() => [...a[34] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (A(), x(_, { key: 2 }, [k.value ? (A(), x("div", Qt, [w(P(n), {
				type: "error",
				description: k.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", $t, [S("aside", en, [w(P(l), {
				model: Y,
				rules: P(be),
				"label-position": "top",
				onSubmit: a[14] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					!h.articleId && P(K).enabled ? (A(), y(_e, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => Y.target_space_ids = e, P(K).update],
						options: I.value?.cms_create_targets,
						disabled: G.value,
						error: P(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(P(o), {
						label: "文章分类",
						prop: "category_id",
						error: P(Z).category_id,
						required: ""
					}, {
						default: B(() => [w(P(re), {
							modelValue: Ne.value,
							"onUpdate:modelValue": a[4] ||= (e) => Ne.value = e,
							options: Ae.value,
							placeholder: je.value ? "原分类：" + je.value.name + "（请选择二级分类）" : "请选择二级分类",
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
					a[37] ||= S("h3", null, "文章设置", -1),
					w(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(Z).content_source
					}, {
						default: B(() => [w(P(m), {
							modelValue: Y.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => Y.content_source = e,
							maxlength: 160,
							disabled: G.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(Z).author_name
					}, {
						default: B(() => [w(P(m), {
							modelValue: Y.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => Y.author_name = e,
							maxlength: 120,
							disabled: G.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(Z).sort_order
					}, {
						default: B(() => [w(P(ne), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[38] ||= S("h3", null, "发布设置", -1),
					w(P(o), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: P(Z).search_keywords
					}, {
						default: B(() => [w(P(m), {
							modelValue: Y.search_keywords,
							"onUpdate:modelValue": a[8] ||= (e) => Y.search_keywords = e,
							maxlength: 2e3,
							disabled: G.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: P(Z).helpful_enabled
					}, {
						default: B(() => [w(It, {
							modelValue: Y.helpful_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => Y.helpful_enabled = e,
							disabled: G.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "相关文章",
						prop: "related_content_ids",
						error: P(Z).related_content_ids
					}, {
						default: B(() => [S("div", tn, [
							w(P(m), {
								modelValue: Ee.value,
								"onUpdate:modelValue": a[10] ||= (e) => Ee.value = e,
								disabled: G.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: me(he(ke, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							w(P(p), {
								size: "sm",
								disabled: G.value,
								loading: $.value,
								onClick: ke
							}, {
								default: B(() => [...a[35] ||= [C("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							w(P(re), {
								modelValue: Y.related_content_ids,
								"onUpdate:modelValue": a[11] ||= (e) => Y.related_content_ids = e,
								options: Oe.value,
								multiple: "",
								clearable: "",
								disabled: G.value,
								"aria-label": "相关文章"
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							]),
							a[36] ||= S("p", { class: "article-editor__hint" }, " 最多 20 篇，按选择顺序展示。可关联草稿，前台须按发布状态过滤。 ", -1)
						])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(Z).is_enabled
					}, {
						default: B(() => [w(It, {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": a[12] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(Z).scheduled_local
					}, {
						default: B(() => [w(P(m), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": a[13] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !R.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[39] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", nn, [w(P(l), {
				model: Y,
				rules: P(be),
				"label-position": "top",
				onSubmit: a[18] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					w(P(o), {
						label: "标题",
						prop: "title",
						error: P(Z).title,
						required: ""
					}, {
						default: B(() => [w(P(m), {
							modelValue: Y.title,
							"onUpdate:modelValue": a[15] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(Z).summary
					}, {
						default: B(() => [V(S("textarea", {
							"onUpdate:modelValue": a[16] ||= (e) => Y.summary = e,
							"aria-invalid": !!P(Z).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-label": "文章摘要"
						}, null, 8, rn), [[pe, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(Z).body_html
					}, {
						default: B(() => [w(P(i), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": a[17] ||= (e) => Y.body_html = e,
							readonly: z.value,
							disabled: D.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": B(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(oe),
								"onUpdate:modelValue": n,
								onBusyChange: r,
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
			}, 8, ["model", "rules"])])])], 64)),
			w(P(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[22] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: B(() => [w(P(p), {
					variant: "primary",
					onClick: a[21] ||= (e) => se.value = !1
				}, {
					default: B(() => [...a[40] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: B(() => [w(P(l), {
					model: Y,
					rules: P(be),
					"label-position": "top",
					onSubmit: a[20] ||= he(() => {}, ["prevent"])
				}, {
					default: B(() => [w(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(Z).seo_description
					}, {
						default: B(() => [V(S("textarea", {
							ref_key: "seoInput",
							ref: ye,
							"onUpdate:modelValue": a[19] ||= (e) => Y.seo_description = e,
							"aria-invalid": !!P(Z).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-label": "SEO 描述"
						}, null, 8, an), [[pe, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[24] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${Y.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !D.value
			}, {
				"header-actions": B(() => [S("span", on, [w(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: B(() => [w(P(p), {
					disabled: D.value,
					onClick: a[23] ||= (e) => fe.value = !1
				}, {
					default: B(() => [...a[41] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "warning",
					loading: D.value,
					onClick: W
				}, {
					default: B(() => [...a[42] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [w(P(n), {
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
			w(P(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[27] ||= (e) => j.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[25] ||= (e) => j.value = !1 }, {
					default: B(() => [...a[43] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: a[26] ||= (e) => T("close")
				}, {
					default: B(() => [...a[44] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[29] ||= (e) => de.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[28] ||= (e) => de.value = !1 }, {
					default: B(() => [...a[45] ||= [C("取消", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Ve
				}, {
					default: B(() => [...a[46] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Wt));
	}
}), [["__scopeId", "data-v-d69db795"]]), cn = { class: "help-articles" }, ln = {
	key: 0,
	class: "help-statistics-note"
}, un = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let t = U(), { helpPublishStates: n, helpCategoryLabel: r, getHelpList: i, getHelpMetadata: a } = Pt(), { hasPermission: o } = U(), { formatDateTime: s } = U(), c = M(!1), l = M(), u = (e) => o([`cms_help:${e}`]), d = M(), ne = ye(a, (e) => {
			d.value = e;
		}), re = [
			...X(),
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
				formatter: (e, t) => t.category_path === void 0 ? r(d.value, e) : t.category_path ?? "—"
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
		], ie = v(() => [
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
		function _() {
			c.value = !1, f(), m();
		}
		return (e, r) => (A(), x("div", cn, [
			!c.value && P(t).mode === "platform" ? (A(), x("p", ln, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : b("", !0),
			c.value ? (A(), y(sn, {
				key: 1,
				"article-id": l.value,
				onClose: r[0] ||= (e) => c.value = !1,
				onSaved: _
			}, null, 8, ["article-id"])) : b("", !0),
			V(w(P(ee), O(P(ae), {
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
				"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": B(() => [u("add") ? (A(), y(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[1] ||= (e) => h()
				}, {
					icon: B(() => [w(P(g), {
						name: "plus",
						size: 14
					})]),
					default: B(() => [r[2] ||= C("新增文章", -1)]),
					_: 1
				})) : b("", !0)]),
				"cell-publish_status": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: B(() => [C(N(P(n).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": B(({ row: e }) => [C(N(P(s)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": B(({ row: e }) => [w(P(p), {
					size: "sm",
					"icon-only": "",
					title: u("edit") ? "编辑文章" : "文章详情",
					"aria-label": u("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => h(e.id)
				}, {
					default: B(() => [w(P(g), {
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
			}, 16), [[R, !c.value]])
		]));
	}
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function dn() {
	let e = U().request, t = "/cms/feedback", n = (n, r) => e.get({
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
var fn = { class: "feedback-page" }, pn = ["aria-busy"], mn = {
	key: 0,
	role: "status"
}, hn = { class: "feedback-info" }, gn = { class: "feedback-content" }, _n = {
	key: 0,
	class: "muted"
}, vn = { class: "attachment-title" }, yn = ["src", "alt"], bn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = dn(), { formatDateTime: l } = U(), d = M({
			scenes: [],
			issues: []
		}), ne = ye(r, (e) => {
			d.value = e;
		}), re = [
			...X(),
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
		], ie = v(() => [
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
		})), f = M(!1), m = M(!1), h = M(""), T = M(), E = M({}), D = M(""), k;
		async function se(e) {
			k?.abort();
			let t = new AbortController();
			k = t, T.value = void 0, E.value = {}, h.value = "", D.value = "", f.value = !0, m.value = !0;
			try {
				let n = await i(e, t.signal);
				t.signal.aborted || (T.value = n);
			} catch (e) {
				t.signal.aborted || (h.value = c(e));
			} finally {
				t.signal.aborted || (m.value = !1);
			}
		}
		async function le(e) {
			let t = k, n = T.value?.id;
			if (!(!t || !n || D.value)) {
				D.value = e, h.value = "";
				try {
					let r = await a(n, e, t.signal);
					!t.signal.aborted && /^data:image\/(png|jpeg|webp|svg\+xml|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/.test(r.data_url) && (E.value[e] = r.data_url);
				} catch (e) {
					t.signal.aborted || (h.value = c(e));
				} finally {
					t.signal.aborted || (D.value = "");
				}
			}
		}
		return z(f, (e) => {
			e || (k?.abort(), T.value = void 0, E.value = {}, h.value = "");
		}), ce(() => {
			k?.abort();
		}), (e, t) => (A(), x("div", fn, [w(P(ee), O(P(ae), {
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
			"cell-cms_source_type": B(({ row: e }) => [w(be, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: B(() => [C(N(P(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": B(({ row: e }) => [w(P(p), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => se(e.id)
			}, {
				default: B(() => [w(P(g), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), w(P(u), {
			modelValue: f.value,
			"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
			title: "反馈详情",
			subtitle: T.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: B(() => [w(P(p), { onClick: t[0] ||= (e) => f.value = !1 }, {
				default: B(() => [...t[14] ||= [C("关闭", -1)]]),
				_: 1
			})]),
			default: B(() => [S("div", {
				class: "feedback-detail",
				"aria-busy": m.value
			}, [
				m.value ? (A(), x("p", mn, "正在读取反馈…")) : b("", !0),
				h.value ? (A(), y(P(n), {
					key: 1,
					type: "error",
					closable: !1,
					description: h.value
				}, null, 8, ["description"])) : b("", !0),
				T.value && !m.value ? (A(), x(_, { key: 2 }, [
					S("dl", hn, [
						S("div", null, [t[2] ||= S("dt", null, "UID", -1), S("dd", null, N(T.value.public_user_id_snapshot), 1)]),
						S("div", null, [t[3] ||= S("dt", null, "用户账号", -1), S("dd", null, N(T.value.username_snapshot || "—"), 1)]),
						S("div", null, [t[4] ||= S("dt", null, "来源类型", -1), S("dd", null, N(P(s)(T.value.source_type)), 1)]),
						S("div", null, [t[5] ||= S("dt", null, "来源名称", -1), S("dd", null, N(T.value.source_name_snapshot || "—"), 1)]),
						S("div", null, [t[6] ||= S("dt", null, "业务场景", -1), S("dd", null, N(T.value.scene_name_snapshot), 1)]),
						S("div", null, [t[7] ||= S("dt", null, "问题分类", -1), S("dd", null, N(T.value.issue_category_name_snapshot), 1)]),
						S("div", null, [t[8] ||= S("dt", null, "联系方式（脱敏）", -1), S("dd", null, N(T.value.contact_display), 1)]),
						S("div", null, [t[9] ||= S("dt", null, "提交时间", -1), S("dd", null, N(P(l)(T.value.submitted_at)), 1)])
					]),
					S("section", null, [t[10] ||= S("h3", null, "反馈内容", -1), S("div", gn, N(T.value.content), 1)]),
					S("section", null, [
						S("h3", null, [t[11] ||= C(" 附件 ", -1), S("span", null, N(T.value.attachments?.length || 0), 1)]),
						T.value.attachments?.length ? b("", !0) : (A(), x("p", _n, "暂无附件")),
						(A(!0), x(_, null, de(T.value.attachments, (e) => (A(), x("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [S("div", vn, [S("span", null, N(e.original_name || "图片附件") + " · " + N(Math.ceil(e.byte_size / 1024)) + " KB", 1), w(P(p), {
							size: "sm",
							loading: D.value === e.id,
							onClick: (t) => le(e.id)
						}, {
							default: B(() => [...t[12] ||= [C("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), E.value[e.id] ? (A(), x("img", {
							key: 0,
							src: E.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, yn)) : b("", !0)]))), 128))
					]),
					t[13] ||= S("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : b("", !0)
			], 8, pn)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-41056a0a"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function xn() {
	let e = U().request, t = "/cms/announcement", n = (n, r = {}) => e.get({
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
var Sn = { class: "announcement-categories" }, Cn = ["aria-busy"], wn = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Tn = { class: "taxonomy-editor__field" }, En = { class: "taxonomy-editor__row" }, Dn = "分类", On = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = U(), { formatDateTime: r } = U(), { announcementError: i, deleteAnnouncement: a, getAnnouncementMetadata: s, getAnnouncementList: c, getAnnouncementDetail: ie, saveAnnouncement: ae } = xn(), f = (e) => t([`cms_announcement_category:${e}`]), h = M(), _ = M(), T = ye(s, (e) => {
			h.value = e;
		}), E = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...X(),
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
		], D = [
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
		], { proTableBindings: k, rows: se, reload: le, currentPage: j } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await J(() => c("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (j.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (fe.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: de, expanded: fe, groups: F, allExpanded: I, toggle: L, toggleAll: pe } = Y(se), R = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), z = ue(R()), V = ve(s, (e) => {
			_.value = e, e.categories.some((e) => e.id === z.parent_id && !e.parent_id) || (z.parent_id = "");
		}), { pending: me, failure: H } = V, ge = "", W = M(!1), G = M(!1), K = M(!1), Z = M(!1), xe = M(!1), Ce = M(""), we = M(!1), Te = M(""), Q = M(!1), Ee = v(() => !f(z.id ? "edit" : "add")), $ = v(() => K.value || Z.value), De = "", Oe;
		async function ke(e) {
			V.reset(), Oe?.abort(), Oe = new AbortController();
			let t = Oe;
			ge = "", Object.assign(z, R(), { id: e || "" }), Te.value = "", xe.value = !1, Ce.value = "", we.value = !1, W.value = !0, G.value = !0, De = JSON.stringify(z);
			try {
				if (_.value = await s(t.signal, V.scope(!e)), !e || t.signal.aborted) return;
				let n = await ie("categories", e, t.signal);
				if (_.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				ge = n.image_media_id || "", Object.assign(z, {
					image_media_id: ge,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), De = JSON.stringify(z);
			} catch (e) {
				t.signal.aborted || (we.value = !0, Te.value = i(e));
			} finally {
				t.signal.aborted || (G.value = !1);
			}
		}
		function Ae() {
			return $.value ? !1 : !G.value && !we.value && JSON.stringify(z) !== De ? (Q.value = !0, !1) : (Oe?.abort(), !0);
		}
		function je() {
			Ae() && (W.value = !1);
		}
		function Me() {
			Oe?.abort(), Q.value = !1, W.value = !1;
		}
		async function Ne() {
			if (!(Ee.value || $.value || G.value || we.value || me.value || H.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					Te.value = "请填写分类名称和排序";
					return;
				}
				K.value = !0, Te.value = "";
				try {
					await ae("categories", {
						target_space_ids: !z.id && V.enabled ? z.target_space_ids : void 0,
						name: z.name,
						parent_id: z.parent_id || null,
						...!z.parent_id && z.image_media_id && z.image_media_id !== ge ? { image_media_id: z.image_media_id } : {},
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), W.value = !1, d.success("保存成功"), await Promise.all([le(), Le()]);
				} catch (e) {
					Te.value = i(e);
				} finally {
					K.value = !1;
				}
			}
		}
		function Pe() {
			!z.id || !f("delete") || $.value || G.value || we.value || (Ce.value = "", xe.value = !0);
		}
		async function Fe() {
			if (!(!xe.value || !z.id || !f("delete") || $.value || G.value || we.value)) {
				Z.value = !0, Ce.value = "";
				try {
					await a("categories", z.id, z.row_version), xe.value = !1, W.value = !1, d.success("分类已删除"), await Promise.all([le(), Le()]);
				} catch (e) {
					Ce.value = i(e);
				} finally {
					Z.value = !1;
				}
			}
		}
		let Ie = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(_.value?.categories || []).filter((e) => !e.parent_id && e.id !== z.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Le = T.loadMetadata;
		return ce(() => {
			Oe?.abort();
		}), (e, t) => (A(), x("div", Sn, [
			w(P(ee), O(P(k), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Dn}管理`,
				data: P(de)
			}), {
				"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": B(() => [f("add") ? (A(), y(P(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => ke()
				}, {
					icon: B(() => [w(P(g), {
						name: "plus",
						size: 14
					})]),
					default: B(() => [C("新增" + N(Dn))]),
					_: 1
				})) : b("", !0), w(P(p), {
					size: "sm",
					disabled: !P(F).children.size,
					onClick: P(pe)
				}, {
					icon: B(() => [w(P(g), {
						name: P(I) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: B(() => [C(" " + N(P(I) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": B(({ row: e }) => [w(q, {
					name: e.name,
					child: e.parent_id != null,
					branch: P(F).children.has(e.id),
					expanded: P(fe).has(e.id),
					onToggle: (t) => P(L)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": B(({ row: e }) => [w(P(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Dn}` : `${Dn}详情`,
					"aria-label": f("edit") ? `编辑${Dn}` : `${Dn}详情`,
					onClick: (t) => ke(e.id)
				}, {
					default: B(() => [w(P(g), {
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
			w(P(u), {
				modelValue: W.value,
				"onUpdate:modelValue": t[7] ||= (e) => W.value = e,
				title: `${z.id ? "编辑" : "新增"}公告${Dn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ae
			}, {
				footer: B(() => [
					z.id && f("delete") ? (A(), y(P(p), {
						key: 0,
						variant: "danger",
						disabled: G.value || we.value || $.value,
						onClick: Pe
					}, {
						icon: B(() => [w(P(g), {
							name: "trash-2",
							size: 14
						})]),
						default: B(() => [t[13] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						disabled: $.value,
						onClick: je
					}, {
						default: B(() => [...t[14] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ee.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						variant: "primary",
						loading: K.value,
						disabled: G.value || we.value || Z.value || P(me) || !!P(H),
						onClick: Ne
					}, {
						default: B(() => [C("保存" + N(Dn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: B(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": G.value
				}, [
					G.value ? (A(), x("div", wn, [w(P(g), {
						name: "loader-circle",
						class: "announcement-spin",
						size: 24
					}), S("span", null, "正在读取" + N(Dn) + "...")])) : b("", !0),
					Te.value ? (A(), y(P(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Te.value
					}, null, 8, ["description"])) : b("", !0),
					!G.value && !we.value ? (A(), y(P(l), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: he(Ne, ["prevent"])
					}, {
						default: B(() => [
							!z.id && P(V).enabled ? (A(), y(_e, {
								key: 0,
								modelValue: z.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => z.target_space_ids = e, P(V).update],
								options: _.value?.cms_create_targets,
								disabled: $.value || Ee.value,
								error: P(H)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							z.id ? (A(), y(P(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: B(() => [w(P(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(P(o), {
								label: `${Dn}名称`,
								required: ""
							}, {
								default: B(() => [w(P(m), {
									modelValue: z.name,
									"onUpdate:modelValue": t[2] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: Ee.value || $.value,
									"aria-label": `${Dn}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(P(o), { label: "父分类" }, {
								default: B(() => [S("div", Tn, [w(P(re), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => z.parent_id = e,
									options: Ie.value,
									disabled: Ee.value || $.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[12] ||= S("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							z.parent_id ? b("", !0) : (A(), y(P(o), {
								key: 2,
								label: "分类图片"
							}, {
								default: B(() => [w(Nt, {
									modelValue: z.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => z.image_media_id = e,
									options: _.value?.category_image_presets || [],
									"group-name": "announcement-category-image",
									disabled: Ee.value || $.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							S("div", En, [w(P(o), {
								label: "前端排序",
								required: ""
							}, {
								default: B(() => [w(P(ne), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ee.value || $.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(P(o), { label: "启用状态" }, {
								default: B(() => [w(Se, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => z.is_enabled = e,
									disabled: Ee.value || $.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Cn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(P(u), {
				modelValue: xe.value,
				"onUpdate:modelValue": t[9] ||= (e) => xe.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Z.value
			}, {
				footer: B(() => [w(P(p), {
					disabled: Z.value,
					onClick: t[8] ||= (e) => xe.value = !1
				}, {
					default: B(() => [...t[15] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "danger",
					loading: Z.value,
					onClick: Fe
				}, {
					default: B(() => [...t[16] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [S("p", null, "确认删除分类“" + N(z.name) + "”？有关联公告或子分类的分类无法删除。", 1), Ce.value ? (A(), y(P(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Ce.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(P(u), {
				modelValue: Q.value,
				"onUpdate:modelValue": t[11] ||= (e) => Q.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: t[10] ||= (e) => Q.value = !1 }, {
					default: B(() => [...t[17] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Me
				}, {
					default: B(() => [...t[18] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-cc8f65d7"]]), kn = ["aria-busy"], An = { class: "article-editor__header" }, jn = { class: "article-editor__heading" }, Mn = { class: "article-editor__commands" }, Nn = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Pn = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Fn = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, In = {
	key: 1,
	class: "article-editor__failure"
}, Ln = {
	key: 0,
	class: "article-editor__error"
}, Rn = { class: "article-editor__body" }, zn = { class: "article-editor__settings" }, Bn = { class: "article-editor__content" }, Vn = ["aria-invalid", "disabled"], Hn = ["aria-invalid", "disabled"], Un = {
	class: "announcement-delete-dialog__icon",
	"aria-hidden": "true"
}, Wn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = U(), { announcementError: s, announcementCategoryLabel: c, deleteAnnouncement: ee, getAnnouncementDetail: te, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = xn(), f = t, h = r, T = M(!0), E = M(!1), D = M(!1), O = M(""), k = M(!1), se = M(!1), j = M(!1), de = M(!1), fe = M(U().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = M(), I = M("draft"), L = v(() => a(["cms_announcement:publish"])), R = v(() => !a([`cms_announcement:${f.articleId ? "edit" : "add"}`]) || !L.value && I.value !== "draft"), z = v(() => a(["cms_announcement:delete"]) && (L.value || I.value === "draft"));
		async function me() {
			if (!(!z.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await ee("articles", q.id, q.row_version), $ = JSON.stringify(q), d.success("公告已删除"), h("saved");
				} catch (e) {
					O.value = s(e), de.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let H = v(() => R.value || E.value), W = ve(ie, (e) => {
			F.value = e, e.categories.some((e) => e.id === q.category_id && e.parent_id && e.effective_enabled) || (q.category_id = "");
		}), { pending: G, failure: K } = W, q = ue({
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
		}), { editorRoot: J, seoInput: Y, fieldRules: X, fieldErrors: ye, pendingCount: be, saveError: Z, validateSave: xe, setSaveFailure: Se, focusFirstError: Ce, focusSeoError: we } = Me(q, () => F.value?.categories || [], "announcement", k), Te = v(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Q = v(() => F.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), Ee = v({
			get: () => Q.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), $ = "", De;
		function Oe(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function ke() {
			W.reset(), De?.abort(), De = new AbortController();
			let e = De;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (F.value = await ie(e.signal, W.scope(!f.articleId)), f.articleId) {
					let t = await te("articles", f.articleId, e.signal);
					if (F.value = await ie(e.signal, { space_id: String(t.space_id) }), fe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					q.scheduled_local = t.publish_status === "scheduled" ? Oe(t.scheduled_at) : "", I.value = t.publish_status;
				}
				$ = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (O.value = s(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ae = () => !T.value && !D.value && $ !== JSON.stringify(q);
		function je() {
			Ae() ? se.value = !0 : h("close");
		}
		function Ne() {
			I.value === "draft" ? Fe("draft") : j.value = !0;
		}
		function Pe() {
			j.value = !1, Fe("draft");
		}
		async function Fe(e) {
			if (H.value || T.value || D.value || G.value || K.value || (O.value = "", !await xe(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ae("articles", {
					...q,
					target_space_ids: !q.id && W.enabled ? q.target_space_ids : void 0,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), $ = JSON.stringify(q), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), h("saved");
			} catch (e) {
				Se(e);
			} finally {
				E.value = !1;
			}
			be.value && await Ce();
		}
		function Ie(e) {
			O.value = s(e);
		}
		let Le = (e) => {
			Ae() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && (!Ae() || window.confirm("公告有未保存的修改，确定离开？"))), le(() => {
			ke(), window.addEventListener("beforeunload", Le);
		}), ce(() => {
			De?.abort(), window.removeEventListener("beforeunload", Le);
		}), (r, a) => (A(), x("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", An, [
				w(P(p), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: E.value,
					onClick: je
				}, {
					default: B(() => [w(P(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", jn, [S("h2", null, N(t.articleId ? "编辑公告" : "新增公告"), 1), S("span", null, N(F.value?.source_locale || "zh-CN") + " · " + N(fe.value), 1)]),
				S("div", Mn, [
					t.articleId && z.value ? (A(), y(P(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: a[0] ||= (e) => de.value = !0
					}, {
						default: B(() => [...a[27] ||= [C("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(P(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => k.value = !0
					}, {
						icon: B(() => [w(P(g), {
							name: "search",
							size: 14
						})]),
						default: B(() => [a[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					R.value ? b("", !0) : (A(), y(P(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || P(G) || !!P(K),
						onClick: Ne
					}, {
						icon: B(() => [w(P(g), {
							name: "save",
							size: 14
						})]),
						default: B(() => [a[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					P(Z) ? (A(), x("span", Nn, N(P(Z)), 1)) : b("", !0),
					!R.value && P(be) ? (A(), x("span", Pn, "还有 " + N(P(be)) + " 项待完善", 1)) : b("", !0),
					!R.value && L.value ? (A(), y(P(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || P(G) || !!P(K),
						loading: E.value,
						onClick: a[2] ||= (e) => Fe(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: B(() => [w(P(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: B(() => [C(N(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (A(), x("div", Fn, [w(P(g), {
				name: "loader-circle",
				class: "announcement-spin",
				size: 28
			}), a[30] ||= S("span", null, "正在读取公告资料...", -1)])) : D.value ? (A(), x("div", In, [w(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(P(p), { onClick: ke }, {
				default: B(() => [...a[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (A(), x(_, { key: 2 }, [O.value ? (A(), x("div", Ln, [w(P(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", Rn, [S("aside", zn, [w(P(l), {
				model: q,
				rules: P(X),
				"label-position": "top",
				onSubmit: a[11] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					!f.articleId && P(W).enabled ? (A(), y(_e, {
						key: 0,
						modelValue: q.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => q.target_space_ids = e, P(W).update],
						options: F.value?.cms_create_targets,
						disabled: H.value,
						error: P(K)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(P(o), {
						label: "公告分类",
						prop: "category_id",
						error: P(ye).category_id,
						required: ""
					}, {
						default: B(() => [w(P(re), {
							modelValue: Ee.value,
							"onUpdate:modelValue": a[4] ||= (e) => Ee.value = e,
							options: Te.value,
							placeholder: Q.value ? "原分类：" + Q.value.name + "（一级）" : "请选择二级分类",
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
					a[32] ||= S("h3", null, "公告设置", -1),
					w(P(o), {
						label: "内容来源",
						prop: "content_source",
						error: P(ye).content_source
					}, {
						default: B(() => [w(P(m), {
							modelValue: q.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: H.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "作者署名",
						prop: "author_name",
						error: P(ye).author_name
					}, {
						default: B(() => [w(P(m), {
							modelValue: q.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: H.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "前端排序",
						prop: "sort_order",
						error: P(ye).sort_order
					}, {
						default: B(() => [w(P(ne), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: H.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= S("h3", null, "发布设置", -1),
					w(P(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: P(ye).helpful_enabled
					}, {
						default: B(() => [w(It, {
							modelValue: q.helpful_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => q.helpful_enabled = e,
							disabled: H.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: P(ye).is_enabled
					}, {
						default: B(() => [w(It, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => q.is_enabled = e,
							disabled: H.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: P(ye).scheduled_local
					}, {
						default: B(() => [w(P(m), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: H.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", Bn, [w(P(l), {
				model: q,
				rules: P(X),
				"label-position": "top",
				onSubmit: a[15] ||= he(() => {}, ["prevent"])
			}, {
				default: B(() => [
					w(P(o), {
						label: "标题",
						prop: "title",
						error: P(ye).title,
						required: ""
					}, {
						default: B(() => [w(P(m), {
							modelValue: q.title,
							"onUpdate:modelValue": a[12] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: H.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "摘要",
						prop: "summary",
						error: P(ye).summary
					}, {
						default: B(() => [V(S("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => q.summary = e,
							"aria-invalid": !!P(ye).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: H.value,
							"aria-label": "公告摘要"
						}, null, 8, Vn), [[pe, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(P(o), {
						label: "正文",
						prop: "body_html",
						error: P(ye).body_html
					}, {
						default: B(() => [w(P(i), {
							modelValue: q.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => q.body_html = e,
							readonly: R.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": B(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: P(oe),
								"onUpdate:modelValue": n,
								onBusyChange: r,
								onError: Ie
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
			w(P(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[19] ||= (e) => k.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: B(() => [w(P(p), {
					variant: "primary",
					onClick: a[18] ||= (e) => k.value = !1
				}, {
					default: B(() => [...a[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: B(() => [w(P(l), {
					model: q,
					rules: P(X),
					"label-position": "top",
					onSubmit: a[17] ||= he(() => {}, ["prevent"])
				}, {
					default: B(() => [w(P(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: P(ye).seo_description
					}, {
						default: B(() => [V(S("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": a[16] ||= (e) => q.seo_description = e,
							"aria-invalid": !!P(ye).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: H.value,
							"aria-label": "SEO 描述"
						}, null, 8, Hn), [[pe, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[21] ||= (e) => de.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": B(() => [S("span", Un, [w(P(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: B(() => [w(P(p), {
					disabled: E.value,
					onClick: a[20] ||= (e) => de.value = !1
				}, {
					default: B(() => [...a[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "warning",
					loading: E.value,
					onClick: me
				}, {
					default: B(() => [...a[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: B(() => [w(P(n), {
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
			w(P(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[24] ||= (e) => se.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[22] ||= (e) => se.value = !1 }, {
					default: B(() => [...a[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: a[23] ||= (e) => h("close")
				}, {
					default: B(() => [...a[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(P(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[26] ||= (e) => j.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: B(() => [w(P(p), { onClick: a[25] ||= (e) => j.value = !1 }, {
					default: B(() => [...a[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(P(p), {
					variant: "primary",
					onClick: Pe
				}, {
					default: B(() => [...a[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, kn));
	}
}), [["__scopeId", "data-v-84a74579"]]), Gn = { class: "announcement-articles" }, Kn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = U(), { formatDateTime: n } = U(), { announcementPublishStates: r, announcementCategoryLabel: i, getAnnouncementList: a, getAnnouncementMetadata: o } = xn(), s = M(!1), c = M(), l = (e) => t([`cms_announcement:${e}`]), u = M(), d = ye(o, (e) => {
			u.value = e;
		}), ne = [
			...X(),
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
				formatter: (e, t) => t.category_path === void 0 ? i(u.value, e) : t.category_path ?? "—"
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
		], re = v(() => [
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
		return (e, t) => (A(), x("div", Gn, [s.value ? (A(), y(Wn, {
			key: 0,
			"article-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), V(w(P(ee), O(P(ie), {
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
			"cell-cms_source_type": B(({ row: e }) => [w(be, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": B(() => [l("add") ? (A(), y(P(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: B(() => [w(P(g), {
					name: "plus",
					size: 14
				})]),
				default: B(() => [t[2] ||= C("新增公告", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: B(() => [C(N(P(r).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": B(({ row: e }) => [w(P(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: B(() => [C(N(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": B(({ row: e }) => [C(N(P(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": B(({ row: e }) => [w(P(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑公告" : "公告详情",
				"aria-label": l("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => m(e.id)
			}, {
				default: B(() => [w(P(g), {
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
		}, 16), [[R, !s.value]])]));
	}
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function qn() {
	let e = U().request, t = "/cms/translations";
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
function Jn() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
var Yn = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, Xn = (e, t) => `${e}:${t}`;
function Zn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[Xn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function Qn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [Xn(e.key, t.locale), t.text])));
}
function $n(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var er = (e) => !!e && ["queued", "running"].includes(e.status), tr = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, nr = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function rr(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var ir = ["aria-busy"], ar = { class: "translation-toolbar surface" }, or = { class: "translation-title" }, sr = { class: "translation-title__icon" }, cr = { class: "translation-progress" }, lr = { class: "translation-toolbar__actions" }, ur = { class: "source-language" }, dr = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, fr = { key: 0 }, pr = { key: 1 }, mr = ["title"], hr = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, gr = [
	"disabled",
	"title",
	"onClick"
], _r = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, vr = { class: "module-count" }, yr = { class: "translation-workspace surface" }, br = { class: "content-browser" }, xr = { class: "content-browser__header" }, Sr = ["aria-busy"], Cr = {
	key: 0,
	class: "region-status",
	role: "status"
}, wr = [
	"aria-current",
	"disabled",
	"onClick"
], Tr = { class: "content-item__text" }, Er = ["title"], Dr = {
	key: 0,
	class: "region-status"
}, Or = { class: "content-browser__footer" }, kr = ["aria-busy"], Ar = {
	key: 0,
	class: "editor-state",
	role: "status"
}, jr = { class: "translation-editor__header" }, Mr = { class: "translation-editor__title" }, Nr = { key: 0 }, Pr = ["title"], Fr = { class: "source-field" }, Ir = { class: "section-heading" }, Lr = [
	"value",
	"rows",
	"aria-label"
], Rr = { class: "section-heading target-heading" }, zr = {
	key: 0,
	class: "empty-source"
}, Br = {
	key: 1,
	class: "empty-source"
}, Vr = ["data-locale"], Hr = { class: "target-field__heading" }, Ur = ["for"], Wr = {
	key: 0,
	class: "status-stale"
}, Gr = {
	key: 1,
	class: "status-ready"
}, Kr = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"maxlength",
	"disabled",
	"dir",
	"placeholder"
], qr = { class: "target-field__count" }, Jr = {
	key: 2,
	class: "editor-state"
}, Yr = { class: "job-confirm" }, Xr = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { cancelTranslationJob: i, createTranslationJob: l, getTranslationDetail: ee, getTranslationJob: te, getTranslationList: ne, getTranslationMetadata: ae, getTranslationSettings: f, saveTranslations: h, saveTranslationSettings: T, testTranslationConnection: E } = qn(), { hasPermission: D } = U(), O = M(), j = M(""), ue = M("news:content"), fe = M([]), F = M(), I = M(""), L = M("title"), R = M(""), z = M(""), he = M(1), H = M(0), W = M({}), _e = M(!1), ve = M(!1), G = M(!1), K = M(!1), q = M(""), J = M(""), Y = M(), X = M(null), ye = M(!1), be = M(!1), Z = {
			load: () => f(j.value, Ae.signal),
			save: (e, t) => {
				if (Le.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return T(e, t);
			},
			testConnection: (e, t) => E(e.space_id, e.space_revision, t)
		}, xe = M(!1), Se = M("field"), Ce = M([]), we = M(""), Te = M(!1), Q = M(!1), Ee, $, De, Oe, ke, Ae = new AbortController(), je, Me = "", Ne = v(() => D(["cms_translation:edit"])), Pe = v(() => D(["cms_translation:config"])), Fe = v(() => D(["cms_translation:translate"])), Ie = v(() => K.value || be.value || Te.value), Le = v(() => Zn(F.value, W.value).length > 0), Re = v(() => Yn(O.value?.done || 0, O.value?.total || 0)), ze = v(() => ({
			space_id: j.value,
			module: ue.value.split(":")[0],
			kind: ue.value.endsWith(":category") ? "category" : "content"
		})), Be = v(() => O.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), Ve = v(() => O.value?.locales.filter((e) => e.code !== O.value?.source_locale) || []), He = v(() => Ve.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ue = v(() => O.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), We = v(() => He.value.filter((e) => Ze(String(e.value)))), Ge = v(() => O.value?.locales.find((e) => e.code === O.value?.source_locale)?.label || O.value?.source_locale || "简体中文"), Ke = v(() => F.value?.fields.find((e) => e.key === L.value)), qe = v(() => {
			let e = O.value?.modules.find((e) => e.key === ue.value);
			return e?.kind === "category" ? `${O.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Je = v(() => {
			let e = [];
			for (let t of O.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Ye = v(() => !!j.value && O.value?.space_enabled && !!O.value.target_locales.length && !er(X.value) && !Ie.value && !Le.value && !_e.value && !ve.value), Xe = v(() => X.value ? Yn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (X.value?.counts[t] || 0), 0) + (er(X.value) ? 0 : X.value.counts.failed || 0), X.value.total) : 0), Ze = (e) => O.value?.target_locales.includes(e) ?? !1, Qe = (e) => O.value?.locales.find((t) => t.code === e), $e = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function et(e) {
			Ie.value || (Le.value ? (Ee = e, Q.value = !0) : e());
		}
		function tt() {
			let e = Ee;
			Ee = void 0, Q.value = !1, W.value = F.value ? Qn(F.value) : {}, e?.();
		}
		function nt() {
			Q.value = !1, Ee = void 0, ke?.(!1), ke = void 0;
		}
		function rt(e) {
			e !== j.value && et(() => {
				j.value = e, R.value = "", z.value = "", he.value = 1, X.value = null, ct();
			});
		}
		function it(e) {
			e.available && ue.value !== e.key && et(() => {
				ue.value = e.key, R.value = "", z.value = "", he.value = 1, ut();
			});
		}
		function at(e) {
			et(() => {
				he.value = e, ut();
			});
		}
		function ot() {
			et(() => {
				z.value = R.value.trim(), he.value = 1, ut();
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
			_e.value = !0, q.value = "";
			try {
				let t = await ae(j.value || void 0, e.signal);
				if (e.signal.aborted) return;
				O.value = t, j.value = t.space_id || "", await ut(), vt();
			} catch (t) {
				e.signal.aborted || (q.value = rr(t));
			} finally {
				e.signal.aborted || (_e.value = !1);
			}
		}
		async function lt() {
			let e = j.value;
			if (e) try {
				let t = await ae(e, Ae.signal);
				e === j.value && (O.value = t);
			} catch {}
		}
		async function ut() {
			$?.abort(), De?.abort();
			let e = $ = new AbortController();
			if (ve.value = !0, G.value = !1, F.value = void 0, I.value = "", W.value = {}, q.value = "", !j.value) {
				fe.value = [], H.value = 0, ve.value = !1;
				return;
			}
			let t = { ...ze.value };
			try {
				let n = await ne(t, z.value, he.value, e.signal);
				if (e.signal.aborted) return;
				fe.value = n.lists, H.value = n.count, fe.value[0] && await dt(fe.value[0].id);
			} catch (t) {
				e.signal.aborted || (fe.value = [], H.value = 0, q.value = rr(t));
			} finally {
				e.signal.aborted || (ve.value = !1);
			}
		}
		async function dt(e) {
			De?.abort();
			let t = De = new AbortController();
			G.value = !0, I.value = e, F.value = void 0, W.value = {}, q.value = "";
			try {
				let n = await ee({ ...ze.value }, e, t.signal);
				if (t.signal.aborted) return;
				F.value = n, W.value = Qn(n), n.fields.some((e) => e.key === L.value) || (L.value = n.fields[0]?.key || ""), Y.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (q.value = rr(e));
			} finally {
				t.signal.aborted || (G.value = !1);
			}
		}
		async function ft() {
			if (!F.value || !Ne.value || Ie.value) return;
			let e = Zn(F.value, W.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					q.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				K.value = !0, q.value = "";
				try {
					let t = await h({ ...ze.value }, F.value.id, e);
					F.value = t, W.value = Qn(t);
					let n = fe.value.findIndex((e) => e.id === t.id);
					n >= 0 && (fe.value[n] = t), d.success("翻译已保存"), lt();
				} catch (e) {
					q.value = rr(e);
				} finally {
					K.value = !1;
				}
			}
		}
		async function pt(e) {
			J.value = e, await k();
			let t = Y.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function mt() {
			Pe.value && j.value && !Le.value ? ye.value = !0 : Le.value && d.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function ht(e) {
			Se.value = e, Ce.value = [...O.value?.target_locales || []], we.value = "", Me = Jn(), xe.value = !0;
		}
		async function gt() {
			if (!(!Ce.value.length || Te.value)) {
				Te.value = !0, we.value = "";
				try {
					let e = await l({ ...ze.value }, {
						request_key: Me,
						target_locales: Ce.value,
						...Se.value === "field" ? {
							id: I.value,
							field_name: L.value
						} : { keyword: z.value }
					});
					X.value = e.job, xe.value = !1, d.success("翻译任务已提交"), _t();
				} catch (e) {
					we.value = rr(e);
				} finally {
					Te.value = !1;
				}
			}
		}
		function _t() {
			clearTimeout(je), er(X.value) && (je = setTimeout(() => {
				vt();
			}, 3e3));
		}
		async function vt() {
			let e = j.value;
			if (!e || Ae.signal.aborted) return;
			let t = er(X.value);
			try {
				let n = await te(e, Ae.signal);
				if (e !== j.value) return;
				X.value = n.job, t && !er(X.value) && (await lt(), !Le.value && !Ie.value && I.value && await dt(I.value));
			} catch {}
			_t();
		}
		async function yt() {
			if (X.value) try {
				let e = await i(j.value, X.value.id);
				X.value = e.job, clearTimeout(je), lt();
			} catch (e) {
				q.value = rr(e);
			}
		}
		function bt(e) {
			(Le.value || Ie.value) && (e.preventDefault(), e.returnValue = "");
		}
		return ge(() => !Le.value && !Ie.value || !Ie.value && new Promise((e) => {
			ke?.(!1), ke = e, Ee = () => {
				ke = void 0, e(!0);
			}, Q.value = !0;
		})), le(() => {
			window.addEventListener("beforeunload", bt), ct();
		}), ce(() => {
			ke?.(!1), Ae.abort(), $?.abort(), De?.abort(), Oe?.abort(), clearTimeout(je), window.removeEventListener("beforeunload", bt);
		}), (e, i) => (A(), x("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": _e.value
		}, [
			S("header", ar, [S("div", or, [S("span", sr, [w(P(g), {
				name: "globe",
				size: 21
			})]), S("div", null, [i[15] ||= S("h1", null, "语言翻译管理", -1), S("div", cr, [
				S("strong", null, N(Re.value) + "%", 1),
				w(P(c), {
					percentage: Re.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				S("span", null, N(O.value?.done.toLocaleString() || 0) + " / " + N(O.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), S("div", lr, [
				w(P(re), {
					"model-value": j.value,
					options: Be.value,
					size: "sm",
					disabled: _e.value || Ie.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": i[0] ||= (e) => rt(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				S("span", ur, [i[16] ||= C("内容源语言 ", -1), S("b", null, N(Ge.value), 1)]),
				Pe.value ? (A(), y(P(t), {
					key: 0,
					disabled: !j.value || Ie.value,
					onClick: mt
				}, null, 8, ["disabled"])) : b("", !0),
				Fe.value ? (A(), y(P(p), {
					key: 1,
					size: "sm",
					disabled: !Ye.value,
					onClick: i[1] ||= (e) => ht("batch")
				}, {
					icon: B(() => [w(P(g), {
						name: "rocket",
						size: 14
					})]),
					default: B(() => [i[17] ||= C("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Fe.value ? (A(), y(P(p), {
					key: 2,
					size: "sm",
					disabled: !Ye.value || !F.value || !Ke.value?.translatable,
					onClick: i[2] ||= (e) => ht("field")
				}, {
					icon: B(() => [w(P(g), {
						name: "globe",
						size: 14
					})]),
					default: B(() => [i[18] ||= C("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Ne.value ? (A(), y(P(p), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: K.value,
					disabled: !Le.value || Ie.value || !O.value?.space_enabled,
					onClick: ft
				}, {
					icon: B(() => [w(P(g), {
						name: "save",
						size: 14
					})]),
					default: B(() => [i[19] ||= C("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : b("", !0)
			])]),
			q.value ? (A(), y(P(n), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: i[3] ||= (e) => q.value = ""
			}, {
				default: B(() => [C(N(q.value), 1)]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.space_enabled && j.value ? (A(), y(P(n), {
				key: 1,
				type: "warning"
			}, {
				default: B(() => [...i[20] ||= [C("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.target_locales.length && j.value ? (A(), y(P(n), {
				key: 2,
				type: "info"
			}, {
				default: B(() => [...i[21] ||= [C("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			X.value ? (A(), x("div", dr, [
				w(P(g), {
					name: P(er)(X.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				S("strong", null, N(P(tr)[X.value.status] || X.value.status), 1),
				S("span", null, "任务 #" + N(X.value.id), 1),
				w(P(c), {
					percentage: Xe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				S("span", null, [
					C(N(X.value.counts.succeeded || 0) + " / " + N(X.value.total) + " 已完成", 1),
					X.value.counts.failed ? (A(), x("span", fr, " · " + N(X.value.counts.failed) + " 失败", 1)) : b("", !0),
					X.value.counts.skipped ? (A(), x("span", pr, " · " + N(X.value.counts.skipped) + " 冲突跳过", 1)) : b("", !0)
				]),
				P(er)(X.value) && Fe.value ? (A(), y(P(p), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Ie.value,
					onClick: yt
				}, {
					default: B(() => [...i[22] ||= [C("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (A(), y(P(p), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: i[4] ||= (e) => X.value = null
				}, {
					default: B(() => [...i[23] ||= [C("收起", -1)]]),
					_: 1
				})),
				X.value.errors.length ? (A(), x("span", {
					key: 2,
					class: "translation-job__error",
					title: X.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, N(X.value.errors[0].error_code) + "（可重新提交补翻）", 9, mr)) : b("", !0)
			])) : b("", !0),
			S("div", hr, [(A(!0), x(_, null, de(Ve.value, (e) => (A(), x("button", {
				key: e.code,
				type: "button",
				class: se(["language-card", {
					"is-active": J.value === e.code,
					"is-disabled": !Ze(e.code)
				}]),
				disabled: !Ze(e.code),
				title: Ze(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => pt(e.code)
			}, [
				S("span", null, N(e.flag), 1),
				S("span", null, N(e.label), 1),
				S("strong", null, N(Ze(e.code) ? P(Yn)(e.done, e.total) + "%" : "未启用"), 1),
				w(P(c), {
					percentage: P(Yn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, gr))), 128))]),
			S("nav", _r, [(A(!0), x(_, null, de(Je.value, (e) => (A(), x("div", {
				key: e[0].module,
				class: "module-group"
			}, [(A(!0), x(_, null, de(e, (e) => (A(), y(P(p), {
				key: e.key,
				variant: ue.value === e.key ? "primary" : "text",
				plain: ue.value === e.key,
				size: "sm",
				disabled: !e.available || Ie.value,
				title: e.reason,
				"aria-pressed": ue.value === e.key,
				onClick: (t) => it(e)
			}, {
				default: B(() => [
					e.kind === "category" ? b("", !0) : (A(), y(P(g), {
						key: 0,
						name: $e(e.module),
						size: 14
					}, null, 8, ["name"])),
					C(N(e.label), 1),
					S("span", vr, N(e.count), 1)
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
			S("main", yr, [S("aside", br, [
				S("div", xr, [S("div", null, [S("strong", null, N(qe.value), 1), S("span", null, N(H.value) + " 条" + N(ze.value.kind === "category" ? "分类" : "内容"), 1)]), w(P(m), {
					modelValue: R.value,
					"onUpdate:modelValue": i[5] ||= (e) => R.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: me(ot, ["enter"])
				}, {
					prefix: B(() => [w(P(g), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				S("div", {
					class: "content-browser__list",
					"aria-busy": ve.value
				}, [ve.value ? (A(), x("p", Cr, "加载内容中…")) : (A(), x(_, { key: 1 }, [(A(!0), x(_, null, de(fe.value, (e) => (A(), x("button", {
					key: e.id,
					type: "button",
					class: se(["content-item", { "is-selected": I.value === e.id }]),
					"aria-current": I.value === e.id ? "true" : void 0,
					disabled: Ie.value,
					onClick: (t) => st(e.id)
				}, [S("span", Tr, [S("strong", { title: e.title }, N(e.title), 9, Er), S("small", null, N(P(nr)[e.publish_status || ""] || "分类") + " · " + N(e.done) + "/" + N(e.total), 1)]), w(P(c), {
					type: "circle",
					percentage: P(Yn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, wr))), 128)), fe.value.length ? b("", !0) : (A(), x("p", Dr, N(z.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, Sr),
				S("footer", Or, [
					w(P(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: he.value <= 1 || ve.value || Ie.value,
						onClick: i[6] ||= (e) => at(he.value - 1)
					}, {
						default: B(() => [w(P(g), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					S("span", null, N(he.value) + " / " + N(Math.max(1, Math.ceil(H.value / 30))), 1),
					w(P(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: he.value * 30 >= H.value || ve.value || Ie.value,
						onClick: i[7] ||= (e) => at(he.value + 1)
					}, {
						default: B(() => [w(P(g), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), S("section", {
				class: "translation-editor",
				"aria-busy": G.value
			}, [G.value ? (A(), x("div", Ar, [w(P(g), {
				name: "loader-circle",
				size: 28
			}), i[24] ||= S("p", null, "加载译文中…", -1)])) : F.value ? (A(), x(_, { key: 1 }, [S("header", jr, [S("div", Mr, [S("span", null, [C(N(qe.value) + " ", 1), Le.value ? (A(), x("em", Nr, "有未保存修改")) : b("", !0)]), S("h2", { title: F.value.title }, N(F.value.title), 9, Pr)]), w(P(r), {
				modelValue: L.value,
				"onUpdate:modelValue": i[8] ||= (e) => L.value = e
			}, {
				default: B(() => [(A(!0), x(_, null, de(F.value.fields, (e) => (A(), y(P(a), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? P($n)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ke.value ? (A(), x("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: Y
			}, [
				S("section", Fr, [S("div", Ir, [S("strong", null, [C(N(Ge.value) + " ", 1), w(P(oe), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: B(() => [...i[25] ||= [C("内容源语言", -1)]]),
					_: 1
				})]), i[26] ||= S("span", null, "只读原文", -1)]), S("textarea", {
					value: Ke.value.source,
					readonly: "",
					rows: Ke.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ke.value.label}`
				}, null, 8, Lr)]),
				S("div", Rr, [i[27] ||= S("strong", null, "目标语言", -1), S("span", null, N(F.value.fields.find((e) => e.key === L.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ke.value.translatable ? Ke.value.translations.length ? (A(), x("div", {
					key: 2,
					class: se(["target-grid", { "is-body": L.value === "body_html" }])
				}, [(A(!0), x(_, null, de(Ke.value.translations, (e) => (A(), x("div", {
					key: e.locale,
					class: se(["target-field", { "is-focused": J.value === e.locale }]),
					"data-locale": e.locale
				}, [
					S("div", Hr, [S("label", { for: `translation-${L.value}-${e.locale}` }, [C(N(Qe(e.locale)?.native || e.locale) + " ", 1), S("small", null, N(e.locale), 1)], 8, Ur), e.status === "stale" ? (A(), x("span", Wr, "原文已更新")) : e.status === "ready" ? (A(), x("span", Gr, N(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : b("", !0)]),
					V(S("textarea", {
						id: `translation-${L.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => W.value[P(Xn)(L.value, e.locale)] = t,
						class: "translation-textarea",
						rows: L.value === "body_html" ? 10 : 2,
						maxlength: Ke.value.max_length,
						disabled: !Ne.value || !O.value?.space_enabled || Ie.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${Qe(e.locale)?.native || e.locale}翻译${L.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Kr), [[pe, W.value[P(Xn)(L.value, e.locale)]]]),
					S("div", qr, N((W.value[P(Xn)(L.value, e.locale)] || "").length.toLocaleString()) + " / " + N(Ke.value.max_length.toLocaleString()), 1)
				], 10, Vr))), 128))], 2)) : (A(), x("div", Br, " 请先在“翻译配置”中启用目标语言。 ")) : (A(), x("div", zr, [w(P(g), {
					name: "info",
					size: 18
				}), i[28] ||= C("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : b("", !0)], 64)) : (A(), x("div", Jr, [w(P(ie), { description: q.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), q.value ? (A(), y(P(p), {
				key: 0,
				size: "sm",
				onClick: ct
			}, {
				default: B(() => [...i[29] ||= [C("重新加载", -1)]]),
				_: 1
			})) : b("", !0)]))], 8, kr)]),
			w(P(s), {
				modelValue: ye.value,
				"onUpdate:modelValue": i[9] ||= (e) => ye.value = e,
				actions: Z,
				locales: Ue.value,
				onBusy: i[10] ||= (e) => be.value = e,
				onSaved: ct
			}, null, 8, ["modelValue", "locales"]),
			w(P(u), {
				modelValue: xe.value,
				"onUpdate:modelValue": i[13] ||= (e) => xe.value = e,
				title: Se.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !Te.value
			}, {
				footer: B(() => [w(P(p), {
					size: "sm",
					disabled: Te.value,
					onClick: i[12] ||= (e) => xe.value = !1
				}, {
					default: B(() => [...i[31] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(P(p), {
					variant: "primary",
					size: "sm",
					loading: Te.value,
					disabled: !Ce.value.length,
					onClick: gt
				}, {
					default: B(() => [...i[32] ||= [C("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: B(() => [S("div", Yr, [
					S("p", null, N(Se.value === "field" ? `当前内容的「${Ke.value?.label}」` : `当前空间「${qe.value}」${z.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					w(P(o), { label: "目标语言" }, {
						default: B(() => [w(P(re), {
							modelValue: Ce.value,
							"onUpdate:modelValue": i[11] ||= (e) => Ce.value = e,
							options: We.value,
							multiple: "",
							filterable: "",
							"max-tag-count": 5,
							disabled: Te.value
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}),
					w(P(n), { type: "warning" }, {
						default: B(() => [...i[30] ||= [C("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					we.value ? (A(), y(P(n), {
						key: 0,
						type: "error"
					}, {
						default: B(() => [C(N(we.value), 1)]),
						_: 1
					})) : b("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			w(P(u), {
				modelValue: Q.value,
				"onUpdate:modelValue": i[14] ||= (e) => Q.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: nt
			}, {
				footer: B(() => [w(P(p), {
					size: "sm",
					onClick: nt
				}, {
					default: B(() => [...i[33] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(P(p), {
					size: "sm",
					variant: "warning",
					onClick: tt
				}, {
					default: B(() => [...i[34] ||= [C("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, ir));
	}
}), [["__scopeId", "data-v-d03815fd"]]), Zr = {
	key: 0,
	class: "mm-cms-site"
}, Qr = ["disabled"], $r = ["value"], ei = {
	key: 1,
	role: "alert"
}, ti = {
	key: 2,
	role: "status"
}, ni = { key: 3 }, ri = ["disabled"], ii = /*#__PURE__*/ h(/* @__PURE__ */ T({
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
			"news/categories": De,
			"news/list": Xe,
			"academy/categories": it,
			"academy/courses": Ot,
			"help/categories": Ut,
			"help/articles": un,
			"feedback/list": bn,
			"announcement/categories": On,
			"announcement/list": Kn,
			"localization/translations": Xr
		}, r = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, i = M(!1), a = M(0), o = M([]), s = M(""), c = M(""), l = M(t.runtime.mode === "white_label" && !r), ee = M(!1), u = v(() => o.value.find((e) => e.site_id === s.value)), te = v(() => n[t.page]), d = v(() => t.runtime.hasPermission([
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
		let oe = W(t.runtime, ae);
		z(s, () => {
			!r || ie || (oe.invalidate(), oe = W(t.runtime, ae, u.value?.space_id ?? null), a.value++);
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
		j(H, {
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
					oe.invalidate(), oe = W(t.runtime, ae, n.cms_context.space_id), ae(n.cms_context), a.value++;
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
		}), (t, n) => (A(), x("section", { class: se(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!P(r) || i.value) ? (A(), x("header", Zr, [S("label", null, [n[1] ||= C("内容站点 ", -1), V(S("select", {
			"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
			disabled: l.value
		}, [(A(!0), x(_, null, de(o.value, (e) => (A(), x("option", {
			key: e.site_id,
			value: e.site_id
		}, N(e.label), 9, $r))), 128))], 8, Qr), [[L, s.value]])]), n[2] ||= S("span", null, "各站点内容独立管理", -1)])) : b("", !0), c.value ? (A(), x("p", ei, N(c.value), 1)) : l.value ? (A(), x("p", ti, "正在加载站点…")) : e.runtime.mode === "white_label" && (!P(r) || i.value) && !u.value?.space_id ? (A(), x("div", ni, [S("p", null, N(u.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), u.value && d.value ? (A(), x("button", {
			key: 0,
			type: "button",
			disabled: ee.value,
			onClick: m
		}, "初始化空内容空间", 8, ri)) : b("", !0)])) : (A(), y(fe(te.value), { key: `${e.page}:${e.identityKey}:${P(r) ? a.value : u.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-f447749a"]]);
//#endregion
//#region src/cms/permission-tree.ts
function ai(e, t, n = "", r = 0) {
	let i = e.children ?? [], a = e.type === "C" && !!(e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:")), o = t(e), s = n ? `${n} / ${o}` : o, c = a || e.type === "M" && r > 0 ? s : n;
	return [...!i.length || a ? [{
		id: e.id,
		name: a || e.type === "A" && e.perms?.startsWith("cms_") ? s : o
	}] : [], ...i.flatMap((e) => ai(e, t, c, r + 1))];
}
function oi(e, t) {
	let n = new Set(t.map(String)), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		let t = e.children ?? [], o = (!t.length || e.type === "C" && (e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:"))) && n.has(String(e.id));
		for (let e of t) a(e) && (o = !0);
		return o && !r.has(String(e.id)) && (r.add(String(e.id)), i.push(e.id)), !!o;
	}
	return e.forEach(a), i;
}
//#endregion
export { ii as MmCmsPage, e as MmMediaUpload, ai as cmsPermissionItems, oi as cmsPermissionSubmission, f as createMediaUploader };

//# sourceMappingURL=cms.js.map