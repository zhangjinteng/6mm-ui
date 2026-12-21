import { Ai as e, I as t, Ii as n, Ji as r, Ki as i, Ln as a, Oi as o, R as s, Rn as c, Sa as ee, Ur as te, Xi as l, _a as u, ba as d, ji as f, ki as ne, qi as re, ti as ie, ur as ae, wi as oe, y as p } from "./src-CISMod-q.js";
import { a as m, i as h, n as g } from "./Loading-DsPriS-4.js";
import { Fragment as _, computed as v, createBlock as y, createCommentVNode as b, createElementBlock as x, createElementVNode as S, createTextVNode as C, createVNode as w, defineComponent as T, inject as E, mergeModels as D, mergeProps as O, nextTick as se, normalizeClass as ce, onBeforeUnmount as le, onMounted as ue, openBlock as k, provide as A, reactive as de, ref as j, renderList as fe, resolveDynamicComponent as pe, toDisplayString as M, unref as N, useModel as P, vModelSelect as F, vModelText as me, vShow as I, watch as L, withCtx as R, withDirectives as z, withKeys as B, withModifiers as he } from "vue";
//#region src/cms/runtime.ts
var V = Symbol("MmCms");
function H() {
	let e = E(V);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function ge(e) {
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
		return (t, i) => (k(), y(N(a), {
			label: "白标站点",
			error: e.error
		}, {
			default: R(() => [w(N(r), {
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
				"onUpdate:modelValue": i[0] ||= (e) => n("update:modelValue", Array.isArray(e) ? e.map(String) : [])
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
	let n = H().mode === "platform", r = j(!1), i = j(""), a;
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
	return le(o), {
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
var W = ["aria-expanded", "aria-label"], G = {
	key: 1,
	class: "spacer",
	"aria-hidden": "true"
}, K = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(e) {
		return (t, n) => (k(), x("div", { class: ce(["category-name", { child: e.child }]) }, [e.branch ? (k(), x("button", {
			key: 0,
			type: "button",
			"aria-expanded": e.expanded,
			"aria-label": (e.expanded ? "收起" : "展开") + e.name,
			onClick: n[0] ||= he((e) => t.$emit("toggle"), ["stop"])
		}, [w(N(g), {
			name: e.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, W)) : (k(), x("span", G)), S("span", null, M(e.name), 1)], 2));
	}
}), [["__scopeId", "data-v-dd16b37d"]]);
//#endregion
//#region src/cms/views/content/categoryTree.ts
async function q(e, t) {
	t.throwIfAborted();
	let n = await e();
	return t.throwIfAborted(), {
		rows: n.lists,
		total: n.count
	};
}
function J(e) {
	let t = j(/* @__PURE__ */ new Set()), n = v(() => {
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
function Y() {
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
function X(e, t) {
	let n = H().mode === "platform", r = de(n ? [{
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
	}] : []), i, a, o = !1, s = (e) => [String(e.cms_source_type || ""), String(e.cms_tenant_id || "")], c = (e, t) => e[0] === t[0] && e[1] === t[1], ee = (e) => {
		for (let t of [
			"parent_id",
			"category_id",
			"scene_id",
			"issue_category_id"
		]) t in e && (e[t] = "");
	};
	async function te() {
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
	ue(() => {
		if (n || t) return te();
	}), le(() => {
		o = !0, a?.abort();
	});
	function l(e) {
		if (!n) return e;
		let t = e.filters;
		i = t;
		let a = s(t.value), l = (e) => {
			let t = { ...e };
			return t.cms_source_type === "platform" && (t.cms_tenant_id = ""), c(a, s(t)) || ee(t), t;
		}, u = (n = t.value) => {
			let r = l(n);
			a = s(r), e.query(r);
		}, d = (n) => {
			e.reset(n === void 0 ? void 0 : l(n)), a = s(t.value);
		};
		return L(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), L([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			ee(t.value), te(), se(() => {
				!o && !c(a, s(t.value)) && u();
			});
		}), {
			...e,
			query: u,
			reset: d,
			proTableBindings: v(() => ({
				...e.proTableBindings.value,
				onQuery: u,
				onReset: d
			}))
		};
	}
	return {
		fields: r,
		bindTable: l,
		loadMetadata: te
	};
}
//#endregion
//#region src/cms/components/source-type-tag/index.vue
var ye = /* @__PURE__ */ T({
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
		return (e, t) => (k(), y(N(ee), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: R(() => [C(M(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function be() {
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
	}, { isOpenRetry: !1 }), s = p(e, `${t}/upload`), c = [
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
	function te(e) {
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
		newsCategoryLabel: ee,
		newsError: te
	};
}
//#endregion
//#region src/cms/views/content/news/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var Z = ["aria-checked", "disabled"], xe = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (k(), x("button", {
			type: "button",
			role: "switch",
			class: ce(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= S("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [S("span")], -1), S("span", null, M(e.modelValue ? "已启用" : "已停用"), 1)], 10, Z));
	}
}), [["__scopeId", "data-v-8b527db1"]]), Se = { class: "news-categories" }, Ce = ["aria-busy"], we = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Te = { class: "taxonomy-editor__field" }, Q = { class: "taxonomy-editor__row" }, $ = "分类", Ee = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(t) {
		let { newsError: i, deleteNews: o, getNewsMetadata: s, getNewsList: f, getNewsDetail: ne, saveNews: re } = be(), { hasPermission: ae, mode: oe } = H(), { formatDateTime: p } = H(), h = (e) => ae([`cms_news_category:${e}`]), _ = j(), T = j(), E = X(s, (e) => {
			_.value = e;
		}), D = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Y(),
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
				formatter: p
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				align: "center",
				fixed: "right",
				hideable: !1
			}
		], se = [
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
		], ce = "", { proTableBindings: ue, rows: A, reload: fe, currentPage: pe, filters: P, query: F } = E.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: se,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				ce = String(e.is_enabled ?? "");
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await q(() => f("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (pe.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (I.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		}));
		oe === "white_label" && L(() => P.value.is_enabled, (e) => {
			String(e ?? "") !== ce && F();
		});
		let { visibleRows: me, expanded: I, groups: z, allExpanded: B, toggle: V, toggleAll: ge } = J(A), U = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), W = de(U()), G = ve(s, (e) => {
			T.value = e, e.categories.some((e) => e.id === W.parent_id && !e.parent_id) || (W.parent_id = "");
		}), { pending: Z, failure: Ee } = G, De = j(!1), Oe = j(!1), ke = j(!1), Ae = j(!1), je = j(!1), Me = j(""), Ne = j(!1), Pe = j(""), Fe = j(!1), Ie = v(() => !h(W.id ? "edit" : "add")), Le = v(() => ke.value || Ae.value), Re = "", ze;
		async function Be(e) {
			G.reset(), ze?.abort(), ze = new AbortController();
			let t = ze;
			Object.assign(W, U(), { id: e || "" }), Pe.value = "", je.value = !1, Me.value = "", Ne.value = !1, De.value = !0, Oe.value = !0, Re = JSON.stringify(W);
			try {
				if (T.value = await s(t.signal, G.scope(!e)), !e || t.signal.aborted) return;
				let n = await ne("categories", e, t.signal);
				if (T.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				Object.assign(W, {
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), Re = JSON.stringify(W);
			} catch (e) {
				t.signal.aborted || (Ne.value = !0, Pe.value = i(e));
			} finally {
				t.signal.aborted || (Oe.value = !1);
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
			if (!(Ie.value || Le.value || Oe.value || Ne.value || Z.value || Ee.value)) {
				if (!W.name.trim() || W.sort_order === null) {
					Pe.value = "请填写分类名称和排序";
					return;
				}
				ke.value = !0, Pe.value = "";
				try {
					await re("categories", {
						target_space_ids: !W.id && G.enabled ? W.target_space_ids : void 0,
						name: W.name,
						parent_id: W.parent_id || null,
						sort_order: W.sort_order,
						is_enabled: W.is_enabled,
						id: W.id || void 0,
						row_version: W.id ? W.row_version : void 0
					}), De.value = !1, u.success("保存成功"), await Promise.all([fe(), Je()]);
				} catch (e) {
					Pe.value = i(e);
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
					await o("categories", W.id, W.row_version), je.value = !1, De.value = !1, u.success("分类已删除"), await Promise.all([fe(), Je()]);
				} catch (e) {
					Me.value = i(e);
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
		return le(() => {
			ze?.abort();
		}), (t, i) => (k(), x("div", Se, [
			w(N(te), O(N(ue), {
				"auto-refreshable": !1,
				columns: D,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${$}管理`,
				data: N(me)
			}), {
				"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [h("add") ? (k(), y(N(d), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => Be()
				}, {
					icon: R(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [C("新增" + M($))]),
					_: 1
				})) : b("", !0), w(N(d), {
					size: "sm",
					disabled: !N(z).children.size,
					onClick: N(ge)
				}, {
					icon: R(() => [w(N(g), {
						name: N(B) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [C(" " + M(N(B) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(z).children.has(e.id),
					expanded: N(I).has(e.id),
					onToggle: (t) => N(V)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [w(N(d), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${$}` : `${$}详情`,
					"aria-label": `编辑${$}`,
					onClick: (t) => Be(e.id)
				}, {
					default: R(() => [w(N(g), {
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
			w(N(l), {
				modelValue: De.value,
				"onUpdate:modelValue": i[6] ||= (e) => De.value = e,
				title: `${W.id ? "编辑" : "新增"}新闻${$}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ve
			}, {
				footer: R(() => [
					W.id && h("delete") ? (k(), y(N(d), {
						key: 0,
						variant: "danger",
						disabled: Oe.value || Ne.value || Le.value,
						onClick: Ge
					}, {
						icon: R(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [i[12] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						disabled: Le.value,
						onClick: He
					}, {
						default: R(() => [...i[13] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ie.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						variant: "primary",
						loading: ke.value,
						disabled: Oe.value || Ne.value || Ae.value || N(Z) || !!N(Ee),
						onClick: We
					}, {
						default: R(() => [C("保存" + M($))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": Oe.value
				}, [
					Oe.value ? (k(), x("div", we, [w(N(g), {
						name: "loader-circle",
						class: "news-spin",
						size: 24
					}), S("span", null, "正在读取" + M($) + "...")])) : b("", !0),
					Pe.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Pe.value
					}, null, 8, ["description"])) : b("", !0),
					!Oe.value && !Ne.value ? (k(), y(N(c), {
						key: 2,
						model: W,
						"label-position": "top",
						onSubmit: he(We, ["prevent"])
					}, {
						default: R(() => [
							!W.id && N(G).enabled ? (k(), y(_e, {
								key: 0,
								modelValue: W.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => W.target_space_ids = e, N(G).update],
								options: T.value?.cms_create_targets,
								disabled: Le.value || Ie.value,
								error: N(Ee)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							W.id ? (k(), y(N(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: R(() => [w(N(m), {
									"model-value": W.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(a), {
								label: `${$}名称`,
								required: ""
							}, {
								default: R(() => [w(N(m), {
									modelValue: W.name,
									"onUpdate:modelValue": i[2] ||= (e) => W.name = e,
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
							w(N(a), { label: "父分类" }, {
								default: R(() => [S("div", Te, [w(N(r), {
									modelValue: W.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => W.parent_id = e,
									options: qe.value,
									disabled: Ie.value || Le.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[11] ||= S("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							S("div", Q, [w(N(a), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [w(N(e), {
									modelValue: W.sort_order,
									"onUpdate:modelValue": i[4] ||= (e) => W.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ie.value || Le.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(a), { label: "启用状态" }, {
								default: R(() => [w(xe, {
									modelValue: W.is_enabled,
									"onUpdate:modelValue": i[5] ||= (e) => W.is_enabled = e,
									disabled: Ie.value || Le.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Ce)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(N(l), {
				modelValue: je.value,
				"onUpdate:modelValue": i[8] ||= (e) => je.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Ae.value
			}, {
				footer: R(() => [w(N(d), {
					disabled: Ae.value,
					onClick: i[7] ||= (e) => je.value = !1
				}, {
					default: R(() => [...i[14] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "danger",
					loading: Ae.value,
					onClick: Ke
				}, {
					default: R(() => [...i[15] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [S("p", null, "确认删除分类“" + M(W.name) + "”？有关联新闻或子分类的分类无法删除。", 1), Me.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Me.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(l), {
				modelValue: Fe.value,
				"onUpdate:modelValue": i[10] ||= (e) => Fe.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: i[9] ||= (e) => Fe.value = !1 }, {
					default: R(() => [...i[16] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Ue
				}, {
					default: R(() => [...i[17] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-f2510cb1"]]), De = {
	news: "新闻",
	help: "文章",
	announcement: "公告"
}, Oe = [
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
	let a = {}, o = De[n];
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
	let n = {}, r = [], i = De[t], a = {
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
			let i = Oe.includes(s) ? s : e === t ? a[o] : void 0;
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
	let i = j(), a = j(), o = j(null), s = j(Date.now()), c = de({}), ee = j(""), te = Object.fromEntries(Oe.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), l = v(() => o.value ? ke(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), u = v(() => ({
		...c,
		...l.value
	})), d = v(() => Object.keys(u.value).length);
	for (let t of Oe) L(() => e[t], () => {
		delete c[t], ee.value = "", s.value = Date.now();
	}, { deep: !0 });
	function f() {
		u.value.seo_description && a.value?.focus();
	}
	async function ne() {
		await se();
		let e = [...i.value?.querySelectorAll("[data-prop]") || []].find((e) => u.value[e.dataset.prop]);
		if (!e && u.value.seo_description) {
			r.value ? f() : r.value = !0;
			return;
		}
		e && (e.scrollIntoView({
			block: "center",
			behavior: "auto"
		}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
	}
	async function re(e) {
		o.value = e === "draft" ? "draft" : "publish", s.value = Date.now(), ee.value = "";
		for (let e of Oe) delete c[e];
		return d.value ? (await ne(), !1) : !0;
	}
	function ie(e) {
		let t = Ae(e, n);
		Object.assign(c, t.fields), ee.value = t.general;
	}
	return {
		editorRoot: i,
		seoInput: a,
		fieldRules: te,
		fieldErrors: u,
		pendingCount: d,
		saveError: ee,
		validateSave: re,
		setSaveFailure: ie,
		focusFirstError: ne,
		focusSeoError: f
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
	class: "article-editor__loading",
	role: "status"
}, ze = {
	key: 1,
	class: "article-editor__failure"
}, Be = {
	key: 0,
	class: "article-editor__error"
}, Ve = { class: "article-editor__body" }, He = { class: "article-editor__settings" }, Ue = { class: "article-editor__content" }, We = ["aria-invalid", "disabled"], Ge = ["aria-invalid", "disabled"], Ke = {
	class: "news-delete-dialog__icon",
	"aria-hidden": "true"
}, qe = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(i, { emit: o }) {
		let { newsError: s, newsCategoryLabel: ee, deleteNews: te, getNewsDetail: ne, getNewsMetadata: re, saveNews: ie, uploadNewsCover: ae } = be(), { hasPermission: oe } = H(), p = i, h = o, T = j(!0), E = j(!1), D = j(!1), O = j(""), se = j(!1), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = j(!1), L = v(() => oe(["cms_news:publish"])), B = v(() => !oe([`cms_news:${p.articleId ? "edit" : "add"}`]) || !L.value && F.value !== "draft"), V = v(() => oe(["cms_news:delete"]) && (L.value || F.value === "draft"));
		async function U() {
			if (!(!V.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await te("articles", J.id, J.row_version), ke = JSON.stringify(J), u.success("新闻已删除"), h("saved");
				} catch (e) {
					O.value = s(e), fe.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let W = v(() => B.value || E.value), G = ve(re, (e) => {
			P.value = e, e.categories.some((e) => e.id === J.category_id && e.parent_id && e.effective_enabled) || (J.category_id = "");
		}), { pending: K, failure: q } = G, J = de({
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
		}), { editorRoot: Y, seoInput: X, fieldRules: ye, fieldErrors: Z, pendingCount: Se, saveError: Ce, validateSave: we, setSaveFailure: Te, focusFirstError: Q, focusSeoError: $ } = je(J, () => P.value?.categories || [], "news", se), Ee = v(() => (P.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: ee(P.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), De = v(() => P.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), Oe = v({
			get: () => De.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), ke = "", Ae;
		function qe(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Je() {
			G.reset(), Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (P.value = await re(e.signal, G.scope(!p.articleId)), p.articleId) {
					let t = await ne("articles", p.articleId, e.signal);
					if (P.value = await re(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					J.scheduled_local = t.publish_status === "scheduled" ? qe(t.scheduled_at) : "", F.value = t.publish_status;
				}
				ke = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (O.value = s(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ye = () => !T.value && !D.value && ke !== JSON.stringify(J);
		function Xe() {
			Ye() ? ce.value = !0 : h("close");
		}
		function Ze() {
			F.value === "draft" ? $e("draft") : A.value = !0;
		}
		function Qe() {
			A.value = !1, $e("draft");
		}
		async function $e(e) {
			if (W.value || T.value || D.value || I.value || K.value || q.value || (O.value = "", !await we(e))) return;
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
				}), ke = JSON.stringify(J), u.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), h("saved");
			} catch (e) {
				Te(e);
			} finally {
				E.value = !1;
			}
			Se.value && await Q();
		}
		function et(e) {
			O.value = s(e);
		}
		let tt = (e) => {
			Ye() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && !I.value && (!Ye() || window.confirm("新闻有未保存的修改，确定离开？"))), ue(() => {
			Je(), window.addEventListener("beforeunload", tt);
		}), le(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", tt);
		}), (o, s) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", Ne, [
				w(N(d), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: E.value || I.value,
					onClick: Xe
				}, {
					default: R(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Pe, [S("h2", null, M(i.articleId ? "编辑新闻" : "新增新闻"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", Fe, [
					i.articleId && V.value ? (k(), y(N(d), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value,
						onClick: s[0] ||= (e) => fe.value = !0
					}, {
						default: R(() => [...s[29] ||= [C("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: s[1] ||= (e) => se.value = !0
					}, {
						icon: R(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [s[30] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value || N(K) || !!N(q),
						onClick: Ze
					}, {
						icon: R(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [s[31] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(Ce) ? (k(), x("span", Ie, M(N(Ce)), 1)) : b("", !0),
					!B.value && N(Se) ? (k(), x("span", Le, "还有 " + M(N(Se)) + " 项待完善", 1)) : b("", !0),
					!B.value && L.value ? (k(), y(N(d), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || I.value || N(K) || !!N(q),
						loading: E.value,
						onClick: s[2] ||= (e) => $e(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [C(M(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (k(), x("div", Re, [w(N(g), {
				name: "loader-circle",
				class: "news-spin",
				size: 28
			}), s[32] ||= S("span", null, "正在读取新闻资料...", -1)])) : D.value ? (k(), x("div", ze, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(d), { onClick: Je }, {
				default: R(() => [...s[33] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [O.value ? (k(), x("div", Be, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", Ve, [S("aside", He, [w(N(c), {
				model: J,
				rules: N(ye),
				"label-position": "top",
				onSubmit: s[13] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					!p.articleId && N(G).enabled ? (k(), y(_e, {
						key: 0,
						modelValue: J.target_space_ids,
						"onUpdate:modelValue": [s[3] ||= (e) => J.target_space_ids = e, N(G).update],
						options: P.value?.cms_create_targets,
						disabled: W.value,
						error: N(q)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(a), {
						label: "新闻分类",
						prop: "category_id",
						error: N(Z).category_id,
						required: ""
					}, {
						default: R(() => [w(N(r), {
							modelValue: Oe.value,
							"onUpdate:modelValue": s[4] ||= (e) => Oe.value = e,
							options: Ee.value,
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
					s[34] ||= S("h3", null, "新闻设置", -1),
					w(N(a), {
						label: "新闻封面",
						prop: "cover_url",
						error: N(Z).cover_url
					}, {
						default: R(() => [w(f, {
							modelValue: J.cover_url,
							"onUpdate:modelValue": s[5] ||= (e) => J.cover_url = e,
							label: "新闻封面",
							disabled: W.value,
							upload: N(ae),
							onBusyChange: s[6] ||= (e) => I.value = e,
							onStart: s[7] ||= (e) => O.value = "",
							onError: et
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "内容来源",
						prop: "content_source",
						error: N(Z).content_source
					}, {
						default: R(() => [w(N(m), {
							modelValue: J.content_source,
							"onUpdate:modelValue": s[8] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "作者署名",
						prop: "author_name",
						error: N(Z).author_name
					}, {
						default: R(() => [w(N(m), {
							modelValue: J.author_name,
							"onUpdate:modelValue": s[9] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "前端排序",
						prop: "sort_order",
						error: N(Z).sort_order
					}, {
						default: R(() => [w(N(e), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": s[10] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[35] ||= S("h3", null, "发布设置", -1),
					w(N(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(Z).is_enabled
					}, {
						default: R(() => [w(xe, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": s[11] ||= (e) => J.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(Z).scheduled_local
					}, {
						default: R(() => [w(N(m), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": s[12] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[36] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", Ue, [w(N(c), {
				model: J,
				rules: N(ye),
				"label-position": "top",
				onSubmit: s[17] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					w(N(a), {
						label: "标题",
						prop: "title",
						error: N(Z).title,
						required: ""
					}, {
						default: R(() => [w(N(m), {
							modelValue: J.title,
							"onUpdate:modelValue": s[14] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "摘要",
						prop: "summary",
						error: N(Z).summary
					}, {
						default: R(() => [z(S("textarea", {
							"onUpdate:modelValue": s[15] ||= (e) => J.summary = e,
							"aria-invalid": !!N(Z).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "新闻摘要"
						}, null, 8, We), [[me, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "正文",
						prop: "body_html",
						error: N(Z).body_html
					}, {
						default: R(() => [w(N(t), {
							modelValue: J.body_html,
							"onUpdate:modelValue": s[16] ||= (e) => J.body_html = e,
							readonly: B.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": R(({ url: e, setUrl: t, setBusy: n }) => [w(f, {
								label: "正文图片",
								"model-value": e,
								upload: N(ae),
								"onUpdate:modelValue": t,
								onBusyChange: n,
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
			w(N(l), {
				modelValue: se.value,
				"onUpdate:modelValue": s[21] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [w(N(d), {
					variant: "primary",
					onClick: s[20] ||= (e) => se.value = !1
				}, {
					default: R(() => [...s[37] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [w(N(c), {
					model: J,
					rules: N(ye),
					"label-position": "top",
					onSubmit: s[19] ||= he(() => {}, ["prevent"])
				}, {
					default: R(() => [w(N(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(Z).seo_description
					}, {
						default: R(() => [z(S("textarea", {
							ref_key: "seoInput",
							ref: X,
							"onUpdate:modelValue": s[18] ||= (e) => J.seo_description = e,
							"aria-invalid": !!N(Z).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ge), [[me, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: fe.value,
				"onUpdate:modelValue": s[23] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": R(() => [S("span", Ke, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [w(N(d), {
					disabled: E.value,
					onClick: s[22] ||= (e) => fe.value = !1
				}, {
					default: R(() => [...s[38] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "warning",
					loading: E.value,
					onClick: U
				}, {
					default: R(() => [...s[39] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [w(N(n), {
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
			w(N(l), {
				modelValue: ce.value,
				"onUpdate:modelValue": s[26] ||= (e) => ce.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[24] ||= (e) => ce.value = !1 }, {
					default: R(() => [...s[40] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: s[25] ||= (e) => h("close")
				}, {
					default: R(() => [...s[41] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: A.value,
				"onUpdate:modelValue": s[28] ||= (e) => A.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[27] ||= (e) => A.value = !1 }, {
					default: R(() => [...s[42] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Qe
				}, {
					default: R(() => [...s[43] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Me));
	}
}), [["__scopeId", "data-v-7c99dfcc"]]), Je = { class: "news-articles" }, Ye = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: n, getNewsList: r, getNewsMetadata: i } = be(), { hasPermission: a } = H(), { formatDateTime: o } = H(), s = j(!1), c = j(), l = (e) => a([`cms_news:${e}`]), u = j(), f = X(i, (e) => {
			u.value = e;
		}), ne = [
			...Y(),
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
		]), { proTableBindings: ae, reload: oe } = f.bindTable(ie({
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
		})), p = f.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, oe(), p();
		}
		return (e, n) => (k(), x("div", Je, [s.value ? (k(), y(qe, {
			key: 0,
			"article-id": c.value,
			onClose: n[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), z(w(N(te), O(N(ae), {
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
			"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), y(N(d), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: R(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [n[2] ||= C("新增新闻", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [C(M(N(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [C(M(N(o)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [w(N(d), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": l("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [w(N(g), {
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
}), [["__scopeId", "data-v-8976149c"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function Xe() {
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
		uploadAcademyCover: p(e, "/cms/academy/upload"),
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
var Ze = ["aria-busy"], Qe = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, $e = { class: "taxonomy-editor__row" }, et = "分类", tt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryTable",
	setup(t) {
		let { hasPermission: r } = H(), { formatDateTime: i } = H(), { academyDifficulties: o, academyError: s, getAcademyList: f, getAcademyMetadata: ne, getAcademyDetail: re, saveAcademy: oe, deleteAcademyCategory: p } = Xe(), h = (e) => r([`cms_academy_category:${e}`]), T = X(ne), E = [
			...Y(),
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
				formatter: i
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
				}, ...o]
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
		], { proTableBindings: se, reload: ce, currentPage: ue, pageSize: A, total: fe } = T.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r }) => {
				let i = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), a = await f("categories", {
					...i,
					page_no: t,
					page_size: n
				}, r);
				return {
					rows: a.lists,
					total: a.count
				};
			}
		})), pe = () => ({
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
		}), P = de(pe()), F = j(), me = ve(ne, (e) => {
			F.value = e;
		}), I = j(!1), L = j(!1), z = j(!1), B = j(!1), V = j(!1), ge = j(""), U = j(!1), W = j(""), G = j(!1), K = v(() => !h(P.id ? "edit" : "add")), q = v(() => z.value || B.value), J = "", be;
		async function Z(e) {
			be?.abort(), be = new AbortController();
			let t = be;
			Object.assign(P, pe(), { id: e || "" }), W.value = "", V.value = !1, ge.value = "", U.value = !1, I.value = !0, L.value = !!e || me.enabled, J = JSON.stringify(P);
			try {
				if (!e) {
					me.enabled && (F.value = await ne(t.signal, me.scope(!0)));
					return;
				}
				let n = await re("categories", e, t.signal);
				if (t.signal.aborted) return;
				Object.assign(P, {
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
				}), J = JSON.stringify(P);
			} catch (e) {
				t.signal.aborted || (U.value = !0, W.value = s(e));
			} finally {
				t.signal.aborted || (L.value = !1);
			}
		}
		function xe() {
			return q.value ? !1 : !L.value && !U.value && JSON.stringify(P) !== J ? (G.value = !0, !1) : (be?.abort(), !0);
		}
		function Se() {
			q.value || (be?.abort(), I.value = !1);
		}
		function Ce() {
			G.value = !1, I.value = !1;
		}
		async function we() {
			if (!(K.value || q.value || L.value || U.value)) {
				if (!P.name.trim() || P.sort_order === null) {
					W.value = "请填写名称和排序";
					return;
				}
				z.value = !0, W.value = "";
				try {
					await oe("categories", {
						...P,
						target_space_ids: !P.id && me.enabled ? P.target_space_ids : void 0,
						id: P.id || void 0,
						row_version: P.id ? P.row_version : void 0
					}), I.value = !1, u.success("保存成功"), await ce();
				} catch (e) {
					W.value = s(e);
				} finally {
					z.value = !1;
				}
			}
		}
		function Te() {
			!P.id || !h("delete") || q.value || L.value || U.value || (ge.value = "", V.value = !0);
		}
		async function Q() {
			if (!(!V.value || !P.id || !h("delete") || q.value || L.value || U.value)) {
				B.value = !0, ge.value = "";
				try {
					await p({
						id: P.id,
						row_version: P.row_version
					}), V.value = !1, I.value = !1, u.success("分类已删除"), await ce(), ue.value = Math.min(ue.value, Math.max(1, Math.ceil(fe.value / A.value)));
				} catch (e) {
					ge.value = s(e);
				} finally {
					B.value = !1;
				}
			}
		}
		return le(() => be?.abort()), (t, r) => (k(), x(_, null, [
			w(N(te), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${et}管理`,
				"page-sizes": [
					20,
					50,
					100
				]
			}), {
				"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [h("add") ? (k(), y(N(d), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[0] ||= (e) => Z()
				}, {
					icon: R(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [C("新增" + M(et))]),
					_: 1
				})) : b("", !0)]),
				"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [w(N(d), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${et}` : `${et}详情`,
					"aria-label": `编辑${et}`,
					onClick: (t) => Z(e.id)
				}, {
					default: R(() => [w(N(g), {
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
			w(N(l), {
				modelValue: I.value,
				"onUpdate:modelValue": r[5] ||= (e) => I.value = e,
				title: `${P.id ? "编辑" : "新增"}课程${et}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": xe
			}, {
				footer: R(() => [
					P.id && h("delete") ? (k(), y(N(d), {
						key: 0,
						variant: "danger",
						disabled: L.value || U.value || q.value,
						onClick: Te
					}, {
						icon: R(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [r[10] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						disabled: q.value,
						onClick: Se
					}, {
						default: R(() => [...r[11] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					K.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						variant: "primary",
						loading: z.value,
						disabled: L.value || U.value || B.value,
						onClick: we
					}, {
						default: R(() => [C("保存" + M(et))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": L.value
				}, [
					L.value ? (k(), x("div", Qe, [w(N(g), {
						name: "loader-circle",
						class: "academy-spin",
						size: 24
					}), S("span", null, "正在读取" + M(et) + "...")])) : b("", !0),
					W.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: W.value
					}, null, 8, ["description"])) : b("", !0),
					!L.value && !U.value ? (k(), y(N(c), {
						key: 2,
						model: P,
						"label-position": "top",
						onSubmit: he(we, ["prevent"])
					}, {
						default: R(() => [
							!P.id && N(me).enabled ? (k(), y(_e, {
								key: 0,
								modelValue: P.target_space_ids,
								"onUpdate:modelValue": r[1] ||= (e) => P.target_space_ids = e,
								options: F.value?.cms_create_targets,
								disabled: q.value || K.value
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : b("", !0),
							w(N(a), {
								label: `${et}名称`,
								required: ""
							}, {
								default: R(() => [w(N(m), {
									modelValue: P.name,
									"onUpdate:modelValue": r[2] ||= (e) => P.name = e,
									maxlength: 120,
									disabled: K.value || q.value,
									"aria-label": `${et}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							S("div", $e, [w(N(a), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [w(N(e), {
									modelValue: P.sort_order,
									"onUpdate:modelValue": r[3] ||= (e) => P.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: K.value || q.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(a), { label: "启用状态" }, {
								default: R(() => [w(N(ae), {
									modelValue: P.is_enabled,
									"onUpdate:modelValue": r[4] ||= (e) => P.is_enabled = e,
									disabled: K.value || q.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Ze)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(N(l), {
				modelValue: V.value,
				"onUpdate:modelValue": r[7] ||= (e) => V.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !B.value
			}, {
				footer: R(() => [w(N(d), {
					disabled: B.value,
					onClick: r[6] ||= (e) => V.value = !1
				}, {
					default: R(() => [...r[12] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "danger",
					loading: B.value,
					onClick: Q
				}, {
					default: R(() => [...r[13] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [S("p", null, "确认删除分类“" + M(P.name) + "”？有关联课程的分类无法删除。", 1), ge.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: ge.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(l), {
				modelValue: G.value,
				"onUpdate:modelValue": r[9] ||= (e) => G.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: r[8] ||= (e) => G.value = !1 }, {
					default: R(() => [...r[14] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Ce
				}, {
					default: R(() => [...r[15] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-264baa58"]]), nt = { class: "academy-categories" }, rt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		return (e, t) => (k(), x("div", nt, [w(tt)]));
	}
}), [["__scopeId", "data-v-8f5e5114"]]), it = [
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
function at(e) {
	if (/[\x00-\x20\\]/.test(e)) return !1;
	if (e.startsWith("/") && !e.startsWith("//")) return !0;
	try {
		let t = new URL(e);
		return /^https?:\/\//i.test(e) && ["http:", "https:"].includes(t.protocol);
	} catch {
		return !1;
	}
}
function ot(e) {
	return e.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&nbsp;|&#0*(?:160|9|10|13|32);|&#x0*(?:a0|9|a|d|20);/gi, " ").trim().length > 0;
}
function st(e, t, n, r = Date.now()) {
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
	(e.sort_order === null || !Number.isInteger(e.sort_order) || e.sort_order < 0 || e.sort_order > 2147483647) && (i.sort_order = "请填写 0–2147483647 之间的整数"), e.cover_url && !at(e.cover_url) && (i.cover_url = "封面地址必须为 HTTP(S) 或站内绝对路径");
	let o = e.category_ids.map((e) => t.find((t) => t.id === e));
	if (a && !o.length ? i.category_ids = "请选择课程分类" : o.some((e) => !e) ? i.category_ids = "所选分类已不可用，请重新选择" : a && o.some((e) => !e?.is_enabled) ? i.category_ids = "发布课程必须选择已启用的分类" : o.length > 50 && (i.category_ids = "最多选择 50 个课程分类"), a && !e.difficulty_level ? i.difficulty_level = "请选择课程难度" : e.difficulty_level !== "" && ![
		1,
		2,
		3
	].includes(e.difficulty_level) && (i.difficulty_level = "请选择有效的课程难度"), a && !ot(e.body_html) && (i.body_html = "请填写课程正文"), n === "scheduled") {
		let t = new Date(e.scheduled_local).getTime();
		(!Number.isFinite(t) || t <= r) && (i.scheduled_local = "计划发布时间必须晚于当前时间");
	}
	return i;
}
var ct = {
	课程标题不能为空: "title",
	"封面地址必须为 HTTP(S) 或站内绝对路径": "cover_url",
	计划发布时间必须晚于当前时间: "scheduled_local",
	发布课程必须选择分类: "category_ids",
	所选分类不存在或不属于当前学院模板: "category_ids",
	"发布课程必须选择已启用的分类，存在已停用分类": "category_ids",
	发布课程需要填写正文和课程难度: "body_html"
};
function lt(e) {
	let t = {}, n = [], r = e && typeof e == "object" ? e : {};
	for (let [e, i] of Object.entries(r.errors || {})) {
		let r = e.split(".")[0], a = r === "scheduled_at" ? "scheduled_local" : r;
		for (let r of Array.isArray(i) ? i : [i]) {
			if (typeof r != "string" || !r) continue;
			let i = it.includes(a) ? a : e === "academy" ? ct[r] : void 0;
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
var ut = ["aria-busy"], dt = { class: "course-editor__header" }, ft = { class: "course-editor__heading" }, pt = { class: "course-editor__commands" }, mt = {
	key: 2,
	class: "course-editor__save-error",
	role: "alert"
}, ht = {
	key: 3,
	class: "course-editor__publish-actions"
}, gt = {
	key: 0,
	class: "course-editor__pending",
	role: "status",
	"aria-live": "polite"
}, _t = {
	key: 0,
	class: "course-editor__loading",
	role: "status"
}, vt = {
	key: 1,
	class: "course-editor__failure"
}, yt = {
	key: 2,
	class: "course-editor__body"
}, bt = { class: "course-editor__settings" }, xt = { class: "course-editor__content" }, St = ["disabled", "aria-invalid"], Ct = ["disabled", "aria-invalid"], wt = {
	class: "course-delete-dialog__icon",
	"aria-hidden": "true"
}, Tt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(i, { emit: o }) {
		let { hasPermission: s } = H(), { academyDifficulties: ee, academyError: te, deleteAcademyCourse: ne, getAcademyDetail: re, getAcademyMetadata: ie, saveAcademy: oe, uploadAcademyCover: p } = Xe(), h = i, _ = o, T = j(!0), E = j(!1), D = j(!1), O = j(""), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = j(!1), B = j(!1), V = j(""), U = v(() => s(["cms_academy:publish"])), W = v(() => !!h.courseId && s(["cms_academy:delete"]) && (U.value || F.value === "draft")), G = v(() => !s([`cms_academy:${h.courseId ? "edit" : "add"}`]) || !U.value && F.value !== "draft"), K = v(() => G.value || E.value), q = ve(ie, (e) => {
			P.value = e, X.category_ids = X.category_ids.filter((t) => e.categories.some((e) => e.id === t && e.is_enabled));
		}), { pending: J, failure: Y } = q, X = de({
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
		}), ye = j(), be = j(), Z = j(null), xe = j(Date.now()), Se = de({}), Ce = j(""), we = Object.fromEntries(it.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), Te = v(() => Z.value ? st(X, P.value?.categories || [], Z.value === "draft" ? "draft" : X.scheduled_local ? "scheduled" : "published", xe.value) : {}), Q = v(() => ({
			...Se,
			...Te.value
		})), $ = v(() => Object.keys(Q.value).length);
		for (let e of it) L(() => X[e], () => {
			delete Se[e], Ce.value = "", xe.value = Date.now();
		}, { deep: !0 });
		function Ee() {
			Q.value.seo_description && be.value?.focus();
		}
		async function De() {
			await se();
			let e = [...ye.value?.querySelectorAll("[data-prop]") || []].find((e) => Q.value[e.dataset.prop]);
			if (!e && Q.value.seo_description) {
				ce.value ? Ee() : ce.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let Oe = v(() => (P.value?.categories || []).map((e) => ({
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
				if (P.value = await ie(e.signal, q.scope(!h.courseId)), h.courseId) {
					let t = await re("courses", h.courseId, e.signal);
					if (P.value = await ie(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					X.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", F.value = t.publish_status;
				}
				ke = JSON.stringify(X);
			} catch (t) {
				e.signal.aborted || (O.value = te(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ne = () => !T.value && !D.value && ke !== JSON.stringify(X);
		function Pe() {
			Ne() ? A.value = !0 : _("close");
		}
		function Fe() {
			F.value === "draft" ? Le("draft") : fe.value = !0;
		}
		function Ie() {
			fe.value = !1, Le("draft");
		}
		async function Le(e) {
			if (K.value || T.value || D.value || I.value || J.value || Y.value) return;
			Z.value = e === "draft" ? "draft" : "publish", xe.value = Date.now(), Ce.value = "";
			for (let e of it) delete Se[e];
			if ($.value) {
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
				}), ke = JSON.stringify(X), u.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), _("saved");
			} catch (e) {
				let t = lt(e);
				Object.assign(Se, t.fields), Ce.value = t.general;
			} finally {
				E.value = !1;
			}
			$.value && await De();
		}
		function Re() {
			V.value = "", B.value = !0;
		}
		async function ze() {
			if (!(!W.value || T.value || D.value || E.value || I.value)) {
				E.value = !0, V.value = "";
				try {
					await ne({
						id: X.id,
						row_version: X.row_version
					}), ke = JSON.stringify(X), B.value = !1, u.success("课程已删除"), _("saved");
				} catch (e) {
					V.value = te(e);
				} finally {
					E.value = !1;
				}
			}
		}
		function Be(e) {
			Se.cover_url = te(e);
		}
		function Ve() {
			delete Se.cover_url;
		}
		let He = (e) => {
			Ne() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && !I.value && (!Ne() || window.confirm("课程有未保存的修改，确定离开？"))), ue(() => {
			Me(), window.addEventListener("beforeunload", He);
		}), le(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", He);
		}), (o, s) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: ye,
			class: "course-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", dt, [
				w(N(d), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: E.value || I.value,
					onClick: Pe
				}, {
					default: R(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", ft, [S("h2", null, M(i.courseId ? "编辑课程" : "新增课程"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", pt, [
					W.value ? (k(), y(N(d), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: T.value || D.value || E.value || I.value,
						onClick: Re
					}, {
						default: R(() => [...s[27] ||= [C("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: s[0] ||= (e) => ce.value = !0
					}, {
						icon: R(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [s[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value || N(J) || !!N(Y),
						onClick: Fe
					}, {
						icon: R(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [s[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					Ce.value ? (k(), x("span", mt, M(Ce.value), 1)) : b("", !0),
					G.value ? b("", !0) : (k(), x("div", ht, [$.value ? (k(), x("span", gt, "还有 " + M($.value) + " 项待完善", 1)) : b("", !0), U.value ? (k(), y(N(d), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || I.value || N(J) || !!N(Y),
						loading: E.value,
						onClick: s[1] ||= (e) => Le(X.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [C(M(X.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)]))
				])
			]),
			T.value ? (k(), x("div", _t, [w(N(g), {
				name: "loader-circle",
				class: "academy-spin",
				size: 28
			}), s[30] ||= S("span", null, "正在读取课程资料...", -1)])) : D.value ? (k(), x("div", vt, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(d), { onClick: Me }, {
				default: R(() => [...s[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x("div", yt, [S("aside", bt, [w(N(c), {
				model: X,
				rules: N(we),
				"label-position": "top",
				onSubmit: s[11] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					!h.courseId && N(q).enabled ? (k(), y(_e, {
						key: 0,
						modelValue: X.target_space_ids,
						"onUpdate:modelValue": [s[2] ||= (e) => X.target_space_ids = e, N(q).update],
						options: P.value?.cms_create_targets,
						disabled: K.value,
						error: N(Y)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(a), {
						label: "课程分类",
						prop: "category_ids",
						error: Q.value.category_ids,
						required: ""
					}, {
						default: R(() => [w(N(r), {
							modelValue: X.category_ids,
							"onUpdate:modelValue": s[3] ||= (e) => X.category_ids = e,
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
					s[33] ||= S("h3", null, "课程设置", -1),
					w(N(a), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Q.value.cover_url
					}, {
						default: R(() => [w(f, {
							modelValue: X.cover_url,
							"onUpdate:modelValue": s[4] ||= (e) => X.cover_url = e,
							label: "课程封面",
							disabled: K.value,
							upload: N(p),
							onBusyChange: s[5] ||= (e) => I.value = e,
							onStart: s[6] ||= (e) => O.value = "",
							onError: Be,
							onSuccess: Ve
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), s[32] ||= S("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Q.value.difficulty_level
					}, {
						default: R(() => [w(N(r), {
							modelValue: X.difficulty_level,
							"onUpdate:modelValue": s[7] ||= (e) => X.difficulty_level = e,
							options: N(ee),
							disabled: K.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "前端排序",
						prop: "sort_order",
						error: Q.value.sort_order
					}, {
						default: R(() => [w(N(e), {
							modelValue: X.sort_order,
							"onUpdate:modelValue": s[8] ||= (e) => X.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: K.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[34] ||= S("h3", null, "发布设置", -1),
					w(N(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: Q.value.is_enabled
					}, {
						default: R(() => [w(N(ae), {
							modelValue: X.is_enabled,
							"onUpdate:modelValue": s[9] ||= (e) => X.is_enabled = e,
							disabled: K.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Q.value.scheduled_local
					}, {
						default: R(() => [w(N(m), {
							modelValue: X.scheduled_local,
							"onUpdate:modelValue": s[10] ||= (e) => X.scheduled_local = e,
							type: "datetime-local",
							disabled: K.value || !U.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", xt, [w(N(c), {
				model: X,
				rules: N(we),
				"label-position": "top",
				onSubmit: s[15] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					w(N(a), {
						label: "标题",
						prop: "title",
						error: Q.value.title,
						required: ""
					}, {
						default: R(() => [w(N(m), {
							modelValue: X.title,
							"onUpdate:modelValue": s[12] ||= (e) => X.title = e,
							maxlength: 255,
							disabled: K.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "摘要",
						prop: "summary",
						error: Q.value.summary
					}, {
						default: R(() => [z(S("textarea", {
							"onUpdate:modelValue": s[13] ||= (e) => X.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: K.value,
							"aria-invalid": !!Q.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, St), [[me, X.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "正文",
						prop: "body_html",
						error: Q.value.body_html
					}, {
						default: R(() => [w(N(t), {
							modelValue: X.body_html,
							"onUpdate:modelValue": s[14] ||= (e) => X.body_html = e,
							readonly: G.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": R(({ url: e, setUrl: t, setBusy: n }) => [w(f, {
								label: "正文图片",
								"model-value": e,
								upload: N(p),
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
			}, 8, ["model", "rules"])])])),
			w(N(l), {
				modelValue: ce.value,
				"onUpdate:modelValue": s[19] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: Ee
			}, {
				footer: R(() => [w(N(d), {
					variant: "primary",
					onClick: s[18] ||= (e) => ce.value = !1
				}, {
					default: R(() => [...s[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [w(N(c), {
					model: X,
					rules: N(we),
					"label-position": "top",
					onSubmit: s[17] ||= he(() => {}, ["prevent"])
				}, {
					default: R(() => [w(N(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Q.value.seo_description
					}, {
						default: R(() => [z(S("textarea", {
							ref_key: "seoInput",
							ref: be,
							"onUpdate:modelValue": s[16] ||= (e) => X.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: K.value,
							"aria-invalid": !!Q.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, Ct), [[me, X.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: B.value,
				"onUpdate:modelValue": s[21] ||= (e) => B.value = e,
				title: "确认删除",
				subtitle: `操作对象：${X.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": R(() => [S("span", wt, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [w(N(d), {
					disabled: E.value,
					onClick: s[20] ||= (e) => B.value = !1
				}, {
					default: R(() => [...s[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "warning",
					loading: E.value,
					onClick: ze
				}, {
					default: R(() => [...s[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [w(N(n), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), V.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: V.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			w(N(l), {
				modelValue: A.value,
				"onUpdate:modelValue": s[24] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[22] ||= (e) => A.value = !1 }, {
					default: R(() => [...s[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: s[23] ||= (e) => _("close")
				}, {
					default: R(() => [...s[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: fe.value,
				"onUpdate:modelValue": s[26] ||= (e) => fe.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[25] ||= (e) => fe.value = !1 }, {
					default: R(() => [...s[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Ie
				}, {
					default: R(() => [...s[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, ut));
	}
}), [["__scopeId", "data-v-dc249d8c"]]), Et = { class: "academy-courses" }, Dt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { academyDifficulties: r, academyPublishStates: i, getAcademyList: a, getAcademyMetadata: o } = Xe(), s = j(!1), c = j(), l = (e) => t([`cms_academy:${e}`]), u = j(), f = X(o, (e) => {
			u.value = e;
		}), ne = [
			...Y(),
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
		]), { proTableBindings: ae, reload: oe } = f.bindTable(ie({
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
		})), p = f.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, oe(), p();
		}
		return (e, t) => (k(), x("div", Et, [s.value ? (k(), y(Tt, {
			key: 0,
			"course-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["course-id"])) : b("", !0), z(w(N(te), O(N(ae), {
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
			"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), y(N(d), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: R(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [t[2] ||= C("新增课程", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [C(M(N(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [C(M(N(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [w(N(d), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑课程" : "课程详情",
				"aria-label": l("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [w(N(g), {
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
}), [["__scopeId", "data-v-8efe9924"]]), Ot = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, kt = [
	"name",
	"checked",
	"value",
	"disabled",
	"onClick",
	"onKeydown"
], At = ["src"], jt = {
	key: 0,
	class: "empty-hint"
}, Mt = /*#__PURE__*/ h(/* @__PURE__ */ T({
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
		let t = e, n = P(e, "modelValue");
		function r(e) {
			t.disabled || (n.value = n.value === e ? "" : e);
		}
		return (t, i) => (k(), x("div", Ot, [(k(!0), x(_, null, fe(e.options, (t) => (k(), x("label", { key: t.media_id }, [
			S("input", {
				type: "radio",
				name: e.groupName,
				checked: n.value === t.media_id,
				value: t.media_id,
				disabled: e.disabled,
				onClick: (e) => r(t.media_id),
				onKeydown: B(he((e) => !e.repeat && r(t.media_id), ["prevent"]), ["space"])
			}, null, 40, kt),
			S("img", {
				src: t.url,
				alt: ""
			}, null, 8, At),
			S("span", null, M(t.name), 1)
		]))), 128)), e.options.length ? b("", !0) : (k(), x("span", jt, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-868b42f2"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Nt() {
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
	}, { isOpenRetry: !1 }), s = p(e, "/cms/help/categories/upload"), c = p(e, "/cms/help/upload"), ee = [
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
	function te(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function l(e) {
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
		helpPublishStates: ee,
		helpCategoryLabel: te,
		helpError: l
	};
}
//#endregion
//#region src/cms/views/content/help/EnabledToggle.vue?vue&type=script&setup=true&lang.ts
var Pt = ["aria-checked", "disabled"], Ft = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (k(), x("button", {
			type: "button",
			role: "switch",
			class: ce(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= S("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [S("span")], -1), S("span", null, M(e.modelValue ? "已启用" : "已停用"), 1)], 10, Pt));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), It = { class: "help-categories" }, Lt = ["aria-busy"], Rt = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, zt = { class: "taxonomy-editor__field" }, Bt = { class: "taxonomy-editor__row" }, Vt = "分类", Ht = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(t) {
		let { helpError: i, deleteHelp: o, getHelpMetadata: s, getHelpList: f, getHelpDetail: ne, saveHelp: re } = Nt(), { hasPermission: ae } = H(), { formatDateTime: oe } = H(), p = (e) => ae([`cms_help_category:${e}`]), h = j(), _ = j(), T = X(s, (e) => {
			h.value = e;
		}), E = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Y(),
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
				formatter: oe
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
		]), { proTableBindings: se, rows: ce, reload: ue, currentPage: A } = T.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await q(() => f("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (A.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (pe.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: fe, expanded: pe, groups: P, allExpanded: F, toggle: me, toggleAll: I } = J(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), z = de(L()), B = ve(s, (e) => {
			_.value = e, e.categories.some((e) => e.id === z.parent_id && !e.parent_id) || (z.parent_id = "");
		}), { pending: V, failure: ge } = B, U = j(!1), W = j(!1), G = j(!1), be = j(!1), Z = j(!1), xe = j(""), Se = j(!1), Ce = j(""), we = v(() => !p(z.id ? "edit" : "add")), Te = v(() => G.value || be.value), Q = "", $;
		async function Ee(e) {
			B.reset(), $?.abort(), $ = new AbortController();
			let t = $;
			Q = "", Object.assign(z, L(), { id: e || "" }), Ce.value = "", Z.value = !1, xe.value = "", Se.value = !1, U.value = !0, W.value = !0;
			try {
				if (_.value = await s(t.signal, B.scope(!e)), !e || t.signal.aborted) return;
				let n = await ne("categories", e, t.signal);
				if (_.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				Q = n.image_media_id || "", Object.assign(z, {
					image_media_id: Q,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				});
			} catch (e) {
				t.signal.aborted || (Se.value = !0, Ce.value = i(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		function De() {
			return Te.value ? !1 : ($?.abort(), !0);
		}
		function Oe() {
			De() && (U.value = !1);
		}
		async function ke() {
			if (!(we.value || Te.value || W.value || Se.value || V.value || ge.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					Ce.value = "请填写分类名称和排序";
					return;
				}
				G.value = !0, Ce.value = "";
				try {
					await re("categories", {
						target_space_ids: !z.id && B.enabled ? z.target_space_ids : void 0,
						name: z.name,
						parent_id: z.parent_id || null,
						...!z.parent_id && z.image_media_id !== Q ? { image_media_id: z.image_media_id || null } : {},
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), U.value = !1, u.success("保存成功"), await Promise.all([ue(), Ne()]);
				} catch (e) {
					Ce.value = i(e);
				} finally {
					G.value = !1;
				}
			}
		}
		function Ae() {
			!z.id || !p("delete") || Te.value || W.value || Se.value || (xe.value = "", Z.value = !0);
		}
		async function je() {
			if (!(!Z.value || !z.id || !p("delete") || Te.value || W.value || Se.value)) {
				be.value = !0, xe.value = "";
				try {
					await o("categories", z.id, z.row_version), Z.value = !1, U.value = !1, u.success("分类已删除"), await Promise.all([ue(), Ne()]);
				} catch (e) {
					xe.value = i(e);
				} finally {
					be.value = !1;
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
		return le(() => {
			$?.abort();
		}), (t, i) => (k(), x("div", It, [
			w(N(te), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Vt}管理`,
				data: N(fe)
			}), {
				"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [p("add") ? (k(), y(N(d), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => Ee()
				}, {
					icon: R(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [C("新增" + M(Vt))]),
					_: 1
				})) : b("", !0), w(N(d), {
					size: "sm",
					disabled: !N(P).children.size,
					onClick: N(I)
				}, {
					icon: R(() => [w(N(g), {
						name: N(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [C(" " + M(N(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(P).children.has(e.id),
					expanded: N(pe).has(e.id),
					onToggle: (t) => N(me)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [w(N(d), {
					size: "sm",
					"icon-only": "",
					title: p("edit") ? `编辑${Vt}` : `${Vt}详情`,
					"aria-label": `编辑${Vt}`,
					onClick: (t) => Ee(e.id)
				}, {
					default: R(() => [w(N(g), {
						name: p("edit") ? "square-pen" : "panel-right-open",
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
			w(N(l), {
				modelValue: U.value,
				"onUpdate:modelValue": i[7] ||= (e) => U.value = e,
				title: `${z.id ? "编辑" : "新增"}帮助${Vt}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": De
			}, {
				footer: R(() => [
					z.id && p("delete") ? (k(), y(N(d), {
						key: 0,
						variant: "danger",
						disabled: W.value || Se.value || Te.value,
						onClick: Ae
					}, {
						icon: R(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [i[11] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						disabled: Te.value,
						onClick: Oe
					}, {
						default: R(() => [...i[12] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					we.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						variant: "primary",
						loading: G.value,
						disabled: W.value || Se.value || be.value || N(V) || !!N(ge),
						onClick: ke
					}, {
						default: R(() => [C("保存" + M(Vt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": W.value
				}, [
					W.value ? (k(), x("div", Rt, [w(N(g), {
						name: "loader-circle",
						class: "help-spin",
						size: 24
					}), S("span", null, "正在读取" + M(Vt) + "...")])) : b("", !0),
					Ce.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Ce.value
					}, null, 8, ["description"])) : b("", !0),
					!W.value && !Se.value ? (k(), y(N(c), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: he(ke, ["prevent"])
					}, {
						default: R(() => [
							!z.id && N(B).enabled ? (k(), y(_e, {
								key: 0,
								modelValue: z.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => z.target_space_ids = e, N(B).update],
								options: _.value?.cms_create_targets,
								disabled: Te.value || we.value,
								error: N(ge)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							z.id ? (k(), y(N(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: R(() => [w(N(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(a), {
								label: `${Vt}名称`,
								required: ""
							}, {
								default: R(() => [w(N(m), {
									modelValue: z.name,
									"onUpdate:modelValue": i[2] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: we.value || Te.value,
									"aria-label": `${Vt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(N(a), { label: "父分类" }, {
								default: R(() => [S("div", zt, [w(N(r), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => z.parent_id = e,
									options: Me.value,
									disabled: we.value || Te.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[10] ||= S("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							z.parent_id ? b("", !0) : (k(), y(N(a), {
								key: 2,
								label: "分类图片"
							}, {
								default: R(() => [w(Mt, {
									modelValue: z.image_media_id,
									"onUpdate:modelValue": i[4] ||= (e) => z.image_media_id = e,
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
							S("div", Bt, [w(N(a), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [w(N(e), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": i[5] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: we.value || Te.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(a), { label: "启用状态" }, {
								default: R(() => [w(Ft, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": i[6] ||= (e) => z.is_enabled = e,
									disabled: we.value || Te.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Lt)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(N(l), {
				modelValue: Z.value,
				"onUpdate:modelValue": i[9] ||= (e) => Z.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !be.value
			}, {
				footer: R(() => [w(N(d), {
					disabled: be.value,
					onClick: i[8] ||= (e) => Z.value = !1
				}, {
					default: R(() => [...i[13] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "danger",
					loading: be.value,
					onClick: je
				}, {
					default: R(() => [...i[14] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [S("p", null, "确认删除分类“" + M(z.name) + "”？有关联文章或子分类的分类无法删除。", 1), xe.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: xe.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"])
		]));
	}
}), [["__scopeId", "data-v-f093a6fe"]]), Ut = ["aria-busy"], Wt = { class: "article-editor__header" }, Gt = { class: "article-editor__heading" }, Kt = { class: "article-editor__commands" }, qt = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Jt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Yt = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Xt = {
	key: 1,
	class: "article-editor__failure"
}, Zt = {
	key: 0,
	class: "article-editor__error"
}, Qt = { class: "article-editor__body" }, $t = { class: "article-editor__settings" }, en = { class: "article-editor__related" }, tn = { class: "article-editor__content" }, nn = ["aria-invalid", "disabled"], rn = ["aria-invalid", "disabled"], an = {
	class: "help-delete-dialog__icon",
	"aria-hidden": "true"
}, on = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(i, { emit: o }) {
		let { helpError: s, helpCategoryLabel: ee, deleteHelp: te, getHelpDetail: ne, getHelpMetadata: re, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Nt(), { hasPermission: p } = H(), h = i, T = o, E = j(!0), D = j(!1), O = j(!1), se = j(""), ce = j(!1), A = j(!1), fe = j(!1), pe = j(!1), P = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = j(), I = j("draft"), L = v(() => p(["cms_help:publish"])), V = v(() => !p([`cms_help:${h.articleId ? "edit" : "add"}`]) || !L.value && I.value !== "draft"), U = v(() => p(["cms_help:delete"]) && (L.value || I.value === "draft"));
		async function W() {
			if (!(!U.value || D.value || E.value || O.value)) {
				D.value = !0, se.value = "";
				try {
					await te("articles", Y.id, Y.row_version), Pe = JSON.stringify(Y), u.success("文章已删除"), T("saved");
				} catch (e) {
					se.value = s(e), pe.value = !1;
				} finally {
					D.value = !1;
				}
			}
		}
		let G = v(() => V.value || D.value), K = ve(re, (e) => {
			F.value = e, e.categories.some((e) => e.id === Y.category_id && e.parent_id && e.effective_enabled) || (Y.category_id = "");
		}), { pending: q, failure: J } = K, Y = de({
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
		}), { editorRoot: X, seoInput: ye, fieldRules: be, fieldErrors: Z, pendingCount: xe, saveError: Se, validateSave: Ce, setSaveFailure: we, focusFirstError: Te, focusSeoError: Q } = je(Y, () => F.value?.categories || [], "help", ce), $ = j(""), Ee = j(!1), De = j([]), Oe = v(() => De.value.filter((e) => e.id !== h.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function ke() {
			if (!(G.value || Ee.value)) {
				Ee.value = !0;
				try {
					let e = await ie("articles", {
						keyword: $.value,
						page_size: 100
					}, Fe?.signal), t = De.value.filter((e) => Y.related_content_ids.includes(e.id));
					De.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					Fe?.signal.aborted || (se.value = s(e));
				} finally {
					Ee.value = !1;
				}
			}
		}
		let Ae = v(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: ee(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Me = v(() => F.value?.categories.find((e) => e.id === Y.category_id && e.parent_id == null)), Ne = v({
			get: () => Me.value ? "" : Y.category_id,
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
			E.value = !0, O.value = !1, se.value = "";
			try {
				if (F.value = await re(e.signal, K.scope(!h.articleId)), h.articleId) {
					let t = await ne("articles", h.articleId, e.signal);
					if (F.value = await re(e.signal, { space_id: String(t.space_id) }), P.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					Y.scheduled_local = t.publish_status === "scheduled" ? Ie(t.scheduled_at) : "", I.value = t.publish_status;
				}
				Pe = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (se.value = s(t), O.value = !0);
			} finally {
				e.signal.aborted || (E.value = !1);
			}
		}
		let Re = () => !E.value && !O.value && Pe !== JSON.stringify(Y);
		function ze() {
			Re() ? A.value = !0 : T("close");
		}
		function Be() {
			I.value === "draft" ? He("draft") : fe.value = !0;
		}
		function Ve() {
			fe.value = !1, He("draft");
		}
		async function He(e) {
			if (G.value || E.value || O.value || q.value || J.value || (se.value = "", !await Ce(e))) return;
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			D.value = !0, se.value = "";
			try {
				await ae("articles", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					category_id: Y.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Pe = JSON.stringify(Y), u.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), T("saved");
			} catch (e) {
				we(e);
			} finally {
				D.value = !1;
			}
			xe.value && await Te();
		}
		function Ue(e) {
			se.value = s(e);
		}
		let We = (e) => {
			Re() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !D.value && (!Re() || window.confirm("文章有未保存的修改，确定离开？"))), ue(() => {
			Le(), window.addEventListener("beforeunload", We);
		}), le(() => {
			Fe?.abort(), window.removeEventListener("beforeunload", We);
		}), (o, s) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: X,
			class: "article-editor",
			"aria-busy": E.value || D.value
		}, [
			S("header", Wt, [
				w(N(d), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: D.value,
					onClick: ze
				}, {
					default: R(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Gt, [S("h2", null, M(i.articleId ? "编辑文章" : "新增文章"), 1), S("span", null, M(F.value?.source_locale || "zh-CN") + " · " + M(P.value), 1)]),
				S("div", Kt, [
					i.articleId && U.value ? (k(), y(N(d), {
						key: 0,
						size: "sm",
						disabled: E.value || O.value || D.value,
						onClick: s[0] ||= (e) => pe.value = !0
					}, {
						default: R(() => [...s[30] ||= [C("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						size: "sm",
						disabled: E.value || O.value,
						onClick: s[1] ||= (e) => ce.value = !0
					}, {
						icon: R(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [s[31] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					V.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						size: "sm",
						disabled: E.value || O.value || D.value || N(q) || !!N(J),
						onClick: Be
					}, {
						icon: R(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [s[32] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(Se) ? (k(), x("span", qt, M(N(Se)), 1)) : b("", !0),
					!V.value && N(xe) ? (k(), x("span", Jt, "还有 " + M(N(xe)) + " 项待完善", 1)) : b("", !0),
					!V.value && L.value ? (k(), y(N(d), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: E.value || O.value || N(q) || !!N(J),
						loading: D.value,
						onClick: s[2] ||= (e) => He(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [C(M(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			E.value ? (k(), x("div", Yt, [w(N(g), {
				name: "loader-circle",
				class: "help-spin",
				size: 28
			}), s[33] ||= S("span", null, "正在读取文章资料...", -1)])) : O.value ? (k(), x("div", Xt, [w(N(n), {
				type: "error",
				description: se.value,
				closable: !1
			}, null, 8, ["description"]), w(N(d), { onClick: Le }, {
				default: R(() => [...s[34] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [se.value ? (k(), x("div", Zt, [w(N(n), {
				type: "error",
				description: se.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", Qt, [S("aside", $t, [w(N(c), {
				model: Y,
				rules: N(be),
				"label-position": "top",
				onSubmit: s[14] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					!h.articleId && N(K).enabled ? (k(), y(_e, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [s[3] ||= (e) => Y.target_space_ids = e, N(K).update],
						options: F.value?.cms_create_targets,
						disabled: G.value,
						error: N(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(a), {
						label: "文章分类",
						prop: "category_id",
						error: N(Z).category_id,
						required: ""
					}, {
						default: R(() => [w(N(r), {
							modelValue: Ne.value,
							"onUpdate:modelValue": s[4] ||= (e) => Ne.value = e,
							options: Ae.value,
							placeholder: Me.value ? "原分类：" + Me.value.name + "（请选择二级分类）" : "请选择二级分类",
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
					s[37] ||= S("h3", null, "文章设置", -1),
					w(N(a), {
						label: "内容来源",
						prop: "content_source",
						error: N(Z).content_source
					}, {
						default: R(() => [w(N(m), {
							modelValue: Y.content_source,
							"onUpdate:modelValue": s[5] ||= (e) => Y.content_source = e,
							maxlength: 160,
							disabled: G.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "作者署名",
						prop: "author_name",
						error: N(Z).author_name
					}, {
						default: R(() => [w(N(m), {
							modelValue: Y.author_name,
							"onUpdate:modelValue": s[6] ||= (e) => Y.author_name = e,
							maxlength: 120,
							disabled: G.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "前端排序",
						prop: "sort_order",
						error: N(Z).sort_order
					}, {
						default: R(() => [w(N(e), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": s[7] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: G.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[38] ||= S("h3", null, "发布设置", -1),
					w(N(a), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: N(Z).search_keywords
					}, {
						default: R(() => [w(N(m), {
							modelValue: Y.search_keywords,
							"onUpdate:modelValue": s[8] ||= (e) => Y.search_keywords = e,
							maxlength: 2e3,
							disabled: G.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: N(Z).helpful_enabled
					}, {
						default: R(() => [w(Ft, {
							modelValue: Y.helpful_enabled,
							"onUpdate:modelValue": s[9] ||= (e) => Y.helpful_enabled = e,
							disabled: G.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "相关文章",
						prop: "related_content_ids",
						error: N(Z).related_content_ids
					}, {
						default: R(() => [S("div", en, [
							w(N(m), {
								modelValue: $.value,
								"onUpdate:modelValue": s[10] ||= (e) => $.value = e,
								disabled: G.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: B(he(ke, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							w(N(d), {
								size: "sm",
								disabled: G.value,
								loading: Ee.value,
								onClick: ke
							}, {
								default: R(() => [...s[35] ||= [C("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							w(N(r), {
								modelValue: Y.related_content_ids,
								"onUpdate:modelValue": s[11] ||= (e) => Y.related_content_ids = e,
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
							s[36] ||= S("p", { class: "article-editor__hint" }, " 最多 20 篇，按选择顺序展示。可关联草稿，前台须按发布状态过滤。 ", -1)
						])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(Z).is_enabled
					}, {
						default: R(() => [w(Ft, {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": s[12] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(Z).scheduled_local
					}, {
						default: R(() => [w(N(m), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": s[13] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[39] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", tn, [w(N(c), {
				model: Y,
				rules: N(be),
				"label-position": "top",
				onSubmit: s[18] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					w(N(a), {
						label: "标题",
						prop: "title",
						error: N(Z).title,
						required: ""
					}, {
						default: R(() => [w(N(m), {
							modelValue: Y.title,
							"onUpdate:modelValue": s[15] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "摘要",
						prop: "summary",
						error: N(Z).summary
					}, {
						default: R(() => [z(S("textarea", {
							"onUpdate:modelValue": s[16] ||= (e) => Y.summary = e,
							"aria-invalid": !!N(Z).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-label": "文章摘要"
						}, null, 8, nn), [[me, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "正文",
						prop: "body_html",
						error: N(Z).body_html
					}, {
						default: R(() => [w(N(t), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": s[17] ||= (e) => Y.body_html = e,
							readonly: V.value,
							disabled: D.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": R(({ url: e, setUrl: t, setBusy: n }) => [w(f, {
								label: "正文图片",
								"model-value": e,
								upload: N(oe),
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
			}, 8, ["model", "rules"])])])], 64)),
			w(N(l), {
				modelValue: ce.value,
				"onUpdate:modelValue": s[22] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [w(N(d), {
					variant: "primary",
					onClick: s[21] ||= (e) => ce.value = !1
				}, {
					default: R(() => [...s[40] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [w(N(c), {
					model: Y,
					rules: N(be),
					"label-position": "top",
					onSubmit: s[20] ||= he(() => {}, ["prevent"])
				}, {
					default: R(() => [w(N(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(Z).seo_description
					}, {
						default: R(() => [z(S("textarea", {
							ref_key: "seoInput",
							ref: ye,
							"onUpdate:modelValue": s[19] ||= (e) => Y.seo_description = e,
							"aria-invalid": !!N(Z).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-label": "SEO 描述"
						}, null, 8, rn), [[me, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: pe.value,
				"onUpdate:modelValue": s[24] ||= (e) => pe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${Y.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !D.value
			}, {
				"header-actions": R(() => [S("span", an, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [w(N(d), {
					disabled: D.value,
					onClick: s[23] ||= (e) => pe.value = !1
				}, {
					default: R(() => [...s[41] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "warning",
					loading: D.value,
					onClick: W
				}, {
					default: R(() => [...s[42] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [w(N(n), {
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
			w(N(l), {
				modelValue: A.value,
				"onUpdate:modelValue": s[27] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[25] ||= (e) => A.value = !1 }, {
					default: R(() => [...s[43] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: s[26] ||= (e) => T("close")
				}, {
					default: R(() => [...s[44] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: fe.value,
				"onUpdate:modelValue": s[29] ||= (e) => fe.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[28] ||= (e) => fe.value = !1 }, {
					default: R(() => [...s[45] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Ve
				}, {
					default: R(() => [...s[46] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Ut));
	}
}), [["__scopeId", "data-v-d69db795"]]), sn = { class: "help-articles" }, cn = {
	key: 0,
	class: "help-statistics-note"
}, ln = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let t = H(), { helpPublishStates: n, helpCategoryLabel: r, getHelpList: i, getHelpMetadata: a } = Nt(), { hasPermission: o } = H(), { formatDateTime: s } = H(), c = j(!1), l = j(), u = (e) => o([`cms_help:${e}`]), f = j(), ne = X(a, (e) => {
			f.value = e;
		}), re = [
			...Y(),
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
				formatter: (e, t) => t.category_path === void 0 ? r(f.value, e) : t.category_path ?? "—"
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
		], ae = v(() => [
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
		]), { proTableBindings: oe, reload: p } = ne.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ae,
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
			c.value = !1, p(), m();
		}
		return (e, r) => (k(), x("div", sn, [
			!c.value && N(t).mode === "platform" ? (k(), x("p", cn, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : b("", !0),
			c.value ? (k(), y(on, {
				key: 1,
				"article-id": l.value,
				onClose: r[0] ||= (e) => c.value = !1,
				onSaved: _
			}, null, 8, ["article-id"])) : b("", !0),
			z(w(N(te), O(N(oe), {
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
				"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [u("add") ? (k(), y(N(d), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[1] ||= (e) => h()
				}, {
					icon: R(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [r[2] ||= C("新增文章", -1)]),
					_: 1
				})) : b("", !0)]),
				"cell-publish_status": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: R(() => [C(M(N(n).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": R(({ row: e }) => [C(M(N(s)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": R(({ row: e }) => [w(N(d), {
					size: "sm",
					"icon-only": "",
					title: u("edit") ? "编辑文章" : "文章详情",
					"aria-label": u("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => h(e.id)
				}, {
					default: R(() => [w(N(g), {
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
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function un() {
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
var dn = { class: "feedback-page" }, fn = ["aria-busy"], pn = {
	key: 0,
	role: "status"
}, mn = { class: "feedback-info" }, hn = { class: "feedback-content" }, gn = {
	key: 0,
	class: "muted"
}, _n = { class: "attachment-title" }, vn = ["src", "alt"], yn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = un(), { formatDateTime: u } = H(), f = j({
			scenes: [],
			issues: []
		}), ne = X(r, (e) => {
			f.value = e;
		}), re = [
			...Y(),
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
				formatter: u
			},
			{
				key: "actions",
				title: "操作",
				width: 64,
				fixed: "right",
				align: "center",
				hideable: !1
			}
		], ae = v(() => [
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
				}, ...f.value.scenes.map((e) => ({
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
				}, ...f.value.issues.map((e) => ({
					label: `${f.value.scenes.find((t) => t.id === e.scene_id)?.name || "—"} / ${e.name}`,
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
		]), { proTableBindings: oe } = ne.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: ae,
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
		})), p = j(!1), m = j(!1), h = j(""), T = j(), E = j({}), D = j(""), se;
		async function ce(e) {
			se?.abort();
			let t = new AbortController();
			se = t, T.value = void 0, E.value = {}, h.value = "", D.value = "", p.value = !0, m.value = !0;
			try {
				let n = await i(e, t.signal);
				t.signal.aborted || (T.value = n);
			} catch (e) {
				t.signal.aborted || (h.value = c(e));
			} finally {
				t.signal.aborted || (m.value = !1);
			}
		}
		async function ue(e) {
			let t = se, n = T.value?.id;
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
		return L(p, (e) => {
			e || (se?.abort(), T.value = void 0, E.value = {}, h.value = "");
		}), le(() => {
			se?.abort();
		}), (e, t) => (k(), x("div", dn, [w(N(te), O(N(oe), {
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
			"cell-cms_source_type": R(({ row: e }) => [w(ye, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: R(() => [C(M(N(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": R(({ row: e }) => [w(N(d), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => ce(e.id)
			}, {
				default: R(() => [w(N(g), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), w(N(l), {
			modelValue: p.value,
			"onUpdate:modelValue": t[1] ||= (e) => p.value = e,
			title: "反馈详情",
			subtitle: T.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: R(() => [w(N(d), { onClick: t[0] ||= (e) => p.value = !1 }, {
				default: R(() => [...t[14] ||= [C("关闭", -1)]]),
				_: 1
			})]),
			default: R(() => [S("div", {
				class: "feedback-detail",
				"aria-busy": m.value
			}, [
				m.value ? (k(), x("p", pn, "正在读取反馈…")) : b("", !0),
				h.value ? (k(), y(N(n), {
					key: 1,
					type: "error",
					closable: !1,
					description: h.value
				}, null, 8, ["description"])) : b("", !0),
				T.value && !m.value ? (k(), x(_, { key: 2 }, [
					S("dl", mn, [
						S("div", null, [t[2] ||= S("dt", null, "UID", -1), S("dd", null, M(T.value.public_user_id_snapshot), 1)]),
						S("div", null, [t[3] ||= S("dt", null, "用户账号", -1), S("dd", null, M(T.value.username_snapshot || "—"), 1)]),
						S("div", null, [t[4] ||= S("dt", null, "来源类型", -1), S("dd", null, M(N(s)(T.value.source_type)), 1)]),
						S("div", null, [t[5] ||= S("dt", null, "来源名称", -1), S("dd", null, M(T.value.source_name_snapshot || "—"), 1)]),
						S("div", null, [t[6] ||= S("dt", null, "业务场景", -1), S("dd", null, M(T.value.scene_name_snapshot), 1)]),
						S("div", null, [t[7] ||= S("dt", null, "问题分类", -1), S("dd", null, M(T.value.issue_category_name_snapshot), 1)]),
						S("div", null, [t[8] ||= S("dt", null, "联系方式（脱敏）", -1), S("dd", null, M(T.value.contact_display), 1)]),
						S("div", null, [t[9] ||= S("dt", null, "提交时间", -1), S("dd", null, M(N(u)(T.value.submitted_at)), 1)])
					]),
					S("section", null, [t[10] ||= S("h3", null, "反馈内容", -1), S("div", hn, M(T.value.content), 1)]),
					S("section", null, [
						S("h3", null, [t[11] ||= C(" 附件 ", -1), S("span", null, M(T.value.attachments?.length || 0), 1)]),
						T.value.attachments?.length ? b("", !0) : (k(), x("p", gn, "暂无附件")),
						(k(!0), x(_, null, fe(T.value.attachments, (e) => (k(), x("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [S("div", _n, [S("span", null, M(e.original_name || "图片附件") + " · " + M(Math.ceil(e.byte_size / 1024)) + " KB", 1), w(N(d), {
							size: "sm",
							loading: D.value === e.id,
							onClick: (t) => ue(e.id)
						}, {
							default: R(() => [...t[12] ||= [C("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), E.value[e.id] ? (k(), x("img", {
							key: 0,
							src: E.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, vn)) : b("", !0)]))), 128))
					]),
					t[13] ||= S("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : b("", !0)
			], 8, fn)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-41056a0a"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function bn() {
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
	}, { isOpenRetry: !1 }), s = p(e, "/cms/announcement/upload"), c = p(e, "/cms/announcement/categories/upload"), ee = [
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
	function te(e, t) {
		let n = e?.categories.find((e) => e.id === String(t));
		if (!n) return "—";
		let r = e?.categories.find((e) => e.id === n.parent_id);
		return r ? `${r.name} / ${n.name}` : n.name;
	}
	function l(e) {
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
		announcementPublishStates: ee,
		announcementCategoryLabel: te,
		announcementError: l
	};
}
//#endregion
//#region src/cms/views/content/announcement/categories/index.vue?vue&type=script&setup=true&lang.ts
var xn = { class: "announcement-categories" }, Sn = ["aria-busy"], Cn = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, wn = { class: "taxonomy-editor__field" }, Tn = { class: "taxonomy-editor__row" }, En = "分类", Dn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(t) {
		let { hasPermission: i } = H(), { formatDateTime: o } = H(), { announcementError: s, deleteAnnouncement: f, getAnnouncementMetadata: ne, getAnnouncementList: re, getAnnouncementDetail: ae, saveAnnouncement: oe } = bn(), p = (e) => i([`cms_announcement_category:${e}`]), h = j(), _ = j(), T = X(ne, (e) => {
			h.value = e;
		}), E = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Y(),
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
		], { proTableBindings: se, rows: ce, reload: ue, currentPage: A } = T.bindTable(ie({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await q(() => re("categories", {
					...a,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), s = Math.max(1, Math.ceil(o.total / n));
				return t > s && (A.value = s), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (pe.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: fe, expanded: pe, groups: P, allExpanded: F, toggle: me, toggleAll: I } = J(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), z = de(L()), B = ve(ne, (e) => {
			_.value = e, e.categories.some((e) => e.id === z.parent_id && !e.parent_id) || (z.parent_id = "");
		}), { pending: V, failure: ge } = B, U = "", W = j(!1), G = j(!1), be = j(!1), Z = j(!1), Se = j(!1), Ce = j(""), we = j(!1), Te = j(""), Q = j(!1), $ = v(() => !p(z.id ? "edit" : "add")), Ee = v(() => be.value || Z.value), De = "", Oe;
		async function ke(e) {
			B.reset(), Oe?.abort(), Oe = new AbortController();
			let t = Oe;
			U = "", Object.assign(z, L(), { id: e || "" }), Te.value = "", Se.value = !1, Ce.value = "", we.value = !1, W.value = !0, G.value = !0, De = JSON.stringify(z);
			try {
				if (_.value = await ne(t.signal, B.scope(!e)), !e || t.signal.aborted) return;
				let n = await ae("categories", e, t.signal);
				if (_.value = await ne(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				U = n.image_media_id || "", Object.assign(z, {
					image_media_id: U,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), De = JSON.stringify(z);
			} catch (e) {
				t.signal.aborted || (we.value = !0, Te.value = s(e));
			} finally {
				t.signal.aborted || (G.value = !1);
			}
		}
		function Ae() {
			return Ee.value ? !1 : !G.value && !we.value && JSON.stringify(z) !== De ? (Q.value = !0, !1) : (Oe?.abort(), !0);
		}
		function je() {
			Ae() && (W.value = !1);
		}
		function Me() {
			Oe?.abort(), Q.value = !1, W.value = !1;
		}
		async function Ne() {
			if (!($.value || Ee.value || G.value || we.value || V.value || ge.value)) {
				if (!z.name.trim() || z.sort_order === null) {
					Te.value = "请填写分类名称和排序";
					return;
				}
				be.value = !0, Te.value = "";
				try {
					await oe("categories", {
						target_space_ids: !z.id && B.enabled ? z.target_space_ids : void 0,
						name: z.name,
						parent_id: z.parent_id || null,
						...!z.parent_id && z.image_media_id !== U ? { image_media_id: z.image_media_id || null } : {},
						sort_order: z.sort_order,
						is_enabled: z.is_enabled,
						id: z.id || void 0,
						row_version: z.id ? z.row_version : void 0
					}), W.value = !1, u.success("保存成功"), await Promise.all([ue(), Le()]);
				} catch (e) {
					Te.value = s(e);
				} finally {
					be.value = !1;
				}
			}
		}
		function Pe() {
			!z.id || !p("delete") || Ee.value || G.value || we.value || (Ce.value = "", Se.value = !0);
		}
		async function Fe() {
			if (!(!Se.value || !z.id || !p("delete") || Ee.value || G.value || we.value)) {
				Z.value = !0, Ce.value = "";
				try {
					await f("categories", z.id, z.row_version), Se.value = !1, W.value = !1, u.success("分类已删除"), await Promise.all([ue(), Le()]);
				} catch (e) {
					Ce.value = s(e);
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
		return le(() => {
			Oe?.abort();
		}), (t, i) => (k(), x("div", xn, [
			w(N(te), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${En}管理`,
				data: N(fe)
			}), {
				"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": R(() => [p("add") ? (k(), y(N(d), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: i[0] ||= (e) => ke()
				}, {
					icon: R(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: R(() => [C("新增" + M(En))]),
					_: 1
				})) : b("", !0), w(N(d), {
					size: "sm",
					disabled: !N(P).children.size,
					onClick: N(I)
				}, {
					icon: R(() => [w(N(g), {
						name: N(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: R(() => [C(" " + M(N(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": R(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(P).children.has(e.id),
					expanded: N(pe).has(e.id),
					onToggle: (t) => N(me)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": R(({ row: e }) => [w(N(d), {
					size: "sm",
					"icon-only": "",
					title: p("edit") ? `编辑${En}` : `${En}详情`,
					"aria-label": p("edit") ? `编辑${En}` : `${En}详情`,
					onClick: (t) => ke(e.id)
				}, {
					default: R(() => [w(N(g), {
						name: p("edit") ? "square-pen" : "panel-right-open",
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
			w(N(l), {
				modelValue: W.value,
				"onUpdate:modelValue": i[7] ||= (e) => W.value = e,
				title: `${z.id ? "编辑" : "新增"}公告${En}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ae
			}, {
				footer: R(() => [
					z.id && p("delete") ? (k(), y(N(d), {
						key: 0,
						variant: "danger",
						disabled: G.value || we.value || Ee.value,
						onClick: Pe
					}, {
						icon: R(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: R(() => [i[13] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						disabled: Ee.value,
						onClick: je
					}, {
						default: R(() => [...i[14] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					$.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						variant: "primary",
						loading: be.value,
						disabled: G.value || we.value || Z.value || N(V) || !!N(ge),
						onClick: Ne
					}, {
						default: R(() => [C("保存" + M(En))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: R(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": G.value
				}, [
					G.value ? (k(), x("div", Cn, [w(N(g), {
						name: "loader-circle",
						class: "announcement-spin",
						size: 24
					}), S("span", null, "正在读取" + M(En) + "...")])) : b("", !0),
					Te.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Te.value
					}, null, 8, ["description"])) : b("", !0),
					!G.value && !we.value ? (k(), y(N(c), {
						key: 2,
						model: z,
						"label-position": "top",
						onSubmit: he(Ne, ["prevent"])
					}, {
						default: R(() => [
							!z.id && N(B).enabled ? (k(), y(_e, {
								key: 0,
								modelValue: z.target_space_ids,
								"onUpdate:modelValue": [i[1] ||= (e) => z.target_space_ids = e, N(B).update],
								options: _.value?.cms_create_targets,
								disabled: Ee.value || $.value,
								error: N(ge)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							z.id ? (k(), y(N(a), {
								key: 1,
								label: "分类ID"
							}, {
								default: R(() => [w(N(m), {
									"model-value": z.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(a), {
								label: `${En}名称`,
								required: ""
							}, {
								default: R(() => [w(N(m), {
									modelValue: z.name,
									"onUpdate:modelValue": i[2] ||= (e) => z.name = e,
									maxlength: 120,
									disabled: $.value || Ee.value,
									"aria-label": `${En}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(N(a), { label: "父分类" }, {
								default: R(() => [S("div", wn, [w(N(r), {
									modelValue: z.parent_id,
									"onUpdate:modelValue": i[3] ||= (e) => z.parent_id = e,
									options: Ie.value,
									disabled: $.value || Ee.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), i[12] ||= S("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							z.parent_id ? b("", !0) : (k(), y(N(a), {
								key: 2,
								label: "分类图片"
							}, {
								default: R(() => [w(Mt, {
									modelValue: z.image_media_id,
									"onUpdate:modelValue": i[4] ||= (e) => z.image_media_id = e,
									options: _.value?.category_image_presets || [],
									"group-name": "announcement-category-image",
									disabled: $.value || Ee.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							S("div", Tn, [w(N(a), {
								label: "前端排序",
								required: ""
							}, {
								default: R(() => [w(N(e), {
									modelValue: z.sort_order,
									"onUpdate:modelValue": i[5] ||= (e) => z.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: $.value || Ee.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(a), { label: "启用状态" }, {
								default: R(() => [w(xe, {
									modelValue: z.is_enabled,
									"onUpdate:modelValue": i[6] ||= (e) => z.is_enabled = e,
									disabled: $.value || Ee.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : b("", !0)
				], 8, Sn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			w(N(l), {
				modelValue: Se.value,
				"onUpdate:modelValue": i[9] ||= (e) => Se.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !Z.value
			}, {
				footer: R(() => [w(N(d), {
					disabled: Z.value,
					onClick: i[8] ||= (e) => Se.value = !1
				}, {
					default: R(() => [...i[15] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "danger",
					loading: Z.value,
					onClick: Fe
				}, {
					default: R(() => [...i[16] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [S("p", null, "确认删除分类“" + M(z.name) + "”？有关联公告或子分类的分类无法删除。", 1), Ce.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Ce.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(l), {
				modelValue: Q.value,
				"onUpdate:modelValue": i[11] ||= (e) => Q.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: i[10] ||= (e) => Q.value = !1 }, {
					default: R(() => [...i[17] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Me
				}, {
					default: R(() => [...i[18] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-f9b920da"]]), On = ["aria-busy"], kn = { class: "article-editor__header" }, An = { class: "article-editor__heading" }, jn = { class: "article-editor__commands" }, Mn = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Nn = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Pn = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Fn = {
	key: 1,
	class: "article-editor__failure"
}, In = {
	key: 0,
	class: "article-editor__error"
}, Ln = { class: "article-editor__body" }, Rn = { class: "article-editor__settings" }, zn = { class: "article-editor__content" }, Bn = ["aria-invalid", "disabled"], Vn = ["aria-invalid", "disabled"], Hn = {
	class: "announcement-delete-dialog__icon",
	"aria-hidden": "true"
}, Un = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(i, { emit: o }) {
		let { hasPermission: s } = H(), { announcementError: ee, announcementCategoryLabel: te, deleteAnnouncement: ne, getAnnouncementDetail: re, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = bn(), p = i, h = o, T = j(!0), E = j(!1), D = j(!1), O = j(""), se = j(!1), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = v(() => s(["cms_announcement:publish"])), L = v(() => !s([`cms_announcement:${p.articleId ? "edit" : "add"}`]) || !I.value && F.value !== "draft"), B = v(() => s(["cms_announcement:delete"]) && (I.value || F.value === "draft"));
		async function V() {
			if (!(!B.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await ne("articles", q.id, q.row_version), Ee = JSON.stringify(q), u.success("公告已删除"), h("saved");
				} catch (e) {
					O.value = ee(e), fe.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let U = v(() => L.value || E.value), W = ve(ie, (e) => {
			P.value = e, e.categories.some((e) => e.id === q.category_id && e.parent_id && e.effective_enabled) || (q.category_id = "");
		}), { pending: G, failure: K } = W, q = de({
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
		}), { editorRoot: J, seoInput: Y, fieldRules: X, fieldErrors: ye, pendingCount: be, saveError: Z, validateSave: xe, setSaveFailure: Se, focusFirstError: Ce, focusSeoError: we } = je(q, () => P.value?.categories || [], "announcement", se), Te = v(() => (P.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: te(P.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Q = v(() => P.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), $ = v({
			get: () => Q.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), Ee = "", De;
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
				if (P.value = await ie(e.signal, W.scope(!p.articleId)), p.articleId) {
					let t = await re("articles", p.articleId, e.signal);
					if (P.value = await ie(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					q.scheduled_local = t.publish_status === "scheduled" ? Oe(t.scheduled_at) : "", F.value = t.publish_status;
				}
				Ee = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (O.value = ee(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ae = () => !T.value && !D.value && Ee !== JSON.stringify(q);
		function Me() {
			Ae() ? ce.value = !0 : h("close");
		}
		function Ne() {
			F.value === "draft" ? Fe("draft") : A.value = !0;
		}
		function Pe() {
			A.value = !1, Fe("draft");
		}
		async function Fe(e) {
			if (U.value || T.value || D.value || G.value || K.value || (O.value = "", !await xe(e))) return;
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
				}), Ee = JSON.stringify(q), u.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), h("saved");
			} catch (e) {
				Se(e);
			} finally {
				E.value = !1;
			}
			be.value && await Ce();
		}
		function Ie(e) {
			O.value = ee(e);
		}
		let Le = (e) => {
			Ae() && (e.preventDefault(), e.returnValue = "");
		};
		return ge(() => !E.value && (!Ae() || window.confirm("公告有未保存的修改，确定离开？"))), ue(() => {
			ke(), window.addEventListener("beforeunload", Le);
		}), le(() => {
			De?.abort(), window.removeEventListener("beforeunload", Le);
		}), (o, s) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", kn, [
				w(N(d), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: E.value,
					onClick: Me
				}, {
					default: R(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", An, [S("h2", null, M(i.articleId ? "编辑公告" : "新增公告"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", jn, [
					i.articleId && B.value ? (k(), y(N(d), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: s[0] ||= (e) => fe.value = !0
					}, {
						default: R(() => [...s[27] ||= [C("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(d), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: s[1] ||= (e) => se.value = !0
					}, {
						icon: R(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: R(() => [s[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					L.value ? b("", !0) : (k(), y(N(d), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || N(G) || !!N(K),
						onClick: Ne
					}, {
						icon: R(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: R(() => [s[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(Z) ? (k(), x("span", Mn, M(N(Z)), 1)) : b("", !0),
					!L.value && N(be) ? (k(), x("span", Nn, "还有 " + M(N(be)) + " 项待完善", 1)) : b("", !0),
					!L.value && I.value ? (k(), y(N(d), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || N(G) || !!N(K),
						loading: E.value,
						onClick: s[2] ||= (e) => Fe(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: R(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: R(() => [C(M(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (k(), x("div", Pn, [w(N(g), {
				name: "loader-circle",
				class: "announcement-spin",
				size: 28
			}), s[30] ||= S("span", null, "正在读取公告资料...", -1)])) : D.value ? (k(), x("div", Fn, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(d), { onClick: ke }, {
				default: R(() => [...s[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [O.value ? (k(), x("div", In, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", Ln, [S("aside", Rn, [w(N(c), {
				model: q,
				rules: N(X),
				"label-position": "top",
				onSubmit: s[11] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					!p.articleId && N(W).enabled ? (k(), y(_e, {
						key: 0,
						modelValue: q.target_space_ids,
						"onUpdate:modelValue": [s[3] ||= (e) => q.target_space_ids = e, N(W).update],
						options: P.value?.cms_create_targets,
						disabled: U.value,
						error: N(K)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(a), {
						label: "公告分类",
						prop: "category_id",
						error: N(ye).category_id,
						required: ""
					}, {
						default: R(() => [w(N(r), {
							modelValue: $.value,
							"onUpdate:modelValue": s[4] ||= (e) => $.value = e,
							options: Te.value,
							placeholder: Q.value ? "原分类：" + Q.value.name + "（一级）" : "请选择二级分类",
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
					s[32] ||= S("h3", null, "公告设置", -1),
					w(N(a), {
						label: "内容来源",
						prop: "content_source",
						error: N(ye).content_source
					}, {
						default: R(() => [w(N(m), {
							modelValue: q.content_source,
							"onUpdate:modelValue": s[5] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: U.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "作者署名",
						prop: "author_name",
						error: N(ye).author_name
					}, {
						default: R(() => [w(N(m), {
							modelValue: q.author_name,
							"onUpdate:modelValue": s[6] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: U.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "前端排序",
						prop: "sort_order",
						error: N(ye).sort_order
					}, {
						default: R(() => [w(N(e), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": s[7] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: U.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[33] ||= S("h3", null, "发布设置", -1),
					w(N(a), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: N(ye).helpful_enabled
					}, {
						default: R(() => [w(Ft, {
							modelValue: q.helpful_enabled,
							"onUpdate:modelValue": s[8] ||= (e) => q.helpful_enabled = e,
							disabled: U.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(ye).is_enabled
					}, {
						default: R(() => [w(Ft, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": s[9] ||= (e) => q.is_enabled = e,
							disabled: U.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(ye).scheduled_local
					}, {
						default: R(() => [w(N(m), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": s[10] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: U.value || !I.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					s[34] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", zn, [w(N(c), {
				model: q,
				rules: N(X),
				"label-position": "top",
				onSubmit: s[15] ||= he(() => {}, ["prevent"])
			}, {
				default: R(() => [
					w(N(a), {
						label: "标题",
						prop: "title",
						error: N(ye).title,
						required: ""
					}, {
						default: R(() => [w(N(m), {
							modelValue: q.title,
							"onUpdate:modelValue": s[12] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: U.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "摘要",
						prop: "summary",
						error: N(ye).summary
					}, {
						default: R(() => [z(S("textarea", {
							"onUpdate:modelValue": s[13] ||= (e) => q.summary = e,
							"aria-invalid": !!N(ye).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: U.value,
							"aria-label": "公告摘要"
						}, null, 8, Bn), [[me, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(a), {
						label: "正文",
						prop: "body_html",
						error: N(ye).body_html
					}, {
						default: R(() => [w(N(t), {
							modelValue: q.body_html,
							"onUpdate:modelValue": s[14] ||= (e) => q.body_html = e,
							readonly: L.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": R(({ url: e, setUrl: t, setBusy: n }) => [w(f, {
								label: "正文图片",
								"model-value": e,
								upload: N(oe),
								"onUpdate:modelValue": t,
								onBusyChange: n,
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
			w(N(l), {
				modelValue: se.value,
				"onUpdate:modelValue": s[19] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: R(() => [w(N(d), {
					variant: "primary",
					onClick: s[18] ||= (e) => se.value = !1
				}, {
					default: R(() => [...s[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: R(() => [w(N(c), {
					model: q,
					rules: N(X),
					"label-position": "top",
					onSubmit: s[17] ||= he(() => {}, ["prevent"])
				}, {
					default: R(() => [w(N(a), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(ye).seo_description
					}, {
						default: R(() => [z(S("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": s[16] ||= (e) => q.seo_description = e,
							"aria-invalid": !!N(ye).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: U.value,
							"aria-label": "SEO 描述"
						}, null, 8, Vn), [[me, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: fe.value,
				"onUpdate:modelValue": s[21] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": R(() => [S("span", Hn, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: R(() => [w(N(d), {
					disabled: E.value,
					onClick: s[20] ||= (e) => fe.value = !1
				}, {
					default: R(() => [...s[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "warning",
					loading: E.value,
					onClick: V
				}, {
					default: R(() => [...s[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: R(() => [w(N(n), {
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
			w(N(l), {
				modelValue: ce.value,
				"onUpdate:modelValue": s[24] ||= (e) => ce.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[22] ||= (e) => ce.value = !1 }, {
					default: R(() => [...s[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: s[23] ||= (e) => h("close")
				}, {
					default: R(() => [...s[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(l), {
				modelValue: A.value,
				"onUpdate:modelValue": s[26] ||= (e) => A.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: R(() => [w(N(d), { onClick: s[25] ||= (e) => A.value = !1 }, {
					default: R(() => [...s[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(d), {
					variant: "primary",
					onClick: Pe
				}, {
					default: R(() => [...s[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, On));
	}
}), [["__scopeId", "data-v-84a74579"]]), Wn = { class: "announcement-articles" }, Gn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { announcementPublishStates: r, announcementCategoryLabel: i, getAnnouncementList: a, getAnnouncementMetadata: o } = bn(), s = j(!1), c = j(), l = (e) => t([`cms_announcement:${e}`]), u = j(), f = X(o, (e) => {
			u.value = e;
		}), ne = [
			...Y(),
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
		]), { proTableBindings: ae, reload: oe } = f.bindTable(ie({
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
		})), p = f.loadMetadata;
		function m(e) {
			c.value = e, s.value = !0;
		}
		function h() {
			s.value = !1, oe(), p();
		}
		return (e, t) => (k(), x("div", Wn, [s.value ? (k(), y(Un, {
			key: 0,
			"article-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), z(w(N(te), O(N(ae), {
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
			"cell-cms_source_type": R(({ row: e }) => [w(ye, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": R(() => [l("add") ? (k(), y(N(d), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: R(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: R(() => [t[2] ||= C("新增公告", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: R(() => [C(M(N(r).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": R(({ row: e }) => [w(N(ee), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: R(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": R(({ row: e }) => [C(M(N(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": R(({ row: e }) => [w(N(d), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑公告" : "公告详情",
				"aria-label": l("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => m(e.id)
			}, {
				default: R(() => [w(N(g), {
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
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function Kn() {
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
function qn() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
var Jn = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, Yn = (e, t) => `${e}:${t}`;
function Xn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[Yn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function Zn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [Yn(e.key, t.locale), t.text])));
}
function Qn(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var $n = (e) => !!e && ["queued", "running"].includes(e.status), er = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, tr = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function nr(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var rr = ["aria-busy"], ir = { class: "translation-toolbar surface" }, ar = { class: "translation-title" }, or = { class: "translation-title__icon" }, sr = { class: "translation-progress" }, cr = { class: "translation-toolbar__actions" }, lr = { class: "source-language" }, ur = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, dr = { key: 0 }, fr = { key: 1 }, pr = ["title"], mr = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, hr = [
	"disabled",
	"title",
	"onClick"
], gr = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, _r = { class: "module-count" }, vr = { class: "translation-workspace surface" }, yr = { class: "content-browser" }, br = { class: "content-browser__header" }, xr = ["aria-busy"], Sr = {
	key: 0,
	class: "region-status",
	role: "status"
}, Cr = [
	"aria-current",
	"disabled",
	"onClick"
], wr = { class: "content-item__text" }, Tr = ["title"], Er = {
	key: 0,
	class: "region-status"
}, Dr = { class: "content-browser__footer" }, Or = ["aria-busy"], kr = {
	key: 0,
	class: "editor-state",
	role: "status"
}, Ar = { class: "translation-editor__header" }, jr = { class: "translation-editor__title" }, Mr = { key: 0 }, Nr = ["title"], Pr = { class: "source-field" }, Fr = { class: "section-heading" }, Ir = [
	"value",
	"rows",
	"aria-label"
], Lr = { class: "section-heading target-heading" }, Rr = {
	key: 0,
	class: "empty-source"
}, zr = {
	key: 1,
	class: "empty-source"
}, Br = ["data-locale"], Vr = { class: "target-field__heading" }, Hr = ["for"], Ur = {
	key: 0,
	class: "status-stale"
}, Wr = {
	key: 1,
	class: "status-ready"
}, Gr = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"maxlength",
	"disabled",
	"dir",
	"placeholder"
], Kr = { class: "target-field__count" }, qr = {
	key: 2,
	class: "editor-state"
}, Jr = { class: "job-confirm" }, Yr = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { cancelTranslationJob: t, createTranslationJob: c, getTranslationDetail: te, getTranslationJob: f, getTranslationList: ie, getTranslationMetadata: ae, getTranslationSettings: p, saveTranslations: h, saveTranslationSettings: T, testTranslationConnection: E } = Kn(), { hasPermission: D } = H(), O = j(), A = j(""), de = j("news:content"), pe = j([]), P = j(), F = j(""), I = j("title"), L = j(""), he = j(""), V = j(1), U = j(0), _e = j({}), ve = j(!1), W = j(!1), G = j(!1), K = j(!1), q = j(""), J = j(""), Y = j(), X = j(null), ye = j(!1), be = j(!1), Z = {
			load: () => p(A.value, Ae.signal),
			save: (e, t) => {
				if (Le.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return T(e, t);
			},
			testConnection: (e, t) => E(e.space_id, e.space_revision, t)
		}, xe = j(!1), Se = j("field"), Ce = j([]), we = j(""), Te = j(!1), Q = j(!1), $, Ee, De, Oe, ke, Ae = new AbortController(), je, Me = "", Ne = v(() => D(["cms_translation:edit"])), Pe = v(() => D(["cms_translation:config"])), Fe = v(() => D(["cms_translation:translate"])), Ie = v(() => K.value || be.value || Te.value), Le = v(() => Xn(P.value, _e.value).length > 0), Re = v(() => Jn(O.value?.done || 0, O.value?.total || 0)), ze = v(() => ({
			space_id: A.value,
			module: de.value.split(":")[0],
			kind: de.value.endsWith(":category") ? "category" : "content"
		})), Be = v(() => O.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), Ve = v(() => O.value?.locales.filter((e) => e.code !== O.value?.source_locale) || []), He = v(() => Ve.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ue = v(() => O.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), We = v(() => He.value.filter((e) => Ze(String(e.value)))), Ge = v(() => O.value?.locales.find((e) => e.code === O.value?.source_locale)?.label || O.value?.source_locale || "简体中文"), Ke = v(() => P.value?.fields.find((e) => e.key === I.value)), qe = v(() => {
			let e = O.value?.modules.find((e) => e.key === de.value);
			return e?.kind === "category" ? `${O.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Je = v(() => {
			let e = [];
			for (let t of O.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Ye = v(() => !!A.value && O.value?.space_enabled && !!O.value.target_locales.length && !$n(X.value) && !Ie.value && !Le.value && !ve.value && !W.value), Xe = v(() => X.value ? Jn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (X.value?.counts[t] || 0), 0) + ($n(X.value) ? 0 : X.value.counts.failed || 0), X.value.total) : 0), Ze = (e) => O.value?.target_locales.includes(e) ?? !1, Qe = (e) => O.value?.locales.find((t) => t.code === e), $e = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function et(e) {
			Ie.value || (Le.value ? ($ = e, Q.value = !0) : e());
		}
		function tt() {
			let e = $;
			$ = void 0, Q.value = !1, _e.value = P.value ? Zn(P.value) : {}, e?.();
		}
		function nt() {
			Q.value = !1, $ = void 0, ke?.(!1), ke = void 0;
		}
		function rt(e) {
			e !== A.value && et(() => {
				A.value = e, L.value = "", he.value = "", V.value = 1, X.value = null, ct();
			});
		}
		function it(e) {
			e.available && de.value !== e.key && et(() => {
				de.value = e.key, L.value = "", he.value = "", V.value = 1, ut();
			});
		}
		function at(e) {
			et(() => {
				V.value = e, ut();
			});
		}
		function ot() {
			et(() => {
				he.value = L.value.trim(), V.value = 1, ut();
			});
		}
		function st(e) {
			e !== F.value && et(() => {
				dt(e);
			});
		}
		async function ct() {
			Oe?.abort();
			let e = Oe = new AbortController();
			ve.value = !0, q.value = "";
			try {
				let t = await ae(A.value || void 0, e.signal);
				if (e.signal.aborted) return;
				O.value = t, A.value = t.space_id || "", await ut(), vt();
			} catch (t) {
				e.signal.aborted || (q.value = nr(t));
			} finally {
				e.signal.aborted || (ve.value = !1);
			}
		}
		async function lt() {
			let e = A.value;
			if (e) try {
				let t = await ae(e, Ae.signal);
				e === A.value && (O.value = t);
			} catch {}
		}
		async function ut() {
			Ee?.abort(), De?.abort();
			let e = Ee = new AbortController();
			if (W.value = !0, G.value = !1, P.value = void 0, F.value = "", _e.value = {}, q.value = "", !A.value) {
				pe.value = [], U.value = 0, W.value = !1;
				return;
			}
			let t = { ...ze.value };
			try {
				let n = await ie(t, he.value, V.value, e.signal);
				if (e.signal.aborted) return;
				pe.value = n.lists, U.value = n.count, pe.value[0] && await dt(pe.value[0].id);
			} catch (t) {
				e.signal.aborted || (pe.value = [], U.value = 0, q.value = nr(t));
			} finally {
				e.signal.aborted || (W.value = !1);
			}
		}
		async function dt(e) {
			De?.abort();
			let t = De = new AbortController();
			G.value = !0, F.value = e, P.value = void 0, _e.value = {}, q.value = "";
			try {
				let n = await te({ ...ze.value }, e, t.signal);
				if (t.signal.aborted) return;
				P.value = n, _e.value = Zn(n), n.fields.some((e) => e.key === I.value) || (I.value = n.fields[0]?.key || ""), Y.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (q.value = nr(e));
			} finally {
				t.signal.aborted || (G.value = !1);
			}
		}
		async function ft() {
			if (!P.value || !Ne.value || Ie.value) return;
			let e = Xn(P.value, _e.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					q.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				K.value = !0, q.value = "";
				try {
					let t = await h({ ...ze.value }, P.value.id, e);
					P.value = t, _e.value = Zn(t);
					let n = pe.value.findIndex((e) => e.id === t.id);
					n >= 0 && (pe.value[n] = t), u.success("翻译已保存"), lt();
				} catch (e) {
					q.value = nr(e);
				} finally {
					K.value = !1;
				}
			}
		}
		async function pt(e) {
			J.value = e, await se();
			let t = Y.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function mt() {
			Pe.value && A.value && !Le.value ? ye.value = !0 : Le.value && u.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function ht(e) {
			Se.value = e, Ce.value = [...O.value?.target_locales || []], we.value = "", Me = qn(), xe.value = !0;
		}
		async function gt() {
			if (!(!Ce.value.length || Te.value)) {
				Te.value = !0, we.value = "";
				try {
					let e = await c({ ...ze.value }, {
						request_key: Me,
						target_locales: Ce.value,
						...Se.value === "field" ? {
							id: F.value,
							field_name: I.value
						} : { keyword: he.value }
					});
					X.value = e.job, xe.value = !1, u.success("翻译任务已提交"), _t();
				} catch (e) {
					we.value = nr(e);
				} finally {
					Te.value = !1;
				}
			}
		}
		function _t() {
			clearTimeout(je), $n(X.value) && (je = setTimeout(() => {
				vt();
			}, 3e3));
		}
		async function vt() {
			let e = A.value;
			if (!e || Ae.signal.aborted) return;
			let t = $n(X.value);
			try {
				let n = await f(e, Ae.signal);
				if (e !== A.value) return;
				X.value = n.job, t && !$n(X.value) && (await lt(), !Le.value && !Ie.value && F.value && await dt(F.value));
			} catch {}
			_t();
		}
		async function yt() {
			if (X.value) try {
				let e = await t(A.value, X.value.id);
				X.value = e.job, clearTimeout(je), lt();
			} catch (e) {
				q.value = nr(e);
			}
		}
		function bt(e) {
			(Le.value || Ie.value) && (e.preventDefault(), e.returnValue = "");
		}
		return ge(() => !Le.value && !Ie.value || !Ie.value && new Promise((e) => {
			ke?.(!1), ke = e, $ = () => {
				ke = void 0, e(!0);
			}, Q.value = !0;
		})), ue(() => {
			window.addEventListener("beforeunload", bt), ct();
		}), le(() => {
			ke?.(!1), Ae.abort(), Ee?.abort(), De?.abort(), Oe?.abort(), clearTimeout(je), window.removeEventListener("beforeunload", bt);
		}), (e, t) => (k(), x("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": ve.value
		}, [
			S("header", ir, [S("div", ar, [S("span", or, [w(N(g), {
				name: "globe",
				size: 21
			})]), S("div", null, [t[15] ||= S("h1", null, "语言翻译管理", -1), S("div", sr, [
				S("strong", null, M(Re.value) + "%", 1),
				w(N(s), {
					percentage: Re.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				S("span", null, M(O.value?.done.toLocaleString() || 0) + " / " + M(O.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), S("div", cr, [
				w(N(r), {
					"model-value": A.value,
					options: Be.value,
					size: "sm",
					disabled: ve.value || Ie.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": t[0] ||= (e) => rt(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				S("span", lr, [t[16] ||= C("内容源语言 ", -1), S("b", null, M(Ge.value), 1)]),
				Pe.value ? (k(), y(N(o), {
					key: 0,
					disabled: !A.value || Ie.value,
					onClick: mt
				}, null, 8, ["disabled"])) : b("", !0),
				Fe.value ? (k(), y(N(d), {
					key: 1,
					size: "sm",
					disabled: !Ye.value,
					onClick: t[1] ||= (e) => ht("batch")
				}, {
					icon: R(() => [w(N(g), {
						name: "rocket",
						size: 14
					})]),
					default: R(() => [t[17] ||= C("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Fe.value ? (k(), y(N(d), {
					key: 2,
					size: "sm",
					disabled: !Ye.value || !P.value || !Ke.value?.translatable,
					onClick: t[2] ||= (e) => ht("field")
				}, {
					icon: R(() => [w(N(g), {
						name: "globe",
						size: 14
					})]),
					default: R(() => [t[18] ||= C("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Ne.value ? (k(), y(N(d), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: K.value,
					disabled: !Le.value || Ie.value || !O.value?.space_enabled,
					onClick: ft
				}, {
					icon: R(() => [w(N(g), {
						name: "save",
						size: 14
					})]),
					default: R(() => [t[19] ||= C("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : b("", !0)
			])]),
			q.value ? (k(), y(N(n), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: t[3] ||= (e) => q.value = ""
			}, {
				default: R(() => [C(M(q.value), 1)]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.space_enabled && A.value ? (k(), y(N(n), {
				key: 1,
				type: "warning"
			}, {
				default: R(() => [...t[20] ||= [C("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.target_locales.length && A.value ? (k(), y(N(n), {
				key: 2,
				type: "info"
			}, {
				default: R(() => [...t[21] ||= [C("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			X.value ? (k(), x("div", ur, [
				w(N(g), {
					name: N($n)(X.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				S("strong", null, M(N(er)[X.value.status] || X.value.status), 1),
				S("span", null, "任务 #" + M(X.value.id), 1),
				w(N(s), {
					percentage: Xe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				S("span", null, [
					C(M(X.value.counts.succeeded || 0) + " / " + M(X.value.total) + " 已完成", 1),
					X.value.counts.failed ? (k(), x("span", dr, " · " + M(X.value.counts.failed) + " 失败", 1)) : b("", !0),
					X.value.counts.skipped ? (k(), x("span", fr, " · " + M(X.value.counts.skipped) + " 冲突跳过", 1)) : b("", !0)
				]),
				N($n)(X.value) && Fe.value ? (k(), y(N(d), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Ie.value,
					onClick: yt
				}, {
					default: R(() => [...t[22] ||= [C("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (k(), y(N(d), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: t[4] ||= (e) => X.value = null
				}, {
					default: R(() => [...t[23] ||= [C("收起", -1)]]),
					_: 1
				})),
				X.value.errors.length ? (k(), x("span", {
					key: 2,
					class: "translation-job__error",
					title: X.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, M(X.value.errors[0].error_code) + "（可重新提交补翻）", 9, pr)) : b("", !0)
			])) : b("", !0),
			S("div", mr, [(k(!0), x(_, null, fe(Ve.value, (e) => (k(), x("button", {
				key: e.code,
				type: "button",
				class: ce(["language-card", {
					"is-active": J.value === e.code,
					"is-disabled": !Ze(e.code)
				}]),
				disabled: !Ze(e.code),
				title: Ze(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => pt(e.code)
			}, [
				S("span", null, M(e.flag), 1),
				S("span", null, M(e.label), 1),
				S("strong", null, M(Ze(e.code) ? N(Jn)(e.done, e.total) + "%" : "未启用"), 1),
				w(N(s), {
					percentage: N(Jn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, hr))), 128))]),
			S("nav", gr, [(k(!0), x(_, null, fe(Je.value, (e) => (k(), x("div", {
				key: e[0].module,
				class: "module-group"
			}, [(k(!0), x(_, null, fe(e, (e) => (k(), y(N(d), {
				key: e.key,
				variant: de.value === e.key ? "primary" : "text",
				plain: de.value === e.key,
				size: "sm",
				disabled: !e.available || Ie.value,
				title: e.reason,
				"aria-pressed": de.value === e.key,
				onClick: (t) => it(e)
			}, {
				default: R(() => [
					e.kind === "category" ? b("", !0) : (k(), y(N(g), {
						key: 0,
						name: $e(e.module),
						size: 14
					}, null, 8, ["name"])),
					C(M(e.label), 1),
					S("span", _r, M(e.count), 1)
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
			S("main", vr, [S("aside", yr, [
				S("div", br, [S("div", null, [S("strong", null, M(qe.value), 1), S("span", null, M(U.value) + " 条" + M(ze.value.kind === "category" ? "分类" : "内容"), 1)]), w(N(m), {
					modelValue: L.value,
					"onUpdate:modelValue": t[5] ||= (e) => L.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: B(ot, ["enter"])
				}, {
					prefix: R(() => [w(N(g), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				S("div", {
					class: "content-browser__list",
					"aria-busy": W.value
				}, [W.value ? (k(), x("p", Sr, "加载内容中…")) : (k(), x(_, { key: 1 }, [(k(!0), x(_, null, fe(pe.value, (e) => (k(), x("button", {
					key: e.id,
					type: "button",
					class: ce(["content-item", { "is-selected": F.value === e.id }]),
					"aria-current": F.value === e.id ? "true" : void 0,
					disabled: Ie.value,
					onClick: (t) => st(e.id)
				}, [S("span", wr, [S("strong", { title: e.title }, M(e.title), 9, Tr), S("small", null, M(N(tr)[e.publish_status || ""] || "分类") + " · " + M(e.done) + "/" + M(e.total), 1)]), w(N(s), {
					type: "circle",
					percentage: N(Jn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, Cr))), 128)), pe.value.length ? b("", !0) : (k(), x("p", Er, M(he.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, xr),
				S("footer", Dr, [
					w(N(d), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: V.value <= 1 || W.value || Ie.value,
						onClick: t[6] ||= (e) => at(V.value - 1)
					}, {
						default: R(() => [w(N(g), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					S("span", null, M(V.value) + " / " + M(Math.max(1, Math.ceil(U.value / 30))), 1),
					w(N(d), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: V.value * 30 >= U.value || W.value || Ie.value,
						onClick: t[7] ||= (e) => at(V.value + 1)
					}, {
						default: R(() => [w(N(g), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), S("section", {
				class: "translation-editor",
				"aria-busy": G.value
			}, [G.value ? (k(), x("div", kr, [w(N(g), {
				name: "loader-circle",
				size: 28
			}), t[24] ||= S("p", null, "加载译文中…", -1)])) : P.value ? (k(), x(_, { key: 1 }, [S("header", Ar, [S("div", jr, [S("span", null, [C(M(qe.value) + " ", 1), Le.value ? (k(), x("em", Mr, "有未保存修改")) : b("", !0)]), S("h2", { title: P.value.title }, M(P.value.title), 9, Nr)]), w(N(i), {
				modelValue: I.value,
				"onUpdate:modelValue": t[8] ||= (e) => I.value = e
			}, {
				default: R(() => [(k(!0), x(_, null, fe(P.value.fields, (e) => (k(), y(N(re), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? N(Qn)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ke.value ? (k(), x("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: Y
			}, [
				S("section", Pr, [S("div", Fr, [S("strong", null, [C(M(Ge.value) + " ", 1), w(N(ee), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: R(() => [...t[25] ||= [C("内容源语言", -1)]]),
					_: 1
				})]), t[26] ||= S("span", null, "只读原文", -1)]), S("textarea", {
					value: Ke.value.source,
					readonly: "",
					rows: Ke.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ke.value.label}`
				}, null, 8, Ir)]),
				S("div", Lr, [t[27] ||= S("strong", null, "目标语言", -1), S("span", null, M(P.value.fields.find((e) => e.key === I.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ke.value.translatable ? Ke.value.translations.length ? (k(), x("div", {
					key: 2,
					class: ce(["target-grid", { "is-body": I.value === "body_html" }])
				}, [(k(!0), x(_, null, fe(Ke.value.translations, (e) => (k(), x("div", {
					key: e.locale,
					class: ce(["target-field", { "is-focused": J.value === e.locale }]),
					"data-locale": e.locale
				}, [
					S("div", Vr, [S("label", { for: `translation-${I.value}-${e.locale}` }, [C(M(Qe(e.locale)?.native || e.locale) + " ", 1), S("small", null, M(e.locale), 1)], 8, Hr), e.status === "stale" ? (k(), x("span", Ur, "原文已更新")) : e.status === "ready" ? (k(), x("span", Wr, M(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : b("", !0)]),
					z(S("textarea", {
						id: `translation-${I.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => _e.value[N(Yn)(I.value, e.locale)] = t,
						class: "translation-textarea",
						rows: I.value === "body_html" ? 10 : 2,
						maxlength: Ke.value.max_length,
						disabled: !Ne.value || !O.value?.space_enabled || Ie.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${Qe(e.locale)?.native || e.locale}翻译${I.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Gr), [[me, _e.value[N(Yn)(I.value, e.locale)]]]),
					S("div", Kr, M((_e.value[N(Yn)(I.value, e.locale)] || "").length.toLocaleString()) + " / " + M(Ke.value.max_length.toLocaleString()), 1)
				], 10, Br))), 128))], 2)) : (k(), x("div", zr, " 请先在“翻译配置”中启用目标语言。 ")) : (k(), x("div", Rr, [w(N(g), {
					name: "info",
					size: 18
				}), t[28] ||= C("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : b("", !0)], 64)) : (k(), x("div", qr, [w(N(oe), { description: q.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), q.value ? (k(), y(N(d), {
				key: 0,
				size: "sm",
				onClick: ct
			}, {
				default: R(() => [...t[29] ||= [C("重新加载", -1)]]),
				_: 1
			})) : b("", !0)]))], 8, Or)]),
			w(N(ne), {
				modelValue: ye.value,
				"onUpdate:modelValue": t[9] ||= (e) => ye.value = e,
				actions: Z,
				locales: Ue.value,
				onBusy: t[10] ||= (e) => be.value = e,
				onSaved: ct
			}, null, 8, ["modelValue", "locales"]),
			w(N(l), {
				modelValue: xe.value,
				"onUpdate:modelValue": t[13] ||= (e) => xe.value = e,
				title: Se.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !Te.value
			}, {
				footer: R(() => [w(N(d), {
					size: "sm",
					disabled: Te.value,
					onClick: t[12] ||= (e) => xe.value = !1
				}, {
					default: R(() => [...t[31] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(d), {
					variant: "primary",
					size: "sm",
					loading: Te.value,
					disabled: !Ce.value.length,
					onClick: gt
				}, {
					default: R(() => [...t[32] ||= [C("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: R(() => [S("div", Jr, [
					S("p", null, M(Se.value === "field" ? `当前内容的「${Ke.value?.label}」` : `当前空间「${qe.value}」${he.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					w(N(a), { label: "目标语言" }, {
						default: R(() => [w(N(r), {
							modelValue: Ce.value,
							"onUpdate:modelValue": t[11] ||= (e) => Ce.value = e,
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
					w(N(n), { type: "warning" }, {
						default: R(() => [...t[30] ||= [C("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					we.value ? (k(), y(N(n), {
						key: 0,
						type: "error"
					}, {
						default: R(() => [C(M(we.value), 1)]),
						_: 1
					})) : b("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			w(N(l), {
				modelValue: Q.value,
				"onUpdate:modelValue": t[14] ||= (e) => Q.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: nt
			}, {
				footer: R(() => [w(N(d), {
					size: "sm",
					onClick: nt
				}, {
					default: R(() => [...t[33] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(d), {
					size: "sm",
					variant: "warning",
					onClick: tt
				}, {
					default: R(() => [...t[34] ||= [C("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, rr));
	}
}), [["__scopeId", "data-v-d03815fd"]]), Xr = {
	key: 0,
	class: "mm-cms-site"
}, Zr = ["disabled"], Qr = ["value"], $r = {
	key: 1,
	role: "alert"
}, ei = {
	key: 2,
	role: "status"
}, ti = { key: 3 }, ni = ["disabled"], ri = /*#__PURE__*/ h(/* @__PURE__ */ T({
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
			"news/categories": Ee,
			"news/list": Ye,
			"academy/categories": rt,
			"academy/courses": Dt,
			"help/categories": Ht,
			"help/articles": ln,
			"feedback/list": yn,
			"announcement/categories": Dn,
			"announcement/list": Gn,
			"localization/translations": Yr
		}, r = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, i = j(!1), a = j(0), o = j([]), s = j(""), c = j(""), ee = j(t.runtime.mode === "white_label" && !r), te = j(!1), l = v(() => o.value.find((e) => e.site_id === s.value)), u = v(() => n[t.page]), d = v(() => t.runtime.hasPermission([
			"cms_news:add",
			"cms_academy:add",
			"cms_help:add",
			"cms_announcement:add"
		])), f = new AbortController(), ne = !0, re = !1;
		function ie(e) {
			re = !0;
			try {
				o.value = e.sites, s.value = e.site_id ?? "", i.value = !0;
			} finally {
				re = !1;
			}
		}
		let ae = U(t.runtime, ie);
		L(s, () => {
			!r || re || (ae.invalidate(), ae = U(t.runtime, ie, l.value?.space_id ?? null), a.value++);
		}, { flush: "sync" });
		function oe(e, n) {
			if (!ne || t.runtime.mode === "white_label" && l.value?.space_id !== n) throw Error("站点已切换，请重新操作");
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
				if (r) return ae.request;
				let e = l.value?.space_id;
				return {
					get: (n, r) => t.runtime.request.get(oe(n, e), r),
					post: (n, r) => t.runtime.request.post(oe(n, e), r)
				};
			}
		});
		async function p() {
			let e = await t.runtime.request.get({
				url: "/cms/sites",
				signal: f.signal
			});
			f.signal.aborted || (o.value = e.sites, o.value.some((e) => e.site_id === s.value) || (s.value = o.value[0]?.site_id ?? ""));
		}
		async function m() {
			if (!l.value || te.value) return;
			let e = a.value;
			te.value = !0;
			try {
				let n = await t.runtime.request.post({
					url: "/cms/initialize",
					params: { site_id: l.value.site_id }
				}, { isOpenRetry: !1 });
				if (!ne || r && e !== a.value) return;
				if (r) {
					if (!n.cms_context) throw Error("初始化接口未返回站点信息");
					ae.invalidate(), ae = U(t.runtime, ie, n.cms_context.space_id), ie(n.cms_context), a.value++;
				} else await p();
			} catch (e) {
				c.value = e instanceof Error ? e.message : "初始化失败";
			} finally {
				te.value = !1;
			}
		}
		return ue(async () => {
			if (t.runtime.mode === "white_label" && !r) try {
				await p();
			} catch {
				f.signal.aborted || (c.value = "加载站点失败，请刷新重试");
			} finally {
				ee.value = !1;
			}
		}), le(() => {
			ne = !1, ae.invalidate(), f.abort();
		}), (t, n) => (k(), x("section", { class: ce(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!N(r) || i.value) ? (k(), x("header", Xr, [S("label", null, [n[1] ||= C("内容站点 ", -1), z(S("select", {
			"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
			disabled: ee.value
		}, [(k(!0), x(_, null, fe(o.value, (e) => (k(), x("option", {
			key: e.site_id,
			value: e.site_id
		}, M(e.label), 9, Qr))), 128))], 8, Zr), [[F, s.value]])]), n[2] ||= S("span", null, "各站点内容独立管理", -1)])) : b("", !0), c.value ? (k(), x("p", $r, M(c.value), 1)) : ee.value ? (k(), x("p", ei, "正在加载站点…")) : e.runtime.mode === "white_label" && (!N(r) || i.value) && !l.value?.space_id ? (k(), x("div", ti, [S("p", null, M(l.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), l.value && d.value ? (k(), x("button", {
			key: 0,
			type: "button",
			disabled: te.value,
			onClick: m
		}, "初始化空内容空间", 8, ni)) : b("", !0)])) : (k(), y(pe(u.value), { key: `${e.page}:${e.identityKey}:${N(r) ? a.value : l.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-f447749a"]]);
//#endregion
//#region src/cms/permission-tree.ts
function ii(e, t, n = "", r = 0) {
	let i = e.children ?? [], a = e.type === "C" && !!(e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:")), o = t(e), s = n ? `${n} / ${o}` : o, c = a || e.type === "M" && r > 0 ? s : n;
	return [...!i.length || a ? [{
		id: e.id,
		name: a || e.type === "A" && e.perms?.startsWith("cms_") ? s : o
	}] : [], ...i.flatMap((e) => ii(e, t, c, r + 1))];
}
function ai(e, t) {
	let n = new Set(t.map(String)), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		let t = e.children ?? [], o = (!t.length || e.type === "C" && (e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:"))) && n.has(String(e.id));
		for (let e of t) a(e) && (o = !0);
		return o && !r.has(String(e.id)) && (r.add(String(e.id)), i.push(e.id)), !!o;
	}
	return e.forEach(a), i;
}
//#endregion
export { ri as MmCmsPage, f as MmMediaUpload, ii as cmsPermissionItems, ai as cmsPermissionSubmission, p as createMediaUploader };

//# sourceMappingURL=cms.js.map