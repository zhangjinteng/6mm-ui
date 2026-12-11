import { Ai as e, Di as t, Fi as n, Gi as r, I as i, Ki as a, Ln as o, Oi as s, R as c, Rn as l, Ur as ee, Yi as u, ai as te, ga as d, ki as ne, qi as re, qr as ie, ur as ae, xa as oe, y as f, ya as p } from "./src-BfbnXeGb.js";
import { a as m, i as h, n as g } from "./Loading-DsPriS-4.js";
import { Fragment as _, computed as v, createBlock as y, createCommentVNode as b, createElementBlock as x, createElementVNode as S, createTextVNode as C, createVNode as w, defineComponent as T, inject as E, mergeModels as D, mergeProps as O, nextTick as se, normalizeClass as ce, onBeforeUnmount as le, onMounted as ue, openBlock as k, provide as A, reactive as de, ref as j, renderList as fe, resolveDynamicComponent as pe, toDisplayString as M, unref as N, useModel as P, vModelRadio as F, vModelSelect as I, vModelText as me, vShow as L, watch as R, withCtx as z, withDirectives as B, withKeys as he, withModifiers as ge } from "vue";
//#region src/cms/runtime.ts
var V = Symbol("MmCms");
function H() {
	let e = E(V);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function _e(e) {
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
var ve = /* @__PURE__ */ T({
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
		return (t, r) => (k(), y(N(o), {
			label: "白标站点",
			error: e.error
		}, {
			default: z(() => [w(N(re), {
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
function ye(e, t) {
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
			onClick: n[0] ||= ge((e) => t.$emit("toggle"), ["stop"])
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
function be(e, t) {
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
	ue(() => {
		if (n || t) return ee();
	}), le(() => {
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
		return R(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), R([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), ee(), se(() => {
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
var xe = /* @__PURE__ */ T({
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
		return (e, t) => (k(), y(N(oe), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: z(() => [C(M(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function X() {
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
var Z = ["aria-checked", "disabled"], Se = /*#__PURE__*/ h(/* @__PURE__ */ T({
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
}), [["__scopeId", "data-v-8b527db1"]]), Ce = { class: "news-categories" }, we = ["aria-busy"], Te = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Q = { class: "taxonomy-editor__field" }, Ee = { class: "taxonomy-editor__row" }, $ = "分类", De = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { newsError: t, deleteNews: r, getNewsMetadata: i, getNewsList: a, getNewsDetail: s, saveNews: c } = X(), { hasPermission: ie } = H(), { formatDateTime: ae } = H(), f = (e) => ie([`cms_news_category:${e}`]), h = j(), _ = j(), T = be(i, (e) => {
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
		], { proTableBindings: se, rows: ce, reload: ue, currentPage: A } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await q(() => a("categories", {
					...o,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(s.total / n));
				return t > c && (A.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (pe.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		})), { visibleRows: fe, expanded: pe, groups: P, allExpanded: F, toggle: I, toggleAll: me } = J(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = de(L()), B = ye(i, (e) => {
			_.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: he, failure: V } = B, _e = j(!1), U = j(!1), W = j(!1), G = j(!1), Z = j(!1), De = j(""), Oe = j(!1), ke = j(""), Ae = j(!1), je = v(() => !f(R.id ? "edit" : "add")), Me = v(() => W.value || G.value), Ne = "", Pe;
		async function Fe(e) {
			B.reset(), Pe?.abort(), Pe = new AbortController();
			let n = Pe;
			Object.assign(R, L(), { id: e || "" }), ke.value = "", Z.value = !1, De.value = "", Oe.value = !1, _e.value = !0, U.value = !0, Ne = JSON.stringify(R);
			try {
				if (_.value = await i(n.signal, B.scope(!e)), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (_.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Object.assign(R, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				}), Ne = JSON.stringify(R);
			} catch (e) {
				n.signal.aborted || (Oe.value = !0, ke.value = t(e));
			} finally {
				n.signal.aborted || (U.value = !1);
			}
		}
		function Ie() {
			return Me.value ? !1 : !U.value && !Oe.value && JSON.stringify(R) !== Ne ? (Ae.value = !0, !1) : (Pe?.abort(), !0);
		}
		function Le() {
			Me.value || (Pe?.abort(), _e.value = !1);
		}
		function Re() {
			Ae.value = !1, _e.value = !1;
		}
		async function ze() {
			if (!(je.value || Me.value || U.value || Oe.value || he.value || V.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					ke.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, ke.value = "";
				try {
					await c("categories", {
						target_space_ids: !R.id && B.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), _e.value = !1, d.success("保存成功"), await Promise.all([ue(), Ue()]);
				} catch (e) {
					ke.value = t(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function Be() {
			!R.id || !f("delete") || Me.value || U.value || Oe.value || (De.value = "", Z.value = !0);
		}
		async function Ve() {
			if (!(!Z.value || !R.id || !f("delete") || Me.value || U.value || Oe.value)) {
				G.value = !0, De.value = "";
				try {
					await r("categories", R.id, R.row_version), Z.value = !1, _e.value = !1, d.success("分类已删除"), await Promise.all([ue(), Ue()]);
				} catch (e) {
					De.value = t(e);
				} finally {
					G.value = !1;
				}
			}
		}
		let He = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(_.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Ue = T.loadMetadata;
		return le(() => {
			Pe?.abort();
		}), (e, t) => (k(), x("div", Ce, [
			w(N(ee), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${$}管理`,
				data: N(fe)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [f("add") ? (k(), y(N(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Fe()
				}, {
					icon: z(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [C("新增" + M($))]),
					_: 1
				})) : b("", !0), w(N(p), {
					size: "sm",
					disabled: !N(P).children.size,
					onClick: N(me)
				}, {
					icon: z(() => [w(N(g), {
						name: N(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [C(" " + M(N(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(P).children.has(e.id),
					expanded: N(pe).has(e.id),
					onToggle: (t) => N(I)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [w(N(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${$}` : `${$}详情`,
					"aria-label": `编辑${$}`,
					onClick: (t) => Fe(e.id)
				}, {
					default: z(() => [w(N(g), {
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
			w(N(u), {
				modelValue: _e.value,
				"onUpdate:modelValue": t[6] ||= (e) => _e.value = e,
				title: `${R.id ? "编辑" : "新增"}新闻${$}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ie
			}, {
				footer: z(() => [
					R.id && f("delete") ? (k(), y(N(p), {
						key: 0,
						variant: "danger",
						disabled: U.value || Oe.value || Me.value,
						onClick: Be
					}, {
						icon: z(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[12] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						disabled: Me.value,
						onClick: Le
					}, {
						default: z(() => [...t[13] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					je.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || Oe.value || G.value || N(he) || !!N(V),
						onClick: ze
					}, {
						default: z(() => [C("保存" + M($))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (k(), x("div", Te, [w(N(g), {
						name: "loader-circle",
						class: "news-spin",
						size: 24
					}), S("span", null, "正在读取" + M($) + "...")])) : b("", !0),
					ke.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: ke.value
					}, null, 8, ["description"])) : b("", !0),
					!U.value && !Oe.value ? (k(), y(N(l), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: ge(ze, ["prevent"])
					}, {
						default: z(() => [
							!R.id && N(B).enabled ? (k(), y(ve, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => R.target_space_ids = e, N(B).update],
								options: _.value?.cms_create_targets,
								disabled: Me.value || je.value,
								error: N(V)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							R.id ? (k(), y(N(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [w(N(m), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(o), {
								label: `${$}名称`,
								required: ""
							}, {
								default: z(() => [w(N(m), {
									modelValue: R.name,
									"onUpdate:modelValue": t[2] ||= (e) => R.name = e,
									maxlength: 120,
									disabled: je.value || Me.value,
									"aria-label": `${$}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							w(N(o), { label: "父分类" }, {
								default: z(() => [S("div", Q, [w(N(re), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => R.parent_id = e,
									options: He.value,
									disabled: je.value || Me.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[11] ||= S("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							S("div", Ee, [w(N(o), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [w(N(ne), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: je.value || Me.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(o), { label: "启用状态" }, {
								default: z(() => [w(Se, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => R.is_enabled = e,
									disabled: je.value || Me.value,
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
			w(N(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": t[8] ||= (e) => Z.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !G.value
			}, {
				footer: z(() => [w(N(p), {
					disabled: G.value,
					onClick: t[7] ||= (e) => Z.value = !1
				}, {
					default: z(() => [...t[14] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "danger",
					loading: G.value,
					onClick: Ve
				}, {
					default: z(() => [...t[15] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [S("p", null, "确认删除分类“" + M(R.name) + "”？有关联新闻或子分类的分类无法删除。", 1), De.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: De.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(u), {
				modelValue: Ae.value,
				"onUpdate:modelValue": t[10] ||= (e) => Ae.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: t[9] ||= (e) => Ae.value = !1 }, {
					default: z(() => [...t[16] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Re
				}, {
					default: z(() => [...t[17] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-844592ae"]]), Oe = {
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
	let i = j(), a = j(), o = j(null), s = j(Date.now()), c = de({}), l = j(""), ee = Object.fromEntries(ke.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), u = v(() => o.value ? Ae(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), te = v(() => ({
		...c,
		...u.value
	})), d = v(() => Object.keys(te.value).length);
	for (let t of ke) R(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function ne() {
		te.value.seo_description && a.value?.focus();
	}
	async function re() {
		await se();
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
		let { newsError: a, newsCategoryLabel: s, deleteNews: c, getNewsDetail: ee, getNewsMetadata: te, saveNews: ie, uploadNewsCover: ae } = X(), { hasPermission: oe } = H(), f = t, h = r, T = j(!0), E = j(!1), D = j(!1), O = j(""), se = j(!1), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = j(!1), L = v(() => oe(["cms_news:publish"])), R = v(() => !oe([`cms_news:${f.articleId ? "edit" : "add"}`]) || !L.value && F.value !== "draft"), he = v(() => oe(["cms_news:delete"]) && (L.value || F.value === "draft"));
		async function V() {
			if (!(!he.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await c("articles", q.id, q.row_version), ke = JSON.stringify(q), d.success("新闻已删除"), h("saved");
				} catch (e) {
					O.value = a(e), fe.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let U = v(() => R.value || E.value), W = ye(te, (e) => {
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
			scheduled_local: ""
		}), { editorRoot: J, seoInput: Y, fieldRules: be, fieldErrors: xe, pendingCount: Z, saveError: Ce, validateSave: we, setSaveFailure: Te, focusFirstError: Q, focusSeoError: Ee } = Me(q, () => P.value?.categories || [], "news", se), $ = v(() => (P.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(P.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), De = v(() => P.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), Oe = v({
			get: () => De.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), ke = "", Ae;
		function je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Je() {
			W.reset(), Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (P.value = await te(e.signal, W.scope(!f.articleId)), f.articleId) {
					let t = await ee("articles", f.articleId, e.signal);
					if (P.value = await te(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					q.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", F.value = t.publish_status;
				}
				ke = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (O.value = a(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ye = () => !T.value && !D.value && ke !== JSON.stringify(q);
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
			if (U.value || T.value || D.value || I.value || G.value || K.value || (O.value = "", !await we(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ie("articles", {
					...q,
					target_space_ids: !q.id && W.enabled ? q.target_space_ids : void 0,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ke = JSON.stringify(q), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), h("saved");
			} catch (e) {
				Te(e);
			} finally {
				E.value = !1;
			}
			Z.value && await Q();
		}
		function et(e) {
			O.value = a(e);
		}
		let tt = (e) => {
			Ye() && (e.preventDefault(), e.returnValue = "");
		};
		return _e(() => !E.value && !I.value && (!Ye() || window.confirm("新闻有未保存的修改，确定离开？"))), ue(() => {
			Je(), window.addEventListener("beforeunload", tt);
		}), le(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", tt);
		}), (r, a) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", Pe, [
				w(N(p), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: E.value || I.value,
					onClick: Xe
				}, {
					default: z(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Fe, [S("h2", null, M(t.articleId ? "编辑新闻" : "新增新闻"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", Ie, [
					t.articleId && he.value ? (k(), y(N(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value,
						onClick: a[0] ||= (e) => fe.value = !0
					}, {
						default: z(() => [...a[29] ||= [C("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => se.value = !0
					}, {
						icon: z(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: z(() => [a[30] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					R.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value || N(G) || !!N(K),
						onClick: Ze
					}, {
						icon: z(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: z(() => [a[31] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(Ce) ? (k(), x("span", Le, M(N(Ce)), 1)) : b("", !0),
					!R.value && N(Z) ? (k(), x("span", Re, "还有 " + M(N(Z)) + " 项待完善", 1)) : b("", !0),
					!R.value && L.value ? (k(), y(N(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || I.value || N(G) || !!N(K),
						loading: E.value,
						onClick: a[2] ||= (e) => $e(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [C(M(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (k(), x("div", ze, [w(N(g), {
				name: "loader-circle",
				class: "news-spin",
				size: 28
			}), a[32] ||= S("span", null, "正在读取新闻资料...", -1)])) : D.value ? (k(), x("div", Be, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(p), { onClick: Je }, {
				default: z(() => [...a[33] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [O.value ? (k(), x("div", Ve, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", He, [S("aside", Ue, [w(N(l), {
				model: q,
				rules: N(be),
				"label-position": "top",
				onSubmit: a[13] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!f.articleId && N(W).enabled ? (k(), y(ve, {
						key: 0,
						modelValue: q.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => q.target_space_ids = e, N(W).update],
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
					w(N(o), {
						label: "新闻分类",
						prop: "category_id",
						error: N(xe).category_id,
						required: ""
					}, {
						default: z(() => [w(N(re), {
							modelValue: Oe.value,
							"onUpdate:modelValue": a[4] ||= (e) => Oe.value = e,
							options: $.value,
							placeholder: De.value ? "原分类：" + De.value.name + "（请选择二级分类）" : "请选择二级分类",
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
					a[34] ||= S("h3", null, "新闻设置", -1),
					w(N(o), {
						label: "新闻封面",
						prop: "cover_url",
						error: N(xe).cover_url
					}, {
						default: z(() => [w(e, {
							modelValue: q.cover_url,
							"onUpdate:modelValue": a[5] ||= (e) => q.cover_url = e,
							label: "新闻封面",
							disabled: U.value,
							upload: N(ae),
							onBusyChange: a[6] ||= (e) => I.value = e,
							onStart: a[7] ||= (e) => O.value = "",
							onError: et
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "内容来源",
						prop: "content_source",
						error: N(xe).content_source
					}, {
						default: z(() => [w(N(m), {
							modelValue: q.content_source,
							"onUpdate:modelValue": a[8] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: U.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "作者署名",
						prop: "author_name",
						error: N(xe).author_name
					}, {
						default: z(() => [w(N(m), {
							modelValue: q.author_name,
							"onUpdate:modelValue": a[9] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: U.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "前端排序",
						prop: "sort_order",
						error: N(xe).sort_order
					}, {
						default: z(() => [w(N(ne), {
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
					a[35] ||= S("h3", null, "发布设置", -1),
					w(N(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(xe).is_enabled
					}, {
						default: z(() => [w(Se, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": a[11] ||= (e) => q.is_enabled = e,
							disabled: U.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(xe).scheduled_local
					}, {
						default: z(() => [w(N(m), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": a[12] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: U.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[36] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", We, [w(N(l), {
				model: q,
				rules: N(be),
				"label-position": "top",
				onSubmit: a[17] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					w(N(o), {
						label: "标题",
						prop: "title",
						error: N(xe).title,
						required: ""
					}, {
						default: z(() => [w(N(m), {
							modelValue: q.title,
							"onUpdate:modelValue": a[14] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: U.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "摘要",
						prop: "summary",
						error: N(xe).summary
					}, {
						default: z(() => [B(S("textarea", {
							"onUpdate:modelValue": a[15] ||= (e) => q.summary = e,
							"aria-invalid": !!N(xe).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: U.value,
							"aria-label": "新闻摘要"
						}, null, 8, Ge), [[me, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "正文",
						prop: "body_html",
						error: N(xe).body_html
					}, {
						default: z(() => [w(N(i), {
							modelValue: q.body_html,
							"onUpdate:modelValue": a[16] ||= (e) => q.body_html = e,
							readonly: R.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": z(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: N(ae),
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
			w(N(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[21] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [w(N(p), {
					variant: "primary",
					onClick: a[20] ||= (e) => se.value = !1
				}, {
					default: z(() => [...a[37] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [w(N(l), {
					model: q,
					rules: N(be),
					"label-position": "top",
					onSubmit: a[19] ||= ge(() => {}, ["prevent"])
				}, {
					default: z(() => [w(N(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(xe).seo_description
					}, {
						default: z(() => [B(S("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": a[18] ||= (e) => q.seo_description = e,
							"aria-invalid": !!N(xe).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: U.value,
							"aria-label": "SEO 描述"
						}, null, 8, Ke), [[me, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[23] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": z(() => [S("span", qe, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: z(() => [w(N(p), {
					disabled: E.value,
					onClick: a[22] ||= (e) => fe.value = !1
				}, {
					default: z(() => [...a[38] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "warning",
					loading: E.value,
					onClick: V
				}, {
					default: z(() => [...a[39] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [w(N(n), {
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
			w(N(u), {
				modelValue: ce.value,
				"onUpdate:modelValue": a[26] ||= (e) => ce.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[24] ||= (e) => ce.value = !1 }, {
					default: z(() => [...a[40] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: a[25] ||= (e) => h("close")
				}, {
					default: z(() => [...a[41] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[28] ||= (e) => A.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[27] ||= (e) => A.value = !1 }, {
					default: z(() => [...a[42] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Qe
				}, {
					default: z(() => [...a[43] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Ne));
	}
}), [["__scopeId", "data-v-7c99dfcc"]]), Ye = { class: "news-articles" }, Xe = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: n, getNewsList: r, getNewsMetadata: i } = X(), { hasPermission: a } = H(), { formatDateTime: o } = H(), s = j(!1), c = j(), l = (e) => a([`cms_news:${e}`]), u = j(), d = be(i, (e) => {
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
		return (e, n) => (k(), x("div", Ye, [s.value ? (k(), y(Je, {
			key: 0,
			"article-id": c.value,
			onClose: n[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), B(w(N(ee), O(N(ie), {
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
			"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [l("add") ? (k(), y(N(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: z(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [n[2] ||= C("新增新闻", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [C(M(N(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [C(M(N(o)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [w(N(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": l("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => m(e.id)
			}, {
				default: z(() => [w(N(g), {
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
		}, 16), [[L, !s.value]])]));
	}
}), [["__scopeId", "data-v-8976149c"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function Ze() {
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
var Qe = ["aria-busy"], $e = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, et = { class: "taxonomy-editor__row" }, tt = "分类", nt = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "CategoryTable",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: r } = H(), { academyDifficulties: i, academyError: a, getAcademyList: s, getAcademyMetadata: c, getAcademyDetail: re, saveAcademy: ie, deleteAcademyCategory: f } = Ze(), h = (e) => t([`cms_academy_category:${e}`]), T = be(c), E = [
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
		], { proTableBindings: se, reload: ce, currentPage: ue, pageSize: A, total: fe } = T.bindTable(te({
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
		}), P = de(pe()), F = j(), I = ye(c, (e) => {
			F.value = e;
		}), me = j(!1), L = j(!1), R = j(!1), B = j(!1), he = j(!1), V = j(""), _e = j(!1), U = j(""), W = j(!1), G = v(() => !h(P.id ? "edit" : "add")), K = v(() => R.value || B.value), q = "", J;
		async function X(e) {
			J?.abort(), J = new AbortController();
			let t = J;
			Object.assign(P, pe(), { id: e || "" }), U.value = "", he.value = !1, V.value = "", _e.value = !1, me.value = !0, L.value = !!e || I.enabled, q = JSON.stringify(P);
			try {
				if (!e) {
					I.enabled && (F.value = await c(t.signal, I.scope(!0)));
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
				}), q = JSON.stringify(P);
			} catch (e) {
				t.signal.aborted || (_e.value = !0, U.value = a(e));
			} finally {
				t.signal.aborted || (L.value = !1);
			}
		}
		function Z() {
			return K.value ? !1 : !L.value && !_e.value && JSON.stringify(P) !== q ? (W.value = !0, !1) : (J?.abort(), !0);
		}
		function Se() {
			K.value || (J?.abort(), me.value = !1);
		}
		function Ce() {
			W.value = !1, me.value = !1;
		}
		async function we() {
			if (!(G.value || K.value || L.value || _e.value)) {
				if (!P.name.trim() || P.sort_order === null) {
					U.value = "请填写名称和排序";
					return;
				}
				R.value = !0, U.value = "";
				try {
					await ie("categories", {
						...P,
						target_space_ids: !P.id && I.enabled ? P.target_space_ids : void 0,
						id: P.id || void 0,
						row_version: P.id ? P.row_version : void 0
					}), me.value = !1, d.success("保存成功"), await ce();
				} catch (e) {
					U.value = a(e);
				} finally {
					R.value = !1;
				}
			}
		}
		function Te() {
			!P.id || !h("delete") || K.value || L.value || _e.value || (V.value = "", he.value = !0);
		}
		async function Q() {
			if (!(!he.value || !P.id || !h("delete") || K.value || L.value || _e.value)) {
				B.value = !0, V.value = "";
				try {
					await f({
						id: P.id,
						row_version: P.row_version
					}), he.value = !1, me.value = !1, d.success("分类已删除"), await ce(), ue.value = Math.min(ue.value, Math.max(1, Math.ceil(fe.value / A.value)));
				} catch (e) {
					V.value = a(e);
				} finally {
					B.value = !1;
				}
			}
		}
		return le(() => J?.abort()), (e, t) => (k(), x(_, null, [
			w(N(ee), O(N(se), {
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
				"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [h("add") ? (k(), y(N(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => X()
				}, {
					icon: z(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [C("新增" + M(tt))]),
					_: 1
				})) : b("", !0)]),
				"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [w(N(p), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${tt}` : `${tt}详情`,
					"aria-label": `编辑${tt}`,
					onClick: (t) => X(e.id)
				}, {
					default: z(() => [w(N(g), {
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
			w(N(u), {
				modelValue: me.value,
				"onUpdate:modelValue": t[5] ||= (e) => me.value = e,
				title: `${P.id ? "编辑" : "新增"}课程${tt}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": Z
			}, {
				footer: z(() => [
					P.id && h("delete") ? (k(), y(N(p), {
						key: 0,
						variant: "danger",
						disabled: L.value || _e.value || K.value,
						onClick: Te
					}, {
						icon: z(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[10] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						disabled: K.value,
						onClick: Se
					}, {
						default: z(() => [...t[11] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					G.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						variant: "primary",
						loading: R.value,
						disabled: L.value || _e.value || B.value,
						onClick: we
					}, {
						default: z(() => [C("保存" + M(tt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": L.value
				}, [
					L.value ? (k(), x("div", $e, [w(N(g), {
						name: "loader-circle",
						class: "academy-spin",
						size: 24
					}), S("span", null, "正在读取" + M(tt) + "...")])) : b("", !0),
					U.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: U.value
					}, null, 8, ["description"])) : b("", !0),
					!L.value && !_e.value ? (k(), y(N(l), {
						key: 2,
						model: P,
						"label-position": "top",
						onSubmit: ge(we, ["prevent"])
					}, {
						default: z(() => [
							!P.id && N(I).enabled ? (k(), y(ve, {
								key: 0,
								modelValue: P.target_space_ids,
								"onUpdate:modelValue": t[1] ||= (e) => P.target_space_ids = e,
								options: F.value?.cms_create_targets,
								disabled: K.value || G.value
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : b("", !0),
							w(N(o), {
								label: `${tt}名称`,
								required: ""
							}, {
								default: z(() => [w(N(m), {
									modelValue: P.name,
									"onUpdate:modelValue": t[2] ||= (e) => P.name = e,
									maxlength: 120,
									disabled: G.value || K.value,
									"aria-label": `${tt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							S("div", et, [w(N(o), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [w(N(ne), {
									modelValue: P.sort_order,
									"onUpdate:modelValue": t[3] ||= (e) => P.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: G.value || K.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(o), { label: "启用状态" }, {
								default: z(() => [w(N(ae), {
									modelValue: P.is_enabled,
									"onUpdate:modelValue": t[4] ||= (e) => P.is_enabled = e,
									disabled: G.value || K.value,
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
			w(N(u), {
				modelValue: he.value,
				"onUpdate:modelValue": t[7] ||= (e) => he.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !B.value
			}, {
				footer: z(() => [w(N(p), {
					disabled: B.value,
					onClick: t[6] ||= (e) => he.value = !1
				}, {
					default: z(() => [...t[12] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "danger",
					loading: B.value,
					onClick: Q
				}, {
					default: z(() => [...t[13] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [S("p", null, "确认删除分类“" + M(P.name) + "”？有关联课程的分类无法删除。", 1), V.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: V.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(u), {
				modelValue: W.value,
				"onUpdate:modelValue": t[9] ||= (e) => W.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: t[8] ||= (e) => W.value = !1 }, {
					default: z(() => [...t[14] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Ce
				}, {
					default: z(() => [...t[15] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-264baa58"]]), rt = { class: "academy-categories" }, it = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		return (e, t) => (k(), x("div", rt, [w(nt)]));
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
		let { hasPermission: a } = H(), { academyDifficulties: s, academyError: c, deleteAcademyCourse: ee, getAcademyDetail: te, getAcademyMetadata: ie, saveAcademy: oe, uploadAcademyCover: f } = Ze(), h = t, _ = r, T = j(!0), E = j(!1), D = j(!1), O = j(""), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = j(!1), L = j(!1), he = j(""), V = v(() => a(["cms_academy:publish"])), U = v(() => !!h.courseId && a(["cms_academy:delete"]) && (V.value || F.value === "draft")), W = v(() => !a([`cms_academy:${h.courseId ? "edit" : "add"}`]) || !V.value && F.value !== "draft"), G = v(() => W.value || E.value), K = ye(ie, (e) => {
			P.value = e, Y.category_ids = Y.category_ids.filter((t) => e.categories.some((e) => e.id === t && e.is_enabled));
		}), { pending: q, failure: J } = K, Y = de({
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
		}), be = j(), xe = j(), X = j(null), Z = j(Date.now()), Se = de({}), Ce = j(""), we = Object.fromEntries(at.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), Te = v(() => X.value ? ct(Y, P.value?.categories || [], X.value === "draft" ? "draft" : Y.scheduled_local ? "scheduled" : "published", Z.value) : {}), Q = v(() => ({
			...Se,
			...Te.value
		})), Ee = v(() => Object.keys(Q.value).length);
		for (let e of at) R(() => Y[e], () => {
			delete Se[e], Ce.value = "", Z.value = Date.now();
		}, { deep: !0 });
		function $() {
			Q.value.seo_description && xe.value?.focus();
		}
		async function De() {
			await se();
			let e = [...be.value?.querySelectorAll("[data-prop]") || []].find((e) => Q.value[e.dataset.prop]);
			if (!e && Q.value.seo_description) {
				ce.value ? $() : ce.value = !0;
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
			K.reset(), Ae?.abort(), Ae = new AbortController();
			let e = Ae;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (P.value = await ie(e.signal, K.scope(!h.courseId)), h.courseId) {
					let t = await te("courses", h.courseId, e.signal);
					if (P.value = await ie(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					Y.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", F.value = t.publish_status;
				}
				ke = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (O.value = c(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ne = () => !T.value && !D.value && ke !== JSON.stringify(Y);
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
			if (G.value || T.value || D.value || I.value || q.value || J.value) return;
			X.value = e === "draft" ? "draft" : "publish", Z.value = Date.now(), Ce.value = "";
			for (let e of at) delete Se[e];
			if (Ee.value) {
				await De();
				return;
			}
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await oe("courses", {
					...Y,
					target_space_ids: !Y.id && K.enabled ? Y.target_space_ids : void 0,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					difficulty_level: Y.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), ke = JSON.stringify(Y), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), _("saved");
			} catch (e) {
				let t = ut(e);
				Object.assign(Se, t.fields), Ce.value = t.general;
			} finally {
				E.value = !1;
			}
			Ee.value && await De();
		}
		function Re() {
			he.value = "", L.value = !0;
		}
		async function ze() {
			if (!(!U.value || T.value || D.value || E.value || I.value)) {
				E.value = !0, he.value = "";
				try {
					await ee({
						id: Y.id,
						row_version: Y.row_version
					}), ke = JSON.stringify(Y), L.value = !1, d.success("课程已删除"), _("saved");
				} catch (e) {
					he.value = c(e);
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
		return _e(() => !E.value && !I.value && (!Ne() || window.confirm("课程有未保存的修改，确定离开？"))), ue(() => {
			Me(), window.addEventListener("beforeunload", He);
		}), le(() => {
			Ae?.abort(), window.removeEventListener("beforeunload", He);
		}), (r, a) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: be,
			class: "course-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", ft, [
				w(N(p), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: E.value || I.value,
					onClick: Pe
				}, {
					default: z(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", pt, [S("h2", null, M(t.courseId ? "编辑课程" : "新增课程"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", mt, [
					U.value ? (k(), y(N(p), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: T.value || D.value || E.value || I.value,
						onClick: Re
					}, {
						default: z(() => [...a[27] ||= [C("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[0] ||= (e) => ce.value = !0
					}, {
						icon: z(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: z(() => [a[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					W.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || I.value || N(q) || !!N(J),
						onClick: Fe
					}, {
						icon: z(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: z(() => [a[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					Ce.value ? (k(), x("span", ht, M(Ce.value), 1)) : b("", !0),
					W.value ? b("", !0) : (k(), x("div", gt, [Ee.value ? (k(), x("span", _t, "还有 " + M(Ee.value) + " 项待完善", 1)) : b("", !0), V.value ? (k(), y(N(p), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || I.value || N(q) || !!N(J),
						loading: E.value,
						onClick: a[1] ||= (e) => Le(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [C(M(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)]))
				])
			]),
			T.value ? (k(), x("div", vt, [w(N(g), {
				name: "loader-circle",
				class: "academy-spin",
				size: 28
			}), a[30] ||= S("span", null, "正在读取课程资料...", -1)])) : D.value ? (k(), x("div", yt, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(p), { onClick: Me }, {
				default: z(() => [...a[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x("div", bt, [S("aside", xt, [w(N(l), {
				model: Y,
				rules: N(we),
				"label-position": "top",
				onSubmit: a[11] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!h.courseId && N(K).enabled ? (k(), y(ve, {
						key: 0,
						modelValue: Y.target_space_ids,
						"onUpdate:modelValue": [a[2] ||= (e) => Y.target_space_ids = e, N(K).update],
						options: P.value?.cms_create_targets,
						disabled: G.value,
						error: N(J)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(o), {
						label: "课程分类",
						prop: "category_ids",
						error: Q.value.category_ids,
						required: ""
					}, {
						default: z(() => [w(N(re), {
							modelValue: Y.category_ids,
							"onUpdate:modelValue": a[3] ||= (e) => Y.category_ids = e,
							options: Oe.value,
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
					a[33] ||= S("h3", null, "课程设置", -1),
					w(N(o), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: Q.value.cover_url
					}, {
						default: z(() => [w(e, {
							modelValue: Y.cover_url,
							"onUpdate:modelValue": a[4] ||= (e) => Y.cover_url = e,
							label: "课程封面",
							disabled: G.value,
							upload: N(f),
							onBusyChange: a[5] ||= (e) => I.value = e,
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
					w(N(o), {
						label: "课程难度",
						prop: "difficulty_level",
						error: Q.value.difficulty_level
					}, {
						default: z(() => [w(N(re), {
							modelValue: Y.difficulty_level,
							"onUpdate:modelValue": a[7] ||= (e) => Y.difficulty_level = e,
							options: N(s),
							disabled: G.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "前端排序",
						prop: "sort_order",
						error: Q.value.sort_order
					}, {
						default: z(() => [w(N(ne), {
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
					a[34] ||= S("h3", null, "发布设置", -1),
					w(N(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: Q.value.is_enabled
					}, {
						default: z(() => [w(N(ae), {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => Y.is_enabled = e,
							disabled: G.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: Q.value.scheduled_local
					}, {
						default: z(() => [w(N(m), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: G.value || !V.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", St, [w(N(l), {
				model: Y,
				rules: N(we),
				"label-position": "top",
				onSubmit: a[15] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					w(N(o), {
						label: "标题",
						prop: "title",
						error: Q.value.title,
						required: ""
					}, {
						default: z(() => [w(N(m), {
							modelValue: Y.title,
							"onUpdate:modelValue": a[12] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: G.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "摘要",
						prop: "summary",
						error: Q.value.summary
					}, {
						default: z(() => [B(S("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => Y.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: G.value,
							"aria-invalid": !!Q.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, Ct), [[me, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "正文",
						prop: "body_html",
						error: Q.value.body_html
					}, {
						default: z(() => [w(N(i), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => Y.body_html = e,
							readonly: W.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": z(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: N(f),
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
			w(N(u), {
				modelValue: ce.value,
				"onUpdate:modelValue": a[19] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: $
			}, {
				footer: z(() => [w(N(p), {
					variant: "primary",
					onClick: a[18] ||= (e) => ce.value = !1
				}, {
					default: z(() => [...a[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [w(N(l), {
					model: Y,
					rules: N(we),
					"label-position": "top",
					onSubmit: a[17] ||= ge(() => {}, ["prevent"])
				}, {
					default: z(() => [w(N(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: Q.value.seo_description
					}, {
						default: z(() => [B(S("textarea", {
							ref_key: "seoInput",
							ref: xe,
							"onUpdate:modelValue": a[16] ||= (e) => Y.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: G.value,
							"aria-invalid": !!Q.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, wt), [[me, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: L.value,
				"onUpdate:modelValue": a[21] ||= (e) => L.value = e,
				title: "确认删除",
				subtitle: `操作对象：${Y.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": z(() => [S("span", Tt, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: z(() => [w(N(p), {
					disabled: E.value,
					onClick: a[20] ||= (e) => L.value = !1
				}, {
					default: z(() => [...a[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "warning",
					loading: E.value,
					onClick: ze
				}, {
					default: z(() => [...a[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [w(N(n), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), he.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: he.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, [
				"modelValue",
				"subtitle",
				"before-close"
			]),
			w(N(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[24] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[22] ||= (e) => A.value = !1 }, {
					default: z(() => [...a[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: a[23] ||= (e) => _("close")
				}, {
					default: z(() => [...a[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[26] ||= (e) => fe.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[25] ||= (e) => fe.value = !1 }, {
					default: z(() => [...a[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Ie
				}, {
					default: z(() => [...a[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, dt));
	}
}), [["__scopeId", "data-v-dc249d8c"]]), Dt = { class: "academy-courses" }, Ot = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { academyDifficulties: r, academyPublishStates: i, getAcademyList: a, getAcademyMetadata: o } = Ze(), s = j(!1), c = j(), l = (e) => t([`cms_academy:${e}`]), u = j(), d = be(o, (e) => {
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
		return (e, t) => (k(), x("div", Dt, [s.value ? (k(), y(Et, {
			key: 0,
			"course-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["course-id"])) : b("", !0), B(w(N(ee), O(N(ie), {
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
			"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [l("add") ? (k(), y(N(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: z(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [t[2] ||= C("新增课程", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [C(M(N(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [C(M(N(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [w(N(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑课程" : "课程详情",
				"aria-label": l("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => m(e.id)
			}, {
				default: z(() => [w(N(g), {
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
		}, 16), [[L, !s.value]])]));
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
		let t = P(e, "modelValue");
		return (n, r) => (k(), x("div", kt, [(k(!0), x(_, null, fe(e.options, (n) => (k(), x("label", { key: n.media_id }, [
			B(S("input", {
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
				type: "radio",
				name: e.groupName,
				value: n.media_id,
				disabled: e.disabled
			}, null, 8, At), [[F, t.value]]),
			S("img", {
				src: n.url,
				alt: ""
			}, null, 8, jt),
			S("span", null, M(n.name), 1)
		]))), 128)), e.options.length ? b("", !0) : (k(), x("span", Mt, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-df4d9618"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Pt() {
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
var Ft = ["aria-checked", "disabled"], It = /*#__PURE__*/ h(/* @__PURE__ */ T({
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
		}, [S("span")], -1), S("span", null, M(e.modelValue ? "已启用" : "已停用"), 1)], 10, Ft));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Lt = { class: "help-categories" }, Rt = ["aria-busy"], zt = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Bt = { class: "taxonomy-editor__field" }, Vt = { class: "taxonomy-editor__row" }, Ht = "分类", Ut = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { helpError: t, deleteHelp: r, getHelpMetadata: i, getHelpList: a, getHelpDetail: s, saveHelp: c } = Pt(), { hasPermission: ie } = H(), { formatDateTime: ae } = H(), f = (e) => ie([`cms_help_category:${e}`]), h = j(), _ = j(), T = be(i, (e) => {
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
		]), { proTableBindings: se, rows: ce, reload: ue, currentPage: A } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await q(() => a("categories", {
					...o,
					category_paging: "roots",
					page_no: t,
					page_size: n
				}, r), r), c = Math.max(1, Math.ceil(s.total / n));
				return t > c && (A.value = c), !r.aborted && [
					"initial",
					"query",
					"reset",
					"state-change"
				].includes(i) && (pe.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		})), { visibleRows: fe, expanded: pe, groups: P, allExpanded: F, toggle: I, toggleAll: me } = J(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = de(L()), B = ye(i, (e) => {
			_.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: he, failure: V } = B, _e = j(!1), U = j(!1), W = j(!1), G = j(!1), X = j(!1), Z = j(""), Se = j(!1), Ce = j(""), we = v(() => !f(R.id ? "edit" : "add")), Te = v(() => W.value || G.value), Q = "", Ee;
		async function $(e) {
			B.reset(), Ee?.abort(), Ee = new AbortController();
			let n = Ee;
			Q = "", Object.assign(R, L(), { id: e || "" }), Ce.value = "", X.value = !1, Z.value = "", Se.value = !1, _e.value = !0, U.value = !0;
			try {
				if (_.value = await i(n.signal, B.scope(!e)), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (_.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Q = t.image_media_id || "", Object.assign(R, {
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
				n.signal.aborted || (U.value = !1);
			}
		}
		function De() {
			return Te.value ? !1 : (Ee?.abort(), !0);
		}
		function Oe() {
			De() && (_e.value = !1);
		}
		async function ke() {
			if (!(we.value || Te.value || U.value || Se.value || he.value || V.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					Ce.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, Ce.value = "";
				try {
					await c("categories", {
						target_space_ids: !R.id && B.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id && R.image_media_id !== Q ? { image_media_id: R.image_media_id } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), _e.value = !1, d.success("保存成功"), await Promise.all([ue(), Ne()]);
				} catch (e) {
					Ce.value = t(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function Ae() {
			!R.id || !f("delete") || Te.value || U.value || Se.value || (Z.value = "", X.value = !0);
		}
		async function je() {
			if (!(!X.value || !R.id || !f("delete") || Te.value || U.value || Se.value)) {
				G.value = !0, Z.value = "";
				try {
					await r("categories", R.id, R.row_version), X.value = !1, _e.value = !1, d.success("分类已删除"), await Promise.all([ue(), Ne()]);
				} catch (e) {
					Z.value = t(e);
				} finally {
					G.value = !1;
				}
			}
		}
		let Me = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(_.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Ne = T.loadMetadata;
		return le(() => {
			Ee?.abort();
		}), (e, t) => (k(), x("div", Lt, [
			w(N(ee), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Ht}管理`,
				data: N(fe)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [f("add") ? (k(), y(N(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => $()
				}, {
					icon: z(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [C("新增" + M(Ht))]),
					_: 1
				})) : b("", !0), w(N(p), {
					size: "sm",
					disabled: !N(P).children.size,
					onClick: N(me)
				}, {
					icon: z(() => [w(N(g), {
						name: N(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [C(" " + M(N(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(P).children.has(e.id),
					expanded: N(pe).has(e.id),
					onToggle: (t) => N(I)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [w(N(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Ht}` : `${Ht}详情`,
					"aria-label": `编辑${Ht}`,
					onClick: (t) => $(e.id)
				}, {
					default: z(() => [w(N(g), {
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
			w(N(u), {
				modelValue: _e.value,
				"onUpdate:modelValue": t[7] ||= (e) => _e.value = e,
				title: `${R.id ? "编辑" : "新增"}帮助${Ht}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": De
			}, {
				footer: z(() => [
					R.id && f("delete") ? (k(), y(N(p), {
						key: 0,
						variant: "danger",
						disabled: U.value || Se.value || Te.value,
						onClick: Ae
					}, {
						icon: z(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[11] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						disabled: Te.value,
						onClick: Oe
					}, {
						default: z(() => [...t[12] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					we.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || Se.value || G.value || N(he) || !!N(V),
						onClick: ke
					}, {
						default: z(() => [C("保存" + M(Ht))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (k(), x("div", zt, [w(N(g), {
						name: "loader-circle",
						class: "help-spin",
						size: 24
					}), S("span", null, "正在读取" + M(Ht) + "...")])) : b("", !0),
					Ce.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Ce.value
					}, null, 8, ["description"])) : b("", !0),
					!U.value && !Se.value ? (k(), y(N(l), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: ge(ke, ["prevent"])
					}, {
						default: z(() => [
							!R.id && N(B).enabled ? (k(), y(ve, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => R.target_space_ids = e, N(B).update],
								options: _.value?.cms_create_targets,
								disabled: Te.value || we.value,
								error: N(V)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							R.id ? (k(), y(N(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [w(N(m), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(o), {
								label: `${Ht}名称`,
								required: ""
							}, {
								default: z(() => [w(N(m), {
									modelValue: R.name,
									"onUpdate:modelValue": t[2] ||= (e) => R.name = e,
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
							w(N(o), { label: "父分类" }, {
								default: z(() => [S("div", Bt, [w(N(re), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => R.parent_id = e,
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
							R.parent_id ? b("", !0) : (k(), y(N(o), {
								key: 2,
								label: "分类图片"
							}, {
								default: z(() => [w(Nt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => R.image_media_id = e,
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
							S("div", Vt, [w(N(o), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [w(N(ne), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: we.value || Te.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(o), { label: "启用状态" }, {
								default: z(() => [w(It, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => R.is_enabled = e,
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
			w(N(u), {
				modelValue: X.value,
				"onUpdate:modelValue": t[9] ||= (e) => X.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !G.value
			}, {
				footer: z(() => [w(N(p), {
					disabled: G.value,
					onClick: t[8] ||= (e) => X.value = !1
				}, {
					default: z(() => [...t[13] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "danger",
					loading: G.value,
					onClick: je
				}, {
					default: z(() => [...t[14] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [S("p", null, "确认删除分类“" + M(R.name) + "”？有关联文章或子分类的分类无法删除。", 1), Z.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Z.value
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
		let { helpError: a, helpCategoryLabel: s, deleteHelp: c, getHelpDetail: ee, getHelpMetadata: te, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Pt(), { hasPermission: f } = H(), h = t, T = r, E = j(!0), D = j(!1), O = j(!1), se = j(""), ce = j(!1), A = j(!1), fe = j(!1), pe = j(!1), P = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), F = j(), I = j("draft"), L = v(() => f(["cms_help:publish"])), R = v(() => !f([`cms_help:${h.articleId ? "edit" : "add"}`]) || !L.value && I.value !== "draft"), V = v(() => f(["cms_help:delete"]) && (L.value || I.value === "draft"));
		async function U() {
			if (!(!V.value || D.value || E.value || O.value)) {
				D.value = !0, se.value = "";
				try {
					await c("articles", J.id, J.row_version), Pe = JSON.stringify(J), d.success("文章已删除"), T("saved");
				} catch (e) {
					se.value = a(e), pe.value = !1;
				} finally {
					D.value = !1;
				}
			}
		}
		let W = v(() => R.value || D.value), G = ye(te, (e) => {
			F.value = e, e.categories.some((e) => e.id === J.category_id && e.parent_id && e.effective_enabled) || (J.category_id = "");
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
			search_keywords: "",
			helpful_enabled: !0,
			related_content_ids: [],
			scheduled_local: ""
		}), { editorRoot: Y, seoInput: be, fieldRules: xe, fieldErrors: X, pendingCount: Z, saveError: Se, validateSave: Ce, setSaveFailure: we, focusFirstError: Te, focusSeoError: Q } = Me(J, () => F.value?.categories || [], "help", ce), Ee = j(""), $ = j(!1), De = j([]), Oe = v(() => De.value.filter((e) => e.id !== h.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function ke() {
			if (!(W.value || $.value)) {
				$.value = !0;
				try {
					let e = await ie("articles", {
						keyword: Ee.value,
						page_size: 100
					}, Fe?.signal), t = De.value.filter((e) => J.related_content_ids.includes(e.id));
					De.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					Fe?.signal.aborted || (se.value = a(e));
				} finally {
					$.value = !1;
				}
			}
		}
		let Ae = v(() => (F.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(F.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), je = v(() => F.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), Ne = v({
			get: () => je.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), Pe = "", Fe;
		function Ie(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Le() {
			G.reset(), Fe?.abort(), Fe = new AbortController();
			let e = Fe;
			E.value = !0, O.value = !1, se.value = "";
			try {
				if (F.value = await te(e.signal, G.scope(!h.articleId)), h.articleId) {
					let t = await ee("articles", h.articleId, e.signal);
					if (F.value = await te(e.signal, { space_id: String(t.space_id) }), P.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(J, { [e]: t[e] });
					J.category_id = t.category_id || "", J.search_keywords = t.search_keywords || "", J.helpful_enabled = t.helpful_enabled ?? !0, J.related_content_ids = t.related_content_ids || [], De.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) J[e] = t[e] || "";
					J.scheduled_local = t.publish_status === "scheduled" ? Ie(t.scheduled_at) : "", I.value = t.publish_status;
				}
				Pe = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (se.value = a(t), O.value = !0);
			} finally {
				e.signal.aborted || (E.value = !1);
			}
		}
		let Re = () => !E.value && !O.value && Pe !== JSON.stringify(J);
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
			if (W.value || E.value || O.value || K.value || q.value || (se.value = "", !await Ce(e))) return;
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			D.value = !0, se.value = "";
			try {
				await ae("articles", {
					...J,
					target_space_ids: !J.id && G.enabled ? J.target_space_ids : void 0,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					category_id: J.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Pe = JSON.stringify(J), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), T("saved");
			} catch (e) {
				we(e);
			} finally {
				D.value = !1;
			}
			Z.value && await Te();
		}
		function Ue(e) {
			se.value = a(e);
		}
		let We = (e) => {
			Re() && (e.preventDefault(), e.returnValue = "");
		};
		return _e(() => !D.value && (!Re() || window.confirm("文章有未保存的修改，确定离开？"))), ue(() => {
			Le(), window.addEventListener("beforeunload", We);
		}), le(() => {
			Fe?.abort(), window.removeEventListener("beforeunload", We);
		}), (r, a) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": E.value || D.value
		}, [
			S("header", Gt, [
				w(N(p), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: D.value,
					onClick: ze
				}, {
					default: z(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", Kt, [S("h2", null, M(t.articleId ? "编辑文章" : "新增文章"), 1), S("span", null, M(F.value?.source_locale || "zh-CN") + " · " + M(P.value), 1)]),
				S("div", qt, [
					t.articleId && V.value ? (k(), y(N(p), {
						key: 0,
						size: "sm",
						disabled: E.value || O.value || D.value,
						onClick: a[0] ||= (e) => pe.value = !0
					}, {
						default: z(() => [...a[30] ||= [C("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						size: "sm",
						disabled: E.value || O.value,
						onClick: a[1] ||= (e) => ce.value = !0
					}, {
						icon: z(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: z(() => [a[31] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					R.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						size: "sm",
						disabled: E.value || O.value || D.value || N(K) || !!N(q),
						onClick: Be
					}, {
						icon: z(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: z(() => [a[32] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(Se) ? (k(), x("span", Jt, M(N(Se)), 1)) : b("", !0),
					!R.value && N(Z) ? (k(), x("span", Yt, "还有 " + M(N(Z)) + " 项待完善", 1)) : b("", !0),
					!R.value && L.value ? (k(), y(N(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: E.value || O.value || N(K) || !!N(q),
						loading: D.value,
						onClick: a[2] ||= (e) => He(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [C(M(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			E.value ? (k(), x("div", Xt, [w(N(g), {
				name: "loader-circle",
				class: "help-spin",
				size: 28
			}), a[33] ||= S("span", null, "正在读取文章资料...", -1)])) : O.value ? (k(), x("div", Zt, [w(N(n), {
				type: "error",
				description: se.value,
				closable: !1
			}, null, 8, ["description"]), w(N(p), { onClick: Le }, {
				default: z(() => [...a[34] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [se.value ? (k(), x("div", Qt, [w(N(n), {
				type: "error",
				description: se.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", $t, [S("aside", en, [w(N(l), {
				model: J,
				rules: N(xe),
				"label-position": "top",
				onSubmit: a[14] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!h.articleId && N(G).enabled ? (k(), y(ve, {
						key: 0,
						modelValue: J.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => J.target_space_ids = e, N(G).update],
						options: F.value?.cms_create_targets,
						disabled: W.value,
						error: N(q)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(o), {
						label: "文章分类",
						prop: "category_id",
						error: N(X).category_id,
						required: ""
					}, {
						default: z(() => [w(N(re), {
							modelValue: Ne.value,
							"onUpdate:modelValue": a[4] ||= (e) => Ne.value = e,
							options: Ae.value,
							placeholder: je.value ? "原分类：" + je.value.name + "（请选择二级分类）" : "请选择二级分类",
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
					a[37] ||= S("h3", null, "文章设置", -1),
					w(N(o), {
						label: "内容来源",
						prop: "content_source",
						error: N(X).content_source
					}, {
						default: z(() => [w(N(m), {
							modelValue: J.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "作者署名",
						prop: "author_name",
						error: N(X).author_name
					}, {
						default: z(() => [w(N(m), {
							modelValue: J.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "前端排序",
						prop: "sort_order",
						error: N(X).sort_order
					}, {
						default: z(() => [w(N(ne), {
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
					a[38] ||= S("h3", null, "发布设置", -1),
					w(N(o), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: N(X).search_keywords
					}, {
						default: z(() => [w(N(m), {
							modelValue: J.search_keywords,
							"onUpdate:modelValue": a[8] ||= (e) => J.search_keywords = e,
							maxlength: 2e3,
							disabled: W.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: N(X).helpful_enabled
					}, {
						default: z(() => [w(It, {
							modelValue: J.helpful_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => J.helpful_enabled = e,
							disabled: W.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "相关文章",
						prop: "related_content_ids",
						error: N(X).related_content_ids
					}, {
						default: z(() => [S("div", tn, [
							w(N(m), {
								modelValue: Ee.value,
								"onUpdate:modelValue": a[10] ||= (e) => Ee.value = e,
								disabled: W.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: he(ge(ke, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							w(N(p), {
								size: "sm",
								disabled: W.value,
								loading: $.value,
								onClick: ke
							}, {
								default: z(() => [...a[35] ||= [C("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							w(N(re), {
								modelValue: J.related_content_ids,
								"onUpdate:modelValue": a[11] ||= (e) => J.related_content_ids = e,
								options: Oe.value,
								multiple: "",
								clearable: "",
								disabled: W.value,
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
					w(N(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(X).is_enabled
					}, {
						default: z(() => [w(It, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": a[12] ||= (e) => J.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(X).scheduled_local
					}, {
						default: z(() => [w(N(m), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": a[13] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !L.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[39] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", nn, [w(N(l), {
				model: J,
				rules: N(xe),
				"label-position": "top",
				onSubmit: a[18] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					w(N(o), {
						label: "标题",
						prop: "title",
						error: N(X).title,
						required: ""
					}, {
						default: z(() => [w(N(m), {
							modelValue: J.title,
							"onUpdate:modelValue": a[15] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "摘要",
						prop: "summary",
						error: N(X).summary
					}, {
						default: z(() => [B(S("textarea", {
							"onUpdate:modelValue": a[16] ||= (e) => J.summary = e,
							"aria-invalid": !!N(X).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "文章摘要"
						}, null, 8, rn), [[me, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "正文",
						prop: "body_html",
						error: N(X).body_html
					}, {
						default: z(() => [w(N(i), {
							modelValue: J.body_html,
							"onUpdate:modelValue": a[17] ||= (e) => J.body_html = e,
							readonly: R.value,
							disabled: D.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": z(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: N(oe),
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
			w(N(u), {
				modelValue: ce.value,
				"onUpdate:modelValue": a[22] ||= (e) => ce.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [w(N(p), {
					variant: "primary",
					onClick: a[21] ||= (e) => ce.value = !1
				}, {
					default: z(() => [...a[40] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [w(N(l), {
					model: J,
					rules: N(xe),
					"label-position": "top",
					onSubmit: a[20] ||= ge(() => {}, ["prevent"])
				}, {
					default: z(() => [w(N(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(X).seo_description
					}, {
						default: z(() => [B(S("textarea", {
							ref_key: "seoInput",
							ref: be,
							"onUpdate:modelValue": a[19] ||= (e) => J.seo_description = e,
							"aria-invalid": !!N(X).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, an), [[me, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: pe.value,
				"onUpdate:modelValue": a[24] ||= (e) => pe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !D.value
			}, {
				"header-actions": z(() => [S("span", on, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: z(() => [w(N(p), {
					disabled: D.value,
					onClick: a[23] ||= (e) => pe.value = !1
				}, {
					default: z(() => [...a[41] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "warning",
					loading: D.value,
					onClick: U
				}, {
					default: z(() => [...a[42] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [w(N(n), {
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
			w(N(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[27] ||= (e) => A.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[25] ||= (e) => A.value = !1 }, {
					default: z(() => [...a[43] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: a[26] ||= (e) => T("close")
				}, {
					default: z(() => [...a[44] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[29] ||= (e) => fe.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[28] ||= (e) => fe.value = !1 }, {
					default: z(() => [...a[45] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Ve
				}, {
					default: z(() => [...a[46] ||= [C("转为草稿", -1)]]),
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
		let t = H(), { helpPublishStates: n, helpCategoryLabel: r, getHelpList: i, getHelpMetadata: a } = Pt(), { hasPermission: o } = H(), { formatDateTime: s } = H(), c = j(!1), l = j(), u = (e) => o([`cms_help:${e}`]), d = j(), ne = be(a, (e) => {
			d.value = e;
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
		return (e, r) => (k(), x("div", cn, [
			!c.value && N(t).mode === "platform" ? (k(), x("p", ln, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : b("", !0),
			c.value ? (k(), y(sn, {
				key: 1,
				"article-id": l.value,
				onClose: r[0] ||= (e) => c.value = !1,
				onSaved: _
			}, null, 8, ["article-id"])) : b("", !0),
			B(w(N(ee), O(N(ae), {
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
				"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [u("add") ? (k(), y(N(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[1] ||= (e) => h()
				}, {
					icon: z(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [r[2] ||= C("新增文章", -1)]),
					_: 1
				})) : b("", !0)]),
				"cell-publish_status": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: z(() => [C(M(N(n).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": z(({ row: e }) => [C(M(N(s)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": z(({ row: e }) => [w(N(p), {
					size: "sm",
					"icon-only": "",
					title: u("edit") ? "编辑文章" : "文章详情",
					"aria-label": u("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => h(e.id)
				}, {
					default: z(() => [w(N(g), {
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
			}, 16), [[L, !c.value]])
		]));
	}
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function dn() {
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
var fn = { class: "feedback-page" }, pn = ["aria-busy"], mn = {
	key: 0,
	role: "status"
}, hn = { class: "feedback-info" }, gn = { class: "feedback-content" }, _n = {
	key: 0,
	class: "muted"
}, vn = { class: "attachment-title" }, yn = ["src", "alt"], bn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = dn(), { formatDateTime: l } = H(), d = j({
			scenes: [],
			issues: []
		}), ne = be(r, (e) => {
			d.value = e;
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
		})), f = j(!1), m = j(!1), h = j(""), T = j(), E = j({}), D = j(""), se;
		async function ce(e) {
			se?.abort();
			let t = new AbortController();
			se = t, T.value = void 0, E.value = {}, h.value = "", D.value = "", f.value = !0, m.value = !0;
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
		return R(f, (e) => {
			e || (se?.abort(), T.value = void 0, E.value = {}, h.value = "");
		}), le(() => {
			se?.abort();
		}), (e, t) => (k(), x("div", fn, [w(N(ee), O(N(ae), {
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
			"cell-cms_source_type": z(({ row: e }) => [w(xe, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: z(() => [C(M(N(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": z(({ row: e }) => [w(N(p), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => ce(e.id)
			}, {
				default: z(() => [w(N(g), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), w(N(u), {
			modelValue: f.value,
			"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
			title: "反馈详情",
			subtitle: T.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: z(() => [w(N(p), { onClick: t[0] ||= (e) => f.value = !1 }, {
				default: z(() => [...t[14] ||= [C("关闭", -1)]]),
				_: 1
			})]),
			default: z(() => [S("div", {
				class: "feedback-detail",
				"aria-busy": m.value
			}, [
				m.value ? (k(), x("p", mn, "正在读取反馈…")) : b("", !0),
				h.value ? (k(), y(N(n), {
					key: 1,
					type: "error",
					closable: !1,
					description: h.value
				}, null, 8, ["description"])) : b("", !0),
				T.value && !m.value ? (k(), x(_, { key: 2 }, [
					S("dl", hn, [
						S("div", null, [t[2] ||= S("dt", null, "UID", -1), S("dd", null, M(T.value.public_user_id_snapshot), 1)]),
						S("div", null, [t[3] ||= S("dt", null, "用户账号", -1), S("dd", null, M(T.value.username_snapshot || "—"), 1)]),
						S("div", null, [t[4] ||= S("dt", null, "来源类型", -1), S("dd", null, M(N(s)(T.value.source_type)), 1)]),
						S("div", null, [t[5] ||= S("dt", null, "来源名称", -1), S("dd", null, M(T.value.source_name_snapshot || "—"), 1)]),
						S("div", null, [t[6] ||= S("dt", null, "业务场景", -1), S("dd", null, M(T.value.scene_name_snapshot), 1)]),
						S("div", null, [t[7] ||= S("dt", null, "问题分类", -1), S("dd", null, M(T.value.issue_category_name_snapshot), 1)]),
						S("div", null, [t[8] ||= S("dt", null, "联系方式（脱敏）", -1), S("dd", null, M(T.value.contact_display), 1)]),
						S("div", null, [t[9] ||= S("dt", null, "提交时间", -1), S("dd", null, M(N(l)(T.value.submitted_at)), 1)])
					]),
					S("section", null, [t[10] ||= S("h3", null, "反馈内容", -1), S("div", gn, M(T.value.content), 1)]),
					S("section", null, [
						S("h3", null, [t[11] ||= C(" 附件 ", -1), S("span", null, M(T.value.attachments?.length || 0), 1)]),
						T.value.attachments?.length ? b("", !0) : (k(), x("p", _n, "暂无附件")),
						(k(!0), x(_, null, fe(T.value.attachments, (e) => (k(), x("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [S("div", vn, [S("span", null, M(e.original_name || "图片附件") + " · " + M(Math.ceil(e.byte_size / 1024)) + " KB", 1), w(N(p), {
							size: "sm",
							loading: D.value === e.id,
							onClick: (t) => ue(e.id)
						}, {
							default: z(() => [...t[12] ||= [C("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), E.value[e.id] ? (k(), x("img", {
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
var Sn = { class: "announcement-categories" }, Cn = ["aria-busy"], wn = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Tn = { class: "taxonomy-editor__field" }, En = { class: "taxonomy-editor__row" }, Dn = "分类", On = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: r } = H(), { announcementError: i, deleteAnnouncement: a, getAnnouncementMetadata: s, getAnnouncementList: c, getAnnouncementDetail: ie, saveAnnouncement: ae } = xn(), f = (e) => t([`cms_announcement_category:${e}`]), h = j(), _ = j(), T = be(s, (e) => {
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
		], { proTableBindings: se, rows: ce, reload: ue, currentPage: A } = T.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: D,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await q(() => c("categories", {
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
		})), { visibleRows: fe, expanded: pe, groups: P, allExpanded: F, toggle: I, toggleAll: me } = J(ce), L = () => ({
			target_space_ids: [],
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), R = de(L()), B = ye(s, (e) => {
			_.value = e, e.categories.some((e) => e.id === R.parent_id && !e.parent_id) || (R.parent_id = "");
		}), { pending: he, failure: V } = B, _e = "", U = j(!1), W = j(!1), G = j(!1), X = j(!1), Z = j(!1), Ce = j(""), we = j(!1), Te = j(""), Q = j(!1), Ee = v(() => !f(R.id ? "edit" : "add")), $ = v(() => G.value || X.value), De = "", Oe;
		async function ke(e) {
			B.reset(), Oe?.abort(), Oe = new AbortController();
			let t = Oe;
			_e = "", Object.assign(R, L(), { id: e || "" }), Te.value = "", Z.value = !1, Ce.value = "", we.value = !1, U.value = !0, W.value = !0, De = JSON.stringify(R);
			try {
				if (_.value = await s(t.signal, B.scope(!e)), !e || t.signal.aborted) return;
				let n = await ie("categories", e, t.signal);
				if (_.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				_e = n.image_media_id || "", Object.assign(R, {
					image_media_id: _e,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), De = JSON.stringify(R);
			} catch (e) {
				t.signal.aborted || (we.value = !0, Te.value = i(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		function Ae() {
			return $.value ? !1 : !W.value && !we.value && JSON.stringify(R) !== De ? (Q.value = !0, !1) : (Oe?.abort(), !0);
		}
		function je() {
			Ae() && (U.value = !1);
		}
		function Me() {
			Oe?.abort(), Q.value = !1, U.value = !1;
		}
		async function Ne() {
			if (!(Ee.value || $.value || W.value || we.value || he.value || V.value)) {
				if (!R.name.trim() || R.sort_order === null) {
					Te.value = "请填写分类名称和排序";
					return;
				}
				G.value = !0, Te.value = "";
				try {
					await ae("categories", {
						target_space_ids: !R.id && B.enabled ? R.target_space_ids : void 0,
						name: R.name,
						parent_id: R.parent_id || null,
						...!R.parent_id && R.image_media_id && R.image_media_id !== _e ? { image_media_id: R.image_media_id } : {},
						sort_order: R.sort_order,
						is_enabled: R.is_enabled,
						id: R.id || void 0,
						row_version: R.id ? R.row_version : void 0
					}), U.value = !1, d.success("保存成功"), await Promise.all([ue(), Le()]);
				} catch (e) {
					Te.value = i(e);
				} finally {
					G.value = !1;
				}
			}
		}
		function Pe() {
			!R.id || !f("delete") || $.value || W.value || we.value || (Ce.value = "", Z.value = !0);
		}
		async function Fe() {
			if (!(!Z.value || !R.id || !f("delete") || $.value || W.value || we.value)) {
				X.value = !0, Ce.value = "";
				try {
					await a("categories", R.id, R.row_version), Z.value = !1, U.value = !1, d.success("分类已删除"), await Promise.all([ue(), Le()]);
				} catch (e) {
					Ce.value = i(e);
				} finally {
					X.value = !1;
				}
			}
		}
		let Ie = v(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(_.value?.categories || []).filter((e) => !e.parent_id && e.id !== R.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Le = T.loadMetadata;
		return le(() => {
			Oe?.abort();
		}), (e, t) => (k(), x("div", Sn, [
			w(N(ee), O(N(se), {
				"auto-refreshable": !1,
				columns: E,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Dn}管理`,
				data: N(fe)
			}), {
				"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": z(() => [f("add") ? (k(), y(N(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => ke()
				}, {
					icon: z(() => [w(N(g), {
						name: "plus",
						size: 14
					})]),
					default: z(() => [C("新增" + M(Dn))]),
					_: 1
				})) : b("", !0), w(N(p), {
					size: "sm",
					disabled: !N(P).children.size,
					onClick: N(me)
				}, {
					icon: z(() => [w(N(g), {
						name: N(F) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: z(() => [C(" " + M(N(F) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": z(({ row: e }) => [w(K, {
					name: e.name,
					child: e.parent_id != null,
					branch: N(P).children.has(e.id),
					expanded: N(pe).has(e.id),
					onToggle: (t) => N(I)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": z(({ row: e }) => [w(N(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Dn}` : `${Dn}详情`,
					"aria-label": f("edit") ? `编辑${Dn}` : `${Dn}详情`,
					onClick: (t) => ke(e.id)
				}, {
					default: z(() => [w(N(g), {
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
			w(N(u), {
				modelValue: U.value,
				"onUpdate:modelValue": t[7] ||= (e) => U.value = e,
				title: `${R.id ? "编辑" : "新增"}公告${Dn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Ae
			}, {
				footer: z(() => [
					R.id && f("delete") ? (k(), y(N(p), {
						key: 0,
						variant: "danger",
						disabled: W.value || we.value || $.value,
						onClick: Pe
					}, {
						icon: z(() => [w(N(g), {
							name: "trash-2",
							size: 14
						})]),
						default: z(() => [t[13] ||= C("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						disabled: $.value,
						onClick: je
					}, {
						default: z(() => [...t[14] ||= [C("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ee.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						variant: "primary",
						loading: G.value,
						disabled: W.value || we.value || X.value || N(he) || !!N(V),
						onClick: Ne
					}, {
						default: z(() => [C("保存" + M(Dn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: z(() => [S("div", {
					class: "taxonomy-editor",
					"aria-busy": W.value
				}, [
					W.value ? (k(), x("div", wn, [w(N(g), {
						name: "loader-circle",
						class: "announcement-spin",
						size: 24
					}), S("span", null, "正在读取" + M(Dn) + "...")])) : b("", !0),
					Te.value ? (k(), y(N(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: Te.value
					}, null, 8, ["description"])) : b("", !0),
					!W.value && !we.value ? (k(), y(N(l), {
						key: 2,
						model: R,
						"label-position": "top",
						onSubmit: ge(Ne, ["prevent"])
					}, {
						default: z(() => [
							!R.id && N(B).enabled ? (k(), y(ve, {
								key: 0,
								modelValue: R.target_space_ids,
								"onUpdate:modelValue": [t[1] ||= (e) => R.target_space_ids = e, N(B).update],
								options: _.value?.cms_create_targets,
								disabled: $.value || Ee.value,
								error: N(V)
							}, null, 8, [
								"modelValue",
								"options",
								"disabled",
								"error",
								"onUpdate:modelValue"
							])) : b("", !0),
							R.id ? (k(), y(N(o), {
								key: 1,
								label: "分类ID"
							}, {
								default: z(() => [w(N(m), {
									"model-value": R.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : b("", !0),
							w(N(o), {
								label: `${Dn}名称`,
								required: ""
							}, {
								default: z(() => [w(N(m), {
									modelValue: R.name,
									"onUpdate:modelValue": t[2] ||= (e) => R.name = e,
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
							w(N(o), { label: "父分类" }, {
								default: z(() => [S("div", Tn, [w(N(re), {
									modelValue: R.parent_id,
									"onUpdate:modelValue": t[3] ||= (e) => R.parent_id = e,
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
							R.parent_id ? b("", !0) : (k(), y(N(o), {
								key: 2,
								label: "分类图片"
							}, {
								default: z(() => [w(Nt, {
									modelValue: R.image_media_id,
									"onUpdate:modelValue": t[4] ||= (e) => R.image_media_id = e,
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
							S("div", En, [w(N(o), {
								label: "前端排序",
								required: ""
							}, {
								default: z(() => [w(N(ne), {
									modelValue: R.sort_order,
									"onUpdate:modelValue": t[5] ||= (e) => R.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ee.value || $.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), w(N(o), { label: "启用状态" }, {
								default: z(() => [w(Se, {
									modelValue: R.is_enabled,
									"onUpdate:modelValue": t[6] ||= (e) => R.is_enabled = e,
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
			w(N(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": t[9] ||= (e) => Z.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !X.value
			}, {
				footer: z(() => [w(N(p), {
					disabled: X.value,
					onClick: t[8] ||= (e) => Z.value = !1
				}, {
					default: z(() => [...t[15] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "danger",
					loading: X.value,
					onClick: Fe
				}, {
					default: z(() => [...t[16] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [S("p", null, "确认删除分类“" + M(R.name) + "”？有关联公告或子分类的分类无法删除。", 1), Ce.value ? (k(), y(N(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: Ce.value
				}, null, 8, ["description"])) : b("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			w(N(u), {
				modelValue: Q.value,
				"onUpdate:modelValue": t[11] ||= (e) => Q.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: t[10] ||= (e) => Q.value = !1 }, {
					default: z(() => [...t[17] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Me
				}, {
					default: z(() => [...t[18] ||= [C("放弃修改", -1)]]),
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
		let { hasPermission: a } = H(), { announcementError: s, announcementCategoryLabel: c, deleteAnnouncement: ee, getAnnouncementDetail: te, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = xn(), f = t, h = r, T = j(!0), E = j(!1), D = j(!1), O = j(""), se = j(!1), ce = j(!1), A = j(!1), fe = j(!1), pe = j(H().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), P = j(), F = j("draft"), I = v(() => a(["cms_announcement:publish"])), L = v(() => !a([`cms_announcement:${f.articleId ? "edit" : "add"}`]) || !I.value && F.value !== "draft"), R = v(() => a(["cms_announcement:delete"]) && (I.value || F.value === "draft"));
		async function he() {
			if (!(!R.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await ee("articles", K.id, K.row_version), $ = JSON.stringify(K), d.success("公告已删除"), h("saved");
				} catch (e) {
					O.value = s(e), fe.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let V = v(() => L.value || E.value), U = ye(ie, (e) => {
			P.value = e, e.categories.some((e) => e.id === K.category_id && e.parent_id && e.effective_enabled) || (K.category_id = "");
		}), { pending: W, failure: G } = U, K = de({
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
		}), { editorRoot: q, seoInput: J, fieldRules: Y, fieldErrors: be, pendingCount: xe, saveError: X, validateSave: Z, setSaveFailure: Se, focusFirstError: Ce, focusSeoError: we } = Me(K, () => P.value?.categories || [], "announcement", se), Te = v(() => (P.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(P.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Q = v(() => P.value?.categories.find((e) => e.id === K.category_id && e.parent_id == null)), Ee = v({
			get: () => Q.value ? "" : K.category_id,
			set: (e) => {
				K.category_id = e;
			}
		}), $ = "", De;
		function Oe(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function ke() {
			U.reset(), De?.abort(), De = new AbortController();
			let e = De;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (P.value = await ie(e.signal, U.scope(!f.articleId)), f.articleId) {
					let t = await te("articles", f.articleId, e.signal);
					if (P.value = await ie(e.signal, { space_id: String(t.space_id) }), pe.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					K.scheduled_local = t.publish_status === "scheduled" ? Oe(t.scheduled_at) : "", F.value = t.publish_status;
				}
				$ = JSON.stringify(K);
			} catch (t) {
				e.signal.aborted || (O.value = s(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ae = () => !T.value && !D.value && $ !== JSON.stringify(K);
		function je() {
			Ae() ? ce.value = !0 : h("close");
		}
		function Ne() {
			F.value === "draft" ? Fe("draft") : A.value = !0;
		}
		function Pe() {
			A.value = !1, Fe("draft");
		}
		async function Fe(e) {
			if (V.value || T.value || D.value || W.value || G.value || (O.value = "", !await Z(e))) return;
			let t = K.scheduled_local ? new Date(K.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ae("articles", {
					...K,
					target_space_ids: !K.id && U.enabled ? K.target_space_ids : void 0,
					id: K.id || void 0,
					row_version: K.id ? K.row_version : void 0,
					category_id: K.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), $ = JSON.stringify(K), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), h("saved");
			} catch (e) {
				Se(e);
			} finally {
				E.value = !1;
			}
			xe.value && await Ce();
		}
		function Ie(e) {
			O.value = s(e);
		}
		let Le = (e) => {
			Ae() && (e.preventDefault(), e.returnValue = "");
		};
		return _e(() => !E.value && (!Ae() || window.confirm("公告有未保存的修改，确定离开？"))), ue(() => {
			ke(), window.addEventListener("beforeunload", Le);
		}), le(() => {
			De?.abort(), window.removeEventListener("beforeunload", Le);
		}), (r, a) => (k(), x("section", {
			ref_key: "editorRoot",
			ref: q,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			S("header", An, [
				w(N(p), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: E.value,
					onClick: je
				}, {
					default: z(() => [w(N(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				S("div", jn, [S("h2", null, M(t.articleId ? "编辑公告" : "新增公告"), 1), S("span", null, M(P.value?.source_locale || "zh-CN") + " · " + M(pe.value), 1)]),
				S("div", Mn, [
					t.articleId && R.value ? (k(), y(N(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: a[0] ||= (e) => fe.value = !0
					}, {
						default: z(() => [...a[27] ||= [C("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : b("", !0),
					w(N(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => se.value = !0
					}, {
						icon: z(() => [w(N(g), {
							name: "search",
							size: 14
						})]),
						default: z(() => [a[28] ||= C("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					L.value ? b("", !0) : (k(), y(N(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value || N(W) || !!N(G),
						onClick: Ne
					}, {
						icon: z(() => [w(N(g), {
							name: "save",
							size: 14
						})]),
						default: z(() => [a[29] ||= C("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					N(X) ? (k(), x("span", Nn, M(N(X)), 1)) : b("", !0),
					!L.value && N(xe) ? (k(), x("span", Pn, "还有 " + M(N(xe)) + " 项待完善", 1)) : b("", !0),
					!L.value && I.value ? (k(), y(N(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value || N(W) || !!N(G),
						loading: E.value,
						onClick: a[2] ||= (e) => Fe(K.scheduled_local ? "scheduled" : "published")
					}, {
						icon: z(() => [w(N(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: z(() => [C(M(K.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : b("", !0)
				])
			]),
			T.value ? (k(), x("div", Fn, [w(N(g), {
				name: "loader-circle",
				class: "announcement-spin",
				size: 28
			}), a[30] ||= S("span", null, "正在读取公告资料...", -1)])) : D.value ? (k(), x("div", In, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), w(N(p), { onClick: ke }, {
				default: z(() => [...a[31] ||= [C("重新加载", -1)]]),
				_: 1
			})])) : (k(), x(_, { key: 2 }, [O.value ? (k(), x("div", Ln, [w(N(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : b("", !0), S("div", Rn, [S("aside", zn, [w(N(l), {
				model: K,
				rules: N(Y),
				"label-position": "top",
				onSubmit: a[11] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					!f.articleId && N(U).enabled ? (k(), y(ve, {
						key: 0,
						modelValue: K.target_space_ids,
						"onUpdate:modelValue": [a[3] ||= (e) => K.target_space_ids = e, N(U).update],
						options: P.value?.cms_create_targets,
						disabled: V.value,
						error: N(G)
					}, null, 8, [
						"modelValue",
						"options",
						"disabled",
						"error",
						"onUpdate:modelValue"
					])) : b("", !0),
					w(N(o), {
						label: "公告分类",
						prop: "category_id",
						error: N(be).category_id,
						required: ""
					}, {
						default: z(() => [w(N(re), {
							modelValue: Ee.value,
							"onUpdate:modelValue": a[4] ||= (e) => Ee.value = e,
							options: Te.value,
							placeholder: Q.value ? "原分类：" + Q.value.name + "（一级）" : "请选择二级分类",
							clearable: "",
							disabled: V.value,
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
					w(N(o), {
						label: "内容来源",
						prop: "content_source",
						error: N(be).content_source
					}, {
						default: z(() => [w(N(m), {
							modelValue: K.content_source,
							"onUpdate:modelValue": a[5] ||= (e) => K.content_source = e,
							maxlength: 160,
							disabled: V.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "作者署名",
						prop: "author_name",
						error: N(be).author_name
					}, {
						default: z(() => [w(N(m), {
							modelValue: K.author_name,
							"onUpdate:modelValue": a[6] ||= (e) => K.author_name = e,
							maxlength: 120,
							disabled: V.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "前端排序",
						prop: "sort_order",
						error: N(be).sort_order
					}, {
						default: z(() => [w(N(ne), {
							modelValue: K.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => K.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: V.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= S("h3", null, "发布设置", -1),
					w(N(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: N(be).helpful_enabled
					}, {
						default: z(() => [w(It, {
							modelValue: K.helpful_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => K.helpful_enabled = e,
							disabled: V.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: N(be).is_enabled
					}, {
						default: z(() => [w(It, {
							modelValue: K.is_enabled,
							"onUpdate:modelValue": a[9] ||= (e) => K.is_enabled = e,
							disabled: V.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: N(be).scheduled_local
					}, {
						default: z(() => [w(N(m), {
							modelValue: K.scheduled_local,
							"onUpdate:modelValue": a[10] ||= (e) => K.scheduled_local = e,
							type: "datetime-local",
							disabled: V.value || !I.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= S("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), S("main", Bn, [w(N(l), {
				model: K,
				rules: N(Y),
				"label-position": "top",
				onSubmit: a[15] ||= ge(() => {}, ["prevent"])
			}, {
				default: z(() => [
					w(N(o), {
						label: "标题",
						prop: "title",
						error: N(be).title,
						required: ""
					}, {
						default: z(() => [w(N(m), {
							modelValue: K.title,
							"onUpdate:modelValue": a[12] ||= (e) => K.title = e,
							maxlength: 255,
							disabled: V.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "摘要",
						prop: "summary",
						error: N(be).summary
					}, {
						default: z(() => [B(S("textarea", {
							"onUpdate:modelValue": a[13] ||= (e) => K.summary = e,
							"aria-invalid": !!N(be).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: V.value,
							"aria-label": "公告摘要"
						}, null, 8, Vn), [[me, K.summary]])]),
						_: 1
					}, 8, ["error"]),
					w(N(o), {
						label: "正文",
						prop: "body_html",
						error: N(be).body_html
					}, {
						default: z(() => [w(N(i), {
							modelValue: K.body_html,
							"onUpdate:modelValue": a[14] ||= (e) => K.body_html = e,
							readonly: L.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": z(({ url: t, setUrl: n, setBusy: r }) => [w(e, {
								label: "正文图片",
								"model-value": t,
								upload: N(oe),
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
			w(N(u), {
				modelValue: se.value,
				"onUpdate:modelValue": a[19] ||= (e) => se.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: z(() => [w(N(p), {
					variant: "primary",
					onClick: a[18] ||= (e) => se.value = !1
				}, {
					default: z(() => [...a[35] ||= [C("确定", -1)]]),
					_: 1
				})]),
				default: z(() => [w(N(l), {
					model: K,
					rules: N(Y),
					"label-position": "top",
					onSubmit: a[17] ||= ge(() => {}, ["prevent"])
				}, {
					default: z(() => [w(N(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: N(be).seo_description
					}, {
						default: z(() => [B(S("textarea", {
							ref_key: "seoInput",
							ref: J,
							"onUpdate:modelValue": a[16] ||= (e) => K.seo_description = e,
							"aria-invalid": !!N(be).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: V.value,
							"aria-label": "SEO 描述"
						}, null, 8, Hn), [[me, K.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: fe.value,
				"onUpdate:modelValue": a[21] ||= (e) => fe.value = e,
				title: "确认删除",
				subtitle: `操作对象：${K.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": z(() => [S("span", Un, [w(N(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: z(() => [w(N(p), {
					disabled: E.value,
					onClick: a[20] ||= (e) => fe.value = !1
				}, {
					default: z(() => [...a[36] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "warning",
					loading: E.value,
					onClick: he
				}, {
					default: z(() => [...a[37] ||= [C("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: z(() => [w(N(n), {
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
			w(N(u), {
				modelValue: ce.value,
				"onUpdate:modelValue": a[24] ||= (e) => ce.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[22] ||= (e) => ce.value = !1 }, {
					default: z(() => [...a[38] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: a[23] ||= (e) => h("close")
				}, {
					default: z(() => [...a[39] ||= [C("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			w(N(u), {
				modelValue: A.value,
				"onUpdate:modelValue": a[26] ||= (e) => A.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: z(() => [w(N(p), { onClick: a[25] ||= (e) => A.value = !1 }, {
					default: z(() => [...a[40] ||= [C("取消", -1)]]),
					_: 1
				}), w(N(p), {
					variant: "primary",
					onClick: Pe
				}, {
					default: z(() => [...a[41] ||= [C("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, kn));
	}
}), [["__scopeId", "data-v-84a74579"]]), Gn = { class: "announcement-articles" }, Kn = /*#__PURE__*/ h(/* @__PURE__ */ T({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = H(), { formatDateTime: n } = H(), { announcementPublishStates: r, announcementCategoryLabel: i, getAnnouncementList: a, getAnnouncementMetadata: o } = xn(), s = j(!1), c = j(), l = (e) => t([`cms_announcement:${e}`]), u = j(), d = be(o, (e) => {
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
		return (e, t) => (k(), x("div", Gn, [s.value ? (k(), y(Wn, {
			key: 0,
			"article-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : b("", !0), B(w(N(ee), O(N(ie), {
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
			"cell-cms_source_type": z(({ row: e }) => [w(xe, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": z(() => [l("add") ? (k(), y(N(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: z(() => [w(N(g), {
					name: "plus",
					size: 14
				})]),
				default: z(() => [t[2] ||= C("新增公告", -1)]),
				_: 1
			})) : b("", !0)]),
			"cell-publish_status": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: z(() => [C(M(N(r).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": z(({ row: e }) => [w(N(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: z(() => [C(M(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": z(({ row: e }) => [C(M(N(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": z(({ row: e }) => [w(N(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑公告" : "公告详情",
				"aria-label": l("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => m(e.id)
			}, {
				default: z(() => [w(N(g), {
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
		}, 16), [[L, !s.value]])]));
	}
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function qn() {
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
		let { cancelTranslationJob: i, createTranslationJob: l, getTranslationDetail: ee, getTranslationJob: te, getTranslationList: ne, getTranslationMetadata: ae, getTranslationSettings: f, saveTranslations: h, saveTranslationSettings: T, testTranslationConnection: E } = qn(), { hasPermission: D } = H(), O = j(), A = j(""), de = j("news:content"), pe = j([]), P = j(), F = j(""), I = j("title"), L = j(""), R = j(""), ge = j(1), V = j(0), U = j({}), ve = j(!1), ye = j(!1), W = j(!1), G = j(!1), K = j(""), q = j(""), J = j(), Y = j(null), be = j(!1), xe = j(!1), X = {
			load: () => f(A.value, Ae.signal),
			save: (e, t) => {
				if (Le.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return T(e, t);
			},
			testConnection: (e, t) => E(e.space_id, e.space_revision, t)
		}, Z = j(!1), Se = j("field"), Ce = j([]), we = j(""), Te = j(!1), Q = j(!1), Ee, $, De, Oe, ke, Ae = new AbortController(), je, Me = "", Ne = v(() => D(["cms_translation:edit"])), Pe = v(() => D(["cms_translation:config"])), Fe = v(() => D(["cms_translation:translate"])), Ie = v(() => G.value || xe.value || Te.value), Le = v(() => Zn(P.value, U.value).length > 0), Re = v(() => Yn(O.value?.done || 0, O.value?.total || 0)), ze = v(() => ({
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
		}), Ye = v(() => !!A.value && O.value?.space_enabled && !!O.value.target_locales.length && !er(Y.value) && !Ie.value && !Le.value && !ve.value && !ye.value), Xe = v(() => Y.value ? Yn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (Y.value?.counts[t] || 0), 0) + (er(Y.value) ? 0 : Y.value.counts.failed || 0), Y.value.total) : 0), Ze = (e) => O.value?.target_locales.includes(e) ?? !1, Qe = (e) => O.value?.locales.find((t) => t.code === e), $e = (e) => ({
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
			Ee = void 0, Q.value = !1, U.value = P.value ? Qn(P.value) : {}, e?.();
		}
		function nt() {
			Q.value = !1, Ee = void 0, ke?.(!1), ke = void 0;
		}
		function rt(e) {
			e !== A.value && et(() => {
				A.value = e, L.value = "", R.value = "", ge.value = 1, Y.value = null, ct();
			});
		}
		function it(e) {
			e.available && de.value !== e.key && et(() => {
				de.value = e.key, L.value = "", R.value = "", ge.value = 1, ut();
			});
		}
		function at(e) {
			et(() => {
				ge.value = e, ut();
			});
		}
		function ot() {
			et(() => {
				R.value = L.value.trim(), ge.value = 1, ut();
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
			ve.value = !0, K.value = "";
			try {
				let t = await ae(A.value || void 0, e.signal);
				if (e.signal.aborted) return;
				O.value = t, A.value = t.space_id || "", await ut(), vt();
			} catch (t) {
				e.signal.aborted || (K.value = rr(t));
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
			$?.abort(), De?.abort();
			let e = $ = new AbortController();
			if (ye.value = !0, W.value = !1, P.value = void 0, F.value = "", U.value = {}, K.value = "", !A.value) {
				pe.value = [], V.value = 0, ye.value = !1;
				return;
			}
			let t = { ...ze.value };
			try {
				let n = await ne(t, R.value, ge.value, e.signal);
				if (e.signal.aborted) return;
				pe.value = n.lists, V.value = n.count, pe.value[0] && await dt(pe.value[0].id);
			} catch (t) {
				e.signal.aborted || (pe.value = [], V.value = 0, K.value = rr(t));
			} finally {
				e.signal.aborted || (ye.value = !1);
			}
		}
		async function dt(e) {
			De?.abort();
			let t = De = new AbortController();
			W.value = !0, F.value = e, P.value = void 0, U.value = {}, K.value = "";
			try {
				let n = await ee({ ...ze.value }, e, t.signal);
				if (t.signal.aborted) return;
				P.value = n, U.value = Qn(n), n.fields.some((e) => e.key === I.value) || (I.value = n.fields[0]?.key || ""), J.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (K.value = rr(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		async function ft() {
			if (!P.value || !Ne.value || Ie.value) return;
			let e = Zn(P.value, U.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					K.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				G.value = !0, K.value = "";
				try {
					let t = await h({ ...ze.value }, P.value.id, e);
					P.value = t, U.value = Qn(t);
					let n = pe.value.findIndex((e) => e.id === t.id);
					n >= 0 && (pe.value[n] = t), d.success("翻译已保存"), lt();
				} catch (e) {
					K.value = rr(e);
				} finally {
					G.value = !1;
				}
			}
		}
		async function pt(e) {
			q.value = e, await se();
			let t = J.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function mt() {
			Pe.value && A.value && !Le.value ? be.value = !0 : Le.value && d.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function ht(e) {
			Se.value = e, Ce.value = [...O.value?.target_locales || []], we.value = "", Me = Jn(), Z.value = !0;
		}
		async function gt() {
			if (!(!Ce.value.length || Te.value)) {
				Te.value = !0, we.value = "";
				try {
					let e = await l({ ...ze.value }, {
						request_key: Me,
						target_locales: Ce.value,
						...Se.value === "field" ? {
							id: F.value,
							field_name: I.value
						} : { keyword: R.value }
					});
					Y.value = e.job, Z.value = !1, d.success("翻译任务已提交"), _t();
				} catch (e) {
					we.value = rr(e);
				} finally {
					Te.value = !1;
				}
			}
		}
		function _t() {
			clearTimeout(je), er(Y.value) && (je = setTimeout(() => {
				vt();
			}, 3e3));
		}
		async function vt() {
			let e = A.value;
			if (!e || Ae.signal.aborted) return;
			let t = er(Y.value);
			try {
				let n = await te(e, Ae.signal);
				if (e !== A.value) return;
				Y.value = n.job, t && !er(Y.value) && (await lt(), !Le.value && !Ie.value && F.value && await dt(F.value));
			} catch {}
			_t();
		}
		async function yt() {
			if (Y.value) try {
				let e = await i(A.value, Y.value.id);
				Y.value = e.job, clearTimeout(je), lt();
			} catch (e) {
				K.value = rr(e);
			}
		}
		function bt(e) {
			(Le.value || Ie.value) && (e.preventDefault(), e.returnValue = "");
		}
		return _e(() => !Le.value && !Ie.value || !Ie.value && new Promise((e) => {
			ke?.(!1), ke = e, Ee = () => {
				ke = void 0, e(!0);
			}, Q.value = !0;
		})), ue(() => {
			window.addEventListener("beforeunload", bt), ct();
		}), le(() => {
			ke?.(!1), Ae.abort(), $?.abort(), De?.abort(), Oe?.abort(), clearTimeout(je), window.removeEventListener("beforeunload", bt);
		}), (e, i) => (k(), x("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": ve.value
		}, [
			S("header", ar, [S("div", or, [S("span", sr, [w(N(g), {
				name: "globe",
				size: 21
			})]), S("div", null, [i[15] ||= S("h1", null, "语言翻译管理", -1), S("div", cr, [
				S("strong", null, M(Re.value) + "%", 1),
				w(N(c), {
					percentage: Re.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				S("span", null, M(O.value?.done.toLocaleString() || 0) + " / " + M(O.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), S("div", lr, [
				w(N(re), {
					"model-value": A.value,
					options: Be.value,
					size: "sm",
					disabled: ve.value || Ie.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": i[0] ||= (e) => rt(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				S("span", ur, [i[16] ||= C("内容源语言 ", -1), S("b", null, M(Ge.value), 1)]),
				Pe.value ? (k(), y(N(t), {
					key: 0,
					disabled: !A.value || Ie.value,
					onClick: mt
				}, null, 8, ["disabled"])) : b("", !0),
				Fe.value ? (k(), y(N(p), {
					key: 1,
					size: "sm",
					disabled: !Ye.value,
					onClick: i[1] ||= (e) => ht("batch")
				}, {
					icon: z(() => [w(N(g), {
						name: "rocket",
						size: 14
					})]),
					default: z(() => [i[17] ||= C("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Fe.value ? (k(), y(N(p), {
					key: 2,
					size: "sm",
					disabled: !Ye.value || !P.value || !Ke.value?.translatable,
					onClick: i[2] ||= (e) => ht("field")
				}, {
					icon: z(() => [w(N(g), {
						name: "globe",
						size: 14
					})]),
					default: z(() => [i[18] ||= C("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : b("", !0),
				Ne.value ? (k(), y(N(p), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: G.value,
					disabled: !Le.value || Ie.value || !O.value?.space_enabled,
					onClick: ft
				}, {
					icon: z(() => [w(N(g), {
						name: "save",
						size: 14
					})]),
					default: z(() => [i[19] ||= C("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : b("", !0)
			])]),
			K.value ? (k(), y(N(n), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: i[3] ||= (e) => K.value = ""
			}, {
				default: z(() => [C(M(K.value), 1)]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.space_enabled && A.value ? (k(), y(N(n), {
				key: 1,
				type: "warning"
			}, {
				default: z(() => [...i[20] ||= [C("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			O.value && !O.value.target_locales.length && A.value ? (k(), y(N(n), {
				key: 2,
				type: "info"
			}, {
				default: z(() => [...i[21] ||= [C("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : b("", !0),
			Y.value ? (k(), x("div", dr, [
				w(N(g), {
					name: N(er)(Y.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				S("strong", null, M(N(tr)[Y.value.status] || Y.value.status), 1),
				S("span", null, "任务 #" + M(Y.value.id), 1),
				w(N(c), {
					percentage: Xe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				S("span", null, [
					C(M(Y.value.counts.succeeded || 0) + " / " + M(Y.value.total) + " 已完成", 1),
					Y.value.counts.failed ? (k(), x("span", fr, " · " + M(Y.value.counts.failed) + " 失败", 1)) : b("", !0),
					Y.value.counts.skipped ? (k(), x("span", pr, " · " + M(Y.value.counts.skipped) + " 冲突跳过", 1)) : b("", !0)
				]),
				N(er)(Y.value) && Fe.value ? (k(), y(N(p), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Ie.value,
					onClick: yt
				}, {
					default: z(() => [...i[22] ||= [C("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (k(), y(N(p), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: i[4] ||= (e) => Y.value = null
				}, {
					default: z(() => [...i[23] ||= [C("收起", -1)]]),
					_: 1
				})),
				Y.value.errors.length ? (k(), x("span", {
					key: 2,
					class: "translation-job__error",
					title: Y.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, M(Y.value.errors[0].error_code) + "（可重新提交补翻）", 9, mr)) : b("", !0)
			])) : b("", !0),
			S("div", hr, [(k(!0), x(_, null, fe(Ve.value, (e) => (k(), x("button", {
				key: e.code,
				type: "button",
				class: ce(["language-card", {
					"is-active": q.value === e.code,
					"is-disabled": !Ze(e.code)
				}]),
				disabled: !Ze(e.code),
				title: Ze(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => pt(e.code)
			}, [
				S("span", null, M(e.flag), 1),
				S("span", null, M(e.label), 1),
				S("strong", null, M(Ze(e.code) ? N(Yn)(e.done, e.total) + "%" : "未启用"), 1),
				w(N(c), {
					percentage: N(Yn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, gr))), 128))]),
			S("nav", _r, [(k(!0), x(_, null, fe(Je.value, (e) => (k(), x("div", {
				key: e[0].module,
				class: "module-group"
			}, [(k(!0), x(_, null, fe(e, (e) => (k(), y(N(p), {
				key: e.key,
				variant: de.value === e.key ? "primary" : "text",
				plain: de.value === e.key,
				size: "sm",
				disabled: !e.available || Ie.value,
				title: e.reason,
				"aria-pressed": de.value === e.key,
				onClick: (t) => it(e)
			}, {
				default: z(() => [
					e.kind === "category" ? b("", !0) : (k(), y(N(g), {
						key: 0,
						name: $e(e.module),
						size: 14
					}, null, 8, ["name"])),
					C(M(e.label), 1),
					S("span", vr, M(e.count), 1)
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
				S("div", xr, [S("div", null, [S("strong", null, M(qe.value), 1), S("span", null, M(V.value) + " 条" + M(ze.value.kind === "category" ? "分类" : "内容"), 1)]), w(N(m), {
					modelValue: L.value,
					"onUpdate:modelValue": i[5] ||= (e) => L.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: he(ot, ["enter"])
				}, {
					prefix: z(() => [w(N(g), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				S("div", {
					class: "content-browser__list",
					"aria-busy": ye.value
				}, [ye.value ? (k(), x("p", Cr, "加载内容中…")) : (k(), x(_, { key: 1 }, [(k(!0), x(_, null, fe(pe.value, (e) => (k(), x("button", {
					key: e.id,
					type: "button",
					class: ce(["content-item", { "is-selected": F.value === e.id }]),
					"aria-current": F.value === e.id ? "true" : void 0,
					disabled: Ie.value,
					onClick: (t) => st(e.id)
				}, [S("span", Tr, [S("strong", { title: e.title }, M(e.title), 9, Er), S("small", null, M(N(nr)[e.publish_status || ""] || "分类") + " · " + M(e.done) + "/" + M(e.total), 1)]), w(N(c), {
					type: "circle",
					percentage: N(Yn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, wr))), 128)), pe.value.length ? b("", !0) : (k(), x("p", Dr, M(R.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, Sr),
				S("footer", Or, [
					w(N(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: ge.value <= 1 || ye.value || Ie.value,
						onClick: i[6] ||= (e) => at(ge.value - 1)
					}, {
						default: z(() => [w(N(g), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					S("span", null, M(ge.value) + " / " + M(Math.max(1, Math.ceil(V.value / 30))), 1),
					w(N(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: ge.value * 30 >= V.value || ye.value || Ie.value,
						onClick: i[7] ||= (e) => at(ge.value + 1)
					}, {
						default: z(() => [w(N(g), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), S("section", {
				class: "translation-editor",
				"aria-busy": W.value
			}, [W.value ? (k(), x("div", Ar, [w(N(g), {
				name: "loader-circle",
				size: 28
			}), i[24] ||= S("p", null, "加载译文中…", -1)])) : P.value ? (k(), x(_, { key: 1 }, [S("header", jr, [S("div", Mr, [S("span", null, [C(M(qe.value) + " ", 1), Le.value ? (k(), x("em", Nr, "有未保存修改")) : b("", !0)]), S("h2", { title: P.value.title }, M(P.value.title), 9, Pr)]), w(N(r), {
				modelValue: I.value,
				"onUpdate:modelValue": i[8] ||= (e) => I.value = e
			}, {
				default: z(() => [(k(!0), x(_, null, fe(P.value.fields, (e) => (k(), y(N(a), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? N($n)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ke.value ? (k(), x("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: J
			}, [
				S("section", Fr, [S("div", Ir, [S("strong", null, [C(M(Ge.value) + " ", 1), w(N(oe), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: z(() => [...i[25] ||= [C("内容源语言", -1)]]),
					_: 1
				})]), i[26] ||= S("span", null, "只读原文", -1)]), S("textarea", {
					value: Ke.value.source,
					readonly: "",
					rows: Ke.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ke.value.label}`
				}, null, 8, Lr)]),
				S("div", Rr, [i[27] ||= S("strong", null, "目标语言", -1), S("span", null, M(P.value.fields.find((e) => e.key === I.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ke.value.translatable ? Ke.value.translations.length ? (k(), x("div", {
					key: 2,
					class: ce(["target-grid", { "is-body": I.value === "body_html" }])
				}, [(k(!0), x(_, null, fe(Ke.value.translations, (e) => (k(), x("div", {
					key: e.locale,
					class: ce(["target-field", { "is-focused": q.value === e.locale }]),
					"data-locale": e.locale
				}, [
					S("div", Hr, [S("label", { for: `translation-${I.value}-${e.locale}` }, [C(M(Qe(e.locale)?.native || e.locale) + " ", 1), S("small", null, M(e.locale), 1)], 8, Ur), e.status === "stale" ? (k(), x("span", Wr, "原文已更新")) : e.status === "ready" ? (k(), x("span", Gr, M(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : b("", !0)]),
					B(S("textarea", {
						id: `translation-${I.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => U.value[N(Xn)(I.value, e.locale)] = t,
						class: "translation-textarea",
						rows: I.value === "body_html" ? 10 : 2,
						maxlength: Ke.value.max_length,
						disabled: !Ne.value || !O.value?.space_enabled || Ie.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${Qe(e.locale)?.native || e.locale}翻译${I.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Kr), [[me, U.value[N(Xn)(I.value, e.locale)]]]),
					S("div", qr, M((U.value[N(Xn)(I.value, e.locale)] || "").length.toLocaleString()) + " / " + M(Ke.value.max_length.toLocaleString()), 1)
				], 10, Vr))), 128))], 2)) : (k(), x("div", Br, " 请先在“翻译配置”中启用目标语言。 ")) : (k(), x("div", zr, [w(N(g), {
					name: "info",
					size: 18
				}), i[28] ||= C("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : b("", !0)], 64)) : (k(), x("div", Jr, [w(N(ie), { description: K.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), K.value ? (k(), y(N(p), {
				key: 0,
				size: "sm",
				onClick: ct
			}, {
				default: z(() => [...i[29] ||= [C("重新加载", -1)]]),
				_: 1
			})) : b("", !0)]))], 8, kr)]),
			w(N(s), {
				modelValue: be.value,
				"onUpdate:modelValue": i[9] ||= (e) => be.value = e,
				actions: X,
				locales: Ue.value,
				onBusy: i[10] ||= (e) => xe.value = e,
				onSaved: ct
			}, null, 8, ["modelValue", "locales"]),
			w(N(u), {
				modelValue: Z.value,
				"onUpdate:modelValue": i[13] ||= (e) => Z.value = e,
				title: Se.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !Te.value
			}, {
				footer: z(() => [w(N(p), {
					size: "sm",
					disabled: Te.value,
					onClick: i[12] ||= (e) => Z.value = !1
				}, {
					default: z(() => [...i[31] ||= [C("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), w(N(p), {
					variant: "primary",
					size: "sm",
					loading: Te.value,
					disabled: !Ce.value.length,
					onClick: gt
				}, {
					default: z(() => [...i[32] ||= [C("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: z(() => [S("div", Yr, [
					S("p", null, M(Se.value === "field" ? `当前内容的「${Ke.value?.label}」` : `当前空间「${qe.value}」${R.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					w(N(o), { label: "目标语言" }, {
						default: z(() => [w(N(re), {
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
					w(N(n), { type: "warning" }, {
						default: z(() => [...i[30] ||= [C("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					we.value ? (k(), y(N(n), {
						key: 0,
						type: "error"
					}, {
						default: z(() => [C(M(we.value), 1)]),
						_: 1
					})) : b("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			w(N(u), {
				modelValue: Q.value,
				"onUpdate:modelValue": i[14] ||= (e) => Q.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: nt
			}, {
				footer: z(() => [w(N(p), {
					size: "sm",
					onClick: nt
				}, {
					default: z(() => [...i[33] ||= [C("继续编辑", -1)]]),
					_: 1
				}), w(N(p), {
					size: "sm",
					variant: "warning",
					onClick: tt
				}, {
					default: z(() => [...i[34] ||= [C("放弃修改并继续", -1)]]),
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
		}, r = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, i = j(!1), a = j(0), o = j([]), s = j(""), c = j(""), l = j(t.runtime.mode === "white_label" && !r), ee = j(!1), u = v(() => o.value.find((e) => e.site_id === s.value)), te = v(() => n[t.page]), d = v(() => t.runtime.hasPermission([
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
		R(s, () => {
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
		return ue(async () => {
			if (t.runtime.mode === "white_label" && !r) try {
				await p();
			} catch {
				ne.signal.aborted || (c.value = "加载站点失败，请刷新重试");
			} finally {
				l.value = !1;
			}
		}), le(() => {
			re = !1, oe.invalidate(), ne.abort();
		}), (t, n) => (k(), x("section", { class: ce(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!N(r) || i.value) ? (k(), x("header", Zr, [S("label", null, [n[1] ||= C("内容站点 ", -1), B(S("select", {
			"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
			disabled: l.value
		}, [(k(!0), x(_, null, fe(o.value, (e) => (k(), x("option", {
			key: e.site_id,
			value: e.site_id
		}, M(e.label), 9, $r))), 128))], 8, Qr), [[I, s.value]])]), n[2] ||= S("span", null, "各站点内容独立管理", -1)])) : b("", !0), c.value ? (k(), x("p", ei, M(c.value), 1)) : l.value ? (k(), x("p", ti, "正在加载站点…")) : e.runtime.mode === "white_label" && (!N(r) || i.value) && !u.value?.space_id ? (k(), x("div", ni, [S("p", null, M(u.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), u.value && d.value ? (k(), x("button", {
			key: 0,
			type: "button",
			disabled: ee.value,
			onClick: m
		}, "初始化空内容空间", 8, ri)) : b("", !0)])) : (k(), y(pe(te.value), { key: `${e.page}:${e.identityKey}:${N(r) ? a.value : u.value?.space_id ?? "platform"}` }))], 2));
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