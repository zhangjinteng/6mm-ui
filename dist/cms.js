import { Ai as e, Di as t, Fi as n, Gi as r, I as i, Ki as a, Ln as o, Oi as s, R as c, Rn as l, Ur as ee, Yi as u, ai as te, ga as d, ki as ne, qi as re, qr as ie, ur as ae, xa as oe, y as f, ya as p } from "./src-Dx9lujxp.js";
import { a as m, i as h, n as g } from "./Loading-DsPriS-4.js";
import { Fragment as se, computed as _, createBlock as v, createCommentVNode as y, createElementBlock as b, createElementVNode as x, createTextVNode as S, createVNode as C, defineComponent as w, inject as T, mergeModels as E, mergeProps as D, nextTick as O, normalizeClass as k, onBeforeUnmount as ce, onMounted as le, openBlock as A, provide as j, reactive as ue, ref as M, renderList as N, resolveDynamicComponent as de, toDisplayString as P, unref as F, useModel as I, vModelRadio as L, vModelSelect as R, vModelText as fe, vShow as z, watch as B, withCtx as V, withDirectives as H, withKeys as U, withModifiers as pe } from "vue";
//#region src/cms/runtime.ts
var W = Symbol("MmCms");
function G() {
	let e = T(W);
	if (!e) throw Error("CMS host adapter is missing");
	return e;
}
function me(e) {
	G().registerBeforeLeave?.(e);
}
//#endregion
//#region src/cms/site-transport.ts
function K(e, t, n) {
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
var q = ["aria-expanded", "aria-label"], J = {
	key: 1,
	class: "spacer",
	"aria-hidden": "true"
}, Y = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CategoryTreeName",
	props: {
		name: {},
		child: { type: Boolean },
		branch: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["toggle"],
	setup(e) {
		return (t, n) => (A(), b("div", { class: k(["category-name", { child: e.child }]) }, [e.branch ? (A(), b("button", {
			key: 0,
			type: "button",
			"aria-expanded": e.expanded,
			"aria-label": (e.expanded ? "收起" : "展开") + e.name,
			onClick: n[0] ||= pe((e) => t.$emit("toggle"), ["stop"])
		}, [C(F(g), {
			name: e.expanded ? "chevron-down" : "chevron-right",
			size: 14
		}, null, 8, ["name"])], 8, q)) : (A(), b("span", J)), x("span", null, P(e.name), 1)], 2));
	}
}), [["__scopeId", "data-v-dd16b37d"]]);
//#endregion
//#region src/cms/views/content/categoryTree.ts
async function he(e, t) {
	t.throwIfAborted();
	let n = await e();
	return t.throwIfAborted(), {
		rows: n.lists,
		total: n.count
	};
}
function X(e) {
	let t = M(/* @__PURE__ */ new Set()), n = _(() => {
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
function Z() {
	return G().mode === "white_label" ? [] : [{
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
function ge(e, t) {
	let n = G().mode === "platform", r = ue(n ? [{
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
		return B(() => t.value.cms_source_type, (e) => {
			e === "platform" && (t.value.cms_tenant_id = ""), r[1].disabled = e === "platform";
		}, {
			immediate: !0,
			flush: "sync"
		}), B([() => String(t.value.cms_source_type || ""), () => String(t.value.cms_tenant_id || "")], () => {
			l(t.value), ee(), O(() => {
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
var Q = /* @__PURE__ */ w({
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
		}, i = _(() => t.sourceType === "platform" ? t.platformLabel : t.sourceType ? n[t.sourceType] : "-"), a = _(() => t.sourceType ? r[t.sourceType] : "default");
		return (e, t) => (A(), v(F(oe), {
			effect: "soft",
			round: "",
			size: "sm",
			type: a.value
		}, {
			default: V(() => [S(P(i.value), 1)]),
			_: 1
		}, 8, ["type"]));
	}
});
//#endregion
//#region src/cms/api/content/news.ts
function _e() {
	let e = G().request, t = "/cms/news", n = (n, r = {}) => e.get({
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
var ve = ["aria-checked", "disabled"], ye = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (A(), b("button", {
			type: "button",
			role: "switch",
			class: k(["news-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "news-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, P(e.modelValue ? "已启用" : "已停用"), 1)], 10, ve));
	}
}), [["__scopeId", "data-v-8b527db1"]]), $ = { class: "news-categories" }, be = ["aria-busy"], xe = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Se = { class: "taxonomy-editor__field" }, Ce = { class: "taxonomy-editor__row" }, we = "分类", Te = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { newsError: t, deleteNews: r, getNewsMetadata: i, getNewsList: a, getNewsDetail: s, saveNews: c } = _e(), { hasPermission: ie } = G(), { formatDateTime: ae } = G(), f = (e) => ie([`cms_news_category:${e}`]), h = M(), se = M(), w = ge(i, (e) => {
			h.value = e;
		}), T = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Z(),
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
		], { proTableBindings: O, rows: k, reload: le, currentPage: j } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await he(() => a("categories", {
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
				].includes(i) && (de.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		})), { visibleRows: N, expanded: de, groups: I, allExpanded: L, toggle: R, toggleAll: fe } = X(k), z = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			sort_order: 10,
			is_enabled: !0
		}), B = ue(z()), H = M(!1), U = M(!1), W = M(!1), me = M(!1), K = M(!1), q = M(""), J = M(!1), ve = M(""), Te = M(!1), Ee = _(() => !f(B.id ? "edit" : "add")), De = _(() => W.value || me.value), Oe = "", ke;
		async function Ae(e) {
			ke?.abort(), ke = new AbortController();
			let n = ke;
			Object.assign(B, z(), { id: e || "" }), ve.value = "", K.value = !1, q.value = "", J.value = !1, H.value = !0, U.value = !0, Oe = JSON.stringify(B);
			try {
				if (se.value = await i(n.signal, { cms_source_type: "platform" }), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (se.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				Object.assign(B, {
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				}), Oe = JSON.stringify(B);
			} catch (e) {
				n.signal.aborted || (J.value = !0, ve.value = t(e));
			} finally {
				n.signal.aborted || (U.value = !1);
			}
		}
		function je() {
			return De.value ? !1 : !U.value && !J.value && JSON.stringify(B) !== Oe ? (Te.value = !0, !1) : (ke?.abort(), !0);
		}
		function Me() {
			De.value || (ke?.abort(), H.value = !1);
		}
		function Ne() {
			Te.value = !1, H.value = !1;
		}
		async function Pe() {
			if (!(Ee.value || De.value || U.value || J.value)) {
				if (!B.name.trim() || B.sort_order === null) {
					ve.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, ve.value = "";
				try {
					await c("categories", {
						name: B.name,
						parent_id: B.parent_id || null,
						sort_order: B.sort_order,
						is_enabled: B.is_enabled,
						id: B.id || void 0,
						row_version: B.id ? B.row_version : void 0
					}), H.value = !1, d.success("保存成功"), await Promise.all([le(), Re()]);
				} catch (e) {
					ve.value = t(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function Fe() {
			!B.id || !f("delete") || De.value || U.value || J.value || (q.value = "", K.value = !0);
		}
		async function Ie() {
			if (!(!K.value || !B.id || !f("delete") || De.value || U.value || J.value)) {
				me.value = !0, q.value = "";
				try {
					await r("categories", B.id, B.row_version), K.value = !1, H.value = !1, d.success("分类已删除"), await Promise.all([le(), Re()]);
				} catch (e) {
					q.value = t(e);
				} finally {
					me.value = !1;
				}
			}
		}
		let Le = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== B.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Re = w.loadMetadata;
		return ce(() => {
			ke?.abort();
		}), (e, t) => (A(), b("div", $, [
			C(F(ee), D(F(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${we}管理`,
				data: F(N)
			}), {
				"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": V(() => [f("add") ? (A(), v(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => Ae()
				}, {
					icon: V(() => [C(F(g), {
						name: "plus",
						size: 14
					})]),
					default: V(() => [S("新增" + P(we))]),
					_: 1
				})) : y("", !0), C(F(p), {
					size: "sm",
					disabled: !F(I).children.size,
					onClick: F(fe)
				}, {
					icon: V(() => [C(F(g), {
						name: F(L) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: V(() => [S(" " + P(F(L) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": V(({ row: e }) => [C(Y, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(I).children.has(e.id),
					expanded: F(de).has(e.id),
					onToggle: (t) => F(R)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": V(({ row: e }) => [C(F(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${we}` : `${we}详情`,
					"aria-label": `编辑${we}`,
					onClick: (t) => Ae(e.id)
				}, {
					default: V(() => [C(F(g), {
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
			C(F(u), {
				modelValue: H.value,
				"onUpdate:modelValue": t[5] ||= (e) => H.value = e,
				title: `${B.id ? "编辑" : "新增"}新闻${we}`,
				width: "680px",
				subtitle: "新闻分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": je
			}, {
				footer: V(() => [
					B.id && f("delete") ? (A(), v(F(p), {
						key: 0,
						variant: "danger",
						disabled: U.value || J.value || De.value,
						onClick: Fe
					}, {
						icon: V(() => [C(F(g), {
							name: "trash-2",
							size: 14
						})]),
						default: V(() => [t[11] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						disabled: De.value,
						onClick: Me
					}, {
						default: V(() => [...t[12] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					Ee.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || J.value || me.value,
						onClick: Pe
					}, {
						default: V(() => [S("保存" + P(we))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: V(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (A(), b("div", xe, [C(F(g), {
						name: "loader-circle",
						class: "news-spin",
						size: 24
					}), x("span", null, "正在读取" + P(we) + "...")])) : y("", !0),
					ve.value ? (A(), v(F(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: ve.value
					}, null, 8, ["description"])) : y("", !0),
					!U.value && !J.value ? (A(), v(F(l), {
						key: 2,
						model: B,
						"label-position": "top",
						onSubmit: pe(Pe, ["prevent"])
					}, {
						default: V(() => [
							B.id ? (A(), v(F(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: V(() => [C(F(m), {
									"model-value": B.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(F(o), {
								label: `${we}名称`,
								required: ""
							}, {
								default: V(() => [C(F(m), {
									modelValue: B.name,
									"onUpdate:modelValue": t[1] ||= (e) => B.name = e,
									maxlength: 120,
									disabled: Ee.value || De.value,
									"aria-label": `${we}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(F(o), { label: "父分类" }, {
								default: V(() => [x("div", Se, [C(F(re), {
									modelValue: B.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => B.parent_id = e,
									options: Le.value,
									disabled: Ee.value || De.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[10] ||= x("p", { class: "news-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类新闻。 ", -1)])]),
								_: 1
							}),
							x("div", Ce, [C(F(o), {
								label: "前端排序",
								required: ""
							}, {
								default: V(() => [C(F(ne), {
									modelValue: B.sort_order,
									"onUpdate:modelValue": t[3] ||= (e) => B.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: Ee.value || De.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(F(o), { label: "启用状态" }, {
								default: V(() => [C(ye, {
									modelValue: B.is_enabled,
									"onUpdate:modelValue": t[4] ||= (e) => B.is_enabled = e,
									disabled: Ee.value || De.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, be)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(F(u), {
				modelValue: K.value,
				"onUpdate:modelValue": t[7] ||= (e) => K.value = e,
				title: "删除新闻分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !me.value
			}, {
				footer: V(() => [C(F(p), {
					disabled: me.value,
					onClick: t[6] ||= (e) => K.value = !1
				}, {
					default: V(() => [...t[13] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "danger",
					loading: me.value,
					onClick: Ie
				}, {
					default: V(() => [...t[14] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [x("p", null, "确认删除分类“" + P(B.name) + "”？有关联新闻或子分类的分类无法删除。", 1), q.value ? (A(), v(F(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: q.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(F(u), {
				modelValue: Te.value,
				"onUpdate:modelValue": t[9] ||= (e) => Te.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: t[8] ||= (e) => Te.value = !1 }, {
					default: V(() => [...t[15] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: Ne
				}, {
					default: V(() => [...t[16] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-9efdb740"]]), Ee = {
	news: "新闻",
	help: "文章",
	announcement: "公告"
}, De = [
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
function Oe(e, t, n, r, i = Date.now()) {
	let a = {}, o = Ee[n];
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
function ke(e, t) {
	let n = {}, r = [], i = Ee[t], a = {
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
			let i = De.includes(s) ? s : e === t ? a[o] : void 0;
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
function Ae(e, t, n, r) {
	let i = M(), a = M(), o = M(null), s = M(Date.now()), c = ue({}), l = M(""), ee = Object.fromEntries(De.map((e) => [e, {
		required: e === "title" || e === "category_id",
		trigger: "submit"
	}])), u = _(() => o.value ? Oe(e, t(), n, o.value === "draft" ? "draft" : e.scheduled_local ? "scheduled" : "published", s.value) : {}), te = _(() => ({
		...c,
		...u.value
	})), d = _(() => Object.keys(te.value).length);
	for (let t of De) B(() => e[t], () => {
		delete c[t], l.value = "", s.value = Date.now();
	}, { deep: !0 });
	function ne() {
		te.value.seo_description && a.value?.focus();
	}
	async function re() {
		await O();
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
		for (let e of De) delete c[e];
		return d.value ? (await re(), !1) : !0;
	}
	function ae(e) {
		let t = ke(e, n);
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
var je = ["aria-busy"], Me = { class: "article-editor__header" }, Ne = { class: "article-editor__heading" }, Pe = { class: "article-editor__commands" }, Fe = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Ie = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Le = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Re = {
	key: 1,
	class: "article-editor__failure"
}, ze = {
	key: 0,
	class: "article-editor__error"
}, Be = { class: "article-editor__body" }, Ve = { class: "article-editor__settings" }, He = { class: "article-editor__content" }, Ue = ["aria-invalid", "disabled"], We = ["aria-invalid", "disabled"], Ge = {
	class: "news-delete-dialog__icon",
	"aria-hidden": "true"
}, Ke = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { newsError: a, newsCategoryLabel: s, deleteNews: c, getNewsDetail: ee, getNewsMetadata: te, saveNews: ie, uploadNewsCover: ae } = _e(), { hasPermission: oe } = G(), f = t, h = r, w = M(!0), T = M(!1), E = M(!1), D = M(""), O = M(!1), k = M(!1), j = M(!1), N = M(!1), de = M(G().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = M(!1), z = _(() => oe(["cms_news:publish"])), B = _(() => !oe([`cms_news:${f.articleId ? "edit" : "add"}`]) || !z.value && L.value !== "draft"), U = _(() => oe(["cms_news:delete"]) && (z.value || L.value === "draft"));
		async function W() {
			if (!(!U.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await c("articles", q.id, q.row_version), we = JSON.stringify(q), d.success("新闻已删除"), h("saved");
				} catch (e) {
					D.value = a(e), N.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let K = _(() => B.value || T.value), q = ue({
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
		}), { editorRoot: J, seoInput: Y, fieldRules: he, fieldErrors: X, pendingCount: Z, saveError: ge, validateSave: Q, setSaveFailure: ve, focusFirstError: $, focusSeoError: be } = Ae(q, () => I.value?.categories || [], "news", O), xe = _(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Se = _(() => I.value?.categories.find((e) => e.id === q.category_id && e.parent_id == null)), Ce = _({
			get: () => Se.value ? "" : q.category_id,
			set: (e) => {
				q.category_id = e;
			}
		}), we = "", Te;
		function Ee(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function De() {
			Te?.abort(), Te = new AbortController();
			let e = Te;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (I.value = await te(e.signal, { cms_source_type: "platform" }), f.articleId) {
					let t = await ee("articles", f.articleId, e.signal);
					if (I.value = await te(e.signal, { space_id: String(t.space_id) }), de.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					q.scheduled_local = t.publish_status === "scheduled" ? Ee(t.scheduled_at) : "", L.value = t.publish_status;
				}
				we = JSON.stringify(q);
			} catch (t) {
				e.signal.aborted || (D.value = a(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Oe = () => !w.value && !E.value && we !== JSON.stringify(q);
		function ke() {
			Oe() ? k.value = !0 : h("close");
		}
		function Ke() {
			L.value === "draft" ? Je("draft") : j.value = !0;
		}
		function qe() {
			j.value = !1, Je("draft");
		}
		async function Je(e) {
			if (K.value || w.value || E.value || R.value || (D.value = "", !await Q(e))) return;
			let t = q.scheduled_local ? new Date(q.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ie("articles", {
					...q,
					id: q.id || void 0,
					row_version: q.id ? q.row_version : void 0,
					category_id: q.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), we = JSON.stringify(q), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "新闻已发布"), h("saved");
			} catch (e) {
				ve(e);
			} finally {
				T.value = !1;
			}
			Z.value && await $();
		}
		function Ye(e) {
			D.value = a(e);
		}
		let Xe = (e) => {
			Oe() && (e.preventDefault(), e.returnValue = "");
		};
		return me(() => !T.value && !R.value && (!Oe() || window.confirm("新闻有未保存的修改，确定离开？"))), le(() => {
			De(), window.addEventListener("beforeunload", Xe);
		}), ce(() => {
			Te?.abort(), window.removeEventListener("beforeunload", Xe);
		}), (r, a) => (A(), b("section", {
			ref_key: "editorRoot",
			ref: J,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", Me, [
				C(F(p), {
					"icon-only": "",
					title: "返回新闻列表",
					"aria-label": "返回新闻列表",
					disabled: T.value || R.value,
					onClick: ke
				}, {
					default: V(() => [C(F(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", Ne, [x("h2", null, P(t.articleId ? "编辑新闻" : "新增新闻"), 1), x("span", null, P(I.value?.source_locale || "zh-CN") + " · " + P(de.value), 1)]),
				x("div", Pe, [
					t.articleId && U.value ? (A(), v(F(p), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value || R.value,
						onClick: a[0] ||= (e) => N.value = !0
					}, {
						default: V(() => [...a[28] ||= [S("删除新闻", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => O.value = !0
					}, {
						icon: V(() => [C(F(g), {
							name: "search",
							size: 14
						})]),
						default: V(() => [a[29] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || R.value,
						onClick: Ke
					}, {
						icon: V(() => [C(F(g), {
							name: "save",
							size: 14
						})]),
						default: V(() => [a[30] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(ge) ? (A(), b("span", Fe, P(F(ge)), 1)) : y("", !0),
					!B.value && F(Z) ? (A(), b("span", Ie, "还有 " + P(F(Z)) + " 项待完善", 1)) : y("", !0),
					!B.value && z.value ? (A(), v(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || R.value,
						loading: T.value,
						onClick: a[2] ||= (e) => Je(q.scheduled_local ? "scheduled" : "published")
					}, {
						icon: V(() => [C(F(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: V(() => [S(P(q.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (A(), b("div", Le, [C(F(g), {
				name: "loader-circle",
				class: "news-spin",
				size: 28
			}), a[31] ||= x("span", null, "正在读取新闻资料...", -1)])) : E.value ? (A(), b("div", Re, [C(F(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(F(p), { onClick: De }, {
				default: V(() => [...a[32] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (A(), b(se, { key: 2 }, [D.value ? (A(), b("div", ze, [C(F(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Be, [x("aside", Ve, [C(F(l), {
				model: q,
				rules: F(he),
				"label-position": "top",
				onSubmit: a[12] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "新闻分类",
						prop: "category_id",
						error: F(X).category_id,
						required: ""
					}, {
						default: V(() => [C(F(re), {
							modelValue: Ce.value,
							"onUpdate:modelValue": a[3] ||= (e) => Ce.value = e,
							options: xe.value,
							placeholder: Se.value ? "原分类：" + Se.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: K.value,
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
					C(F(o), {
						label: "新闻封面",
						prop: "cover_url",
						error: F(X).cover_url
					}, {
						default: V(() => [C(e, {
							modelValue: q.cover_url,
							"onUpdate:modelValue": a[4] ||= (e) => q.cover_url = e,
							label: "新闻封面",
							disabled: K.value,
							upload: F(ae),
							onBusyChange: a[5] ||= (e) => R.value = e,
							onStart: a[6] ||= (e) => D.value = "",
							onError: Ye
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "内容来源",
						prop: "content_source",
						error: F(X).content_source
					}, {
						default: V(() => [C(F(m), {
							modelValue: q.content_source,
							"onUpdate:modelValue": a[7] ||= (e) => q.content_source = e,
							maxlength: 160,
							disabled: K.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "作者署名",
						prop: "author_name",
						error: F(X).author_name
					}, {
						default: V(() => [C(F(m), {
							modelValue: q.author_name,
							"onUpdate:modelValue": a[8] ||= (e) => q.author_name = e,
							maxlength: 120,
							disabled: K.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "前端排序",
						prop: "sort_order",
						error: F(X).sort_order
					}, {
						default: V(() => [C(F(ne), {
							modelValue: q.sort_order,
							"onUpdate:modelValue": a[9] ||= (e) => q.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: K.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[34] ||= x("h3", null, "发布设置", -1),
					C(F(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(X).is_enabled
					}, {
						default: V(() => [C(ye, {
							modelValue: q.is_enabled,
							"onUpdate:modelValue": a[10] ||= (e) => q.is_enabled = e,
							disabled: K.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(X).scheduled_local
					}, {
						default: V(() => [C(F(m), {
							modelValue: q.scheduled_local,
							"onUpdate:modelValue": a[11] ||= (e) => q.scheduled_local = e,
							type: "datetime-local",
							disabled: K.value || !z.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[35] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", He, [C(F(l), {
				model: q,
				rules: F(he),
				"label-position": "top",
				onSubmit: a[16] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "标题",
						prop: "title",
						error: F(X).title,
						required: ""
					}, {
						default: V(() => [C(F(m), {
							modelValue: q.title,
							"onUpdate:modelValue": a[13] ||= (e) => q.title = e,
							maxlength: 255,
							disabled: K.value,
							placeholder: "输入新闻标题",
							"aria-label": "新闻标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "摘要",
						prop: "summary",
						error: F(X).summary
					}, {
						default: V(() => [H(x("textarea", {
							"onUpdate:modelValue": a[14] ||= (e) => q.summary = e,
							"aria-invalid": !!F(X).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: K.value,
							"aria-label": "新闻摘要"
						}, null, 8, Ue), [[fe, q.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "正文",
						prop: "body_html",
						error: F(X).body_html
					}, {
						default: V(() => [C(F(i), {
							modelValue: q.body_html,
							"onUpdate:modelValue": a[15] ||= (e) => q.body_html = e,
							readonly: B.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "新闻正文"
						}, {
							"image-upload": V(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: F(ae),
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
			C(F(u), {
				modelValue: O.value,
				"onUpdate:modelValue": a[20] ||= (e) => O.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: V(() => [C(F(p), {
					variant: "primary",
					onClick: a[19] ||= (e) => O.value = !1
				}, {
					default: V(() => [...a[36] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: V(() => [C(F(l), {
					model: q,
					rules: F(he),
					"label-position": "top",
					onSubmit: a[18] ||= pe(() => {}, ["prevent"])
				}, {
					default: V(() => [C(F(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(X).seo_description
					}, {
						default: V(() => [H(x("textarea", {
							ref_key: "seoInput",
							ref: Y,
							"onUpdate:modelValue": a[17] ||= (e) => q.seo_description = e,
							"aria-invalid": !!F(X).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: K.value,
							"aria-label": "SEO 描述"
						}, null, 8, We), [[fe, q.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": a[22] ||= (e) => N.value = e,
				title: "确认删除",
				subtitle: `操作对象：${q.title || "未命名新闻"}`,
				width: "460px",
				"panel-class": "news-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": V(() => [x("span", Ge, [C(F(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: V(() => [C(F(p), {
					disabled: T.value,
					onClick: a[21] ||= (e) => N.value = !1
				}, {
					default: V(() => [...a[37] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "warning",
					loading: T.value,
					onClick: W
				}, {
					default: V(() => [...a[38] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [C(F(n), {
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
			C(F(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[25] ||= (e) => k.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[23] ||= (e) => k.value = !1 }, {
					default: V(() => [...a[39] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: a[24] ||= (e) => h("close")
				}, {
					default: V(() => [...a[40] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[27] ||= (e) => j.value = e,
				title: "将新闻转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[26] ||= (e) => j.value = !1 }, {
					default: V(() => [...a[41] ||= [S("取消", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: qe
				}, {
					default: V(() => [...a[42] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, je));
	}
}), [["__scopeId", "data-v-33394e7e"]]), qe = { class: "news-articles" }, Je = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { newsPublishStates: t, newsCategoryLabel: n, getNewsList: r, getNewsMetadata: i } = _e(), { hasPermission: a } = G(), { formatDateTime: o } = G(), s = M(!1), c = M(), l = (e) => a([`cms_news:${e}`]), u = M(), d = ge(i, (e) => {
			u.value = e;
		}), ne = [
			...Z(),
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
		return (e, n) => (A(), b("div", qe, [s.value ? (A(), v(Ke, {
			key: 0,
			"article-id": c.value,
			onClose: n[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : y("", !0), H(C(F(ee), D(F(ie), {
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
			"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": V(() => [l("add") ? (A(), v(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: n[1] ||= (e) => m()
			}, {
				icon: V(() => [C(F(g), {
					name: "plus",
					size: 14
				})]),
				default: V(() => [n[2] ||= S("新增新闻", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: V(() => [S(P(F(t).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": V(({ row: e }) => [S(P(F(o)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": V(({ row: e }) => [C(F(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑新闻" : "新闻详情",
				"aria-label": l("edit") ? "编辑新闻" : "新闻详情",
				onClick: (t) => m(e.id)
			}, {
				default: V(() => [C(F(g), {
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
		}, 16), [[z, !s.value]])]));
	}
}), [["__scopeId", "data-v-8976149c"]]);
//#endregion
//#region src/cms/api/content/academy.ts
function Ye() {
	let e = G().request, t = "/cms/academy";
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
var Xe = ["aria-busy"], Ze = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Qe = { class: "taxonomy-editor__row" }, $e = "分类", et = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CategoryTable",
	setup(e) {
		let { hasPermission: t } = G(), { formatDateTime: r } = G(), { academyDifficulties: i, academyError: a, getAcademyList: s, getAcademyMetadata: c, getAcademyDetail: re, saveAcademy: ie, deleteAcademyCategory: f } = Ye(), h = (e) => t([`cms_academy_category:${e}`]), w = ge(c), T = [
			...Z(),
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
		], { proTableBindings: O, reload: k, currentPage: le, pageSize: j, total: N } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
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
		})), de = () => ({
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
		}), I = ue(de()), L = M(!1), R = M(!1), fe = M(!1), z = M(!1), B = M(!1), H = M(""), U = M(!1), W = M(""), me = M(!1), K = _(() => !h(I.id ? "edit" : "add")), q = _(() => fe.value || z.value), J = "", Y;
		async function he(e) {
			Y?.abort(), Y = new AbortController();
			let t = Y;
			if (Object.assign(I, de(), { id: e || "" }), W.value = "", B.value = !1, H.value = "", U.value = !1, L.value = !0, R.value = !!e, J = JSON.stringify(I), e) try {
				let n = await re("categories", e, t.signal);
				if (t.signal.aborted) return;
				Object.assign(I, {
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
				}), J = JSON.stringify(I);
			} catch (e) {
				t.signal.aborted || (U.value = !0, W.value = a(e));
			} finally {
				t.signal.aborted || (R.value = !1);
			}
		}
		function X() {
			return q.value ? !1 : !R.value && !U.value && JSON.stringify(I) !== J ? (me.value = !0, !1) : (Y?.abort(), !0);
		}
		function _e() {
			q.value || (Y?.abort(), L.value = !1);
		}
		function ve() {
			me.value = !1, L.value = !1;
		}
		async function ye() {
			if (!(K.value || q.value || R.value || U.value)) {
				if (!I.name.trim() || I.sort_order === null) {
					W.value = "请填写名称和排序";
					return;
				}
				fe.value = !0, W.value = "";
				try {
					await ie("categories", {
						...I,
						id: I.id || void 0,
						row_version: I.id ? I.row_version : void 0
					}), L.value = !1, d.success("保存成功"), await k();
				} catch (e) {
					W.value = a(e);
				} finally {
					fe.value = !1;
				}
			}
		}
		function $() {
			!I.id || !h("delete") || q.value || R.value || U.value || (H.value = "", B.value = !0);
		}
		async function be() {
			if (!(!B.value || !I.id || !h("delete") || q.value || R.value || U.value)) {
				z.value = !0, H.value = "";
				try {
					await f({
						id: I.id,
						row_version: I.row_version
					}), B.value = !1, L.value = !1, d.success("分类已删除"), await k(), le.value = Math.min(le.value, Math.max(1, Math.ceil(N.value / j.value)));
				} catch (e) {
					H.value = a(e);
				} finally {
					z.value = !1;
				}
			}
		}
		return ce(() => Y?.abort()), (e, t) => (A(), b(se, null, [
			C(F(ee), D(F(O), {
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
				"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": V(() => [h("add") ? (A(), v(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => he()
				}, {
					icon: V(() => [C(F(g), {
						name: "plus",
						size: 14
					})]),
					default: V(() => [S("新增" + P($e))]),
					_: 1
				})) : y("", !0)]),
				"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": V(({ row: e }) => [C(F(p), {
					size: "sm",
					"icon-only": "",
					title: h("edit") ? `编辑${$e}` : `${$e}详情`,
					"aria-label": `编辑${$e}`,
					onClick: (t) => he(e.id)
				}, {
					default: V(() => [C(F(g), {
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
			C(F(u), {
				modelValue: L.value,
				"onUpdate:modelValue": t[4] ||= (e) => L.value = e,
				title: `${I.id ? "编辑" : "新增"}课程${$e}`,
				width: "620px",
				"close-on-click-modal": !1,
				"before-close": X
			}, {
				footer: V(() => [
					I.id && h("delete") ? (A(), v(F(p), {
						key: 0,
						variant: "danger",
						disabled: R.value || U.value || q.value,
						onClick: $
					}, {
						icon: V(() => [C(F(g), {
							name: "trash-2",
							size: 14
						})]),
						default: V(() => [t[9] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						disabled: q.value,
						onClick: _e
					}, {
						default: V(() => [...t[10] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					K.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						variant: "primary",
						loading: fe.value,
						disabled: R.value || U.value || z.value,
						onClick: ye
					}, {
						default: V(() => [S("保存" + P($e))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: V(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": R.value
				}, [
					R.value ? (A(), b("div", Ze, [C(F(g), {
						name: "loader-circle",
						class: "academy-spin",
						size: 24
					}), x("span", null, "正在读取" + P($e) + "...")])) : y("", !0),
					W.value ? (A(), v(F(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: W.value
					}, null, 8, ["description"])) : y("", !0),
					!R.value && !U.value ? (A(), v(F(l), {
						key: 2,
						model: I,
						"label-position": "top",
						onSubmit: pe(ye, ["prevent"])
					}, {
						default: V(() => [C(F(o), {
							label: `${$e}名称`,
							required: ""
						}, {
							default: V(() => [C(F(m), {
								modelValue: I.name,
								"onUpdate:modelValue": t[1] ||= (e) => I.name = e,
								maxlength: 120,
								disabled: K.value || q.value,
								"aria-label": `${$e}名称`
							}, null, 8, [
								"modelValue",
								"disabled",
								"aria-label"
							])]),
							_: 1
						}, 8, ["label"]), x("div", Qe, [C(F(o), {
							label: "前端排序",
							required: ""
						}, {
							default: V(() => [C(F(ne), {
								modelValue: I.sort_order,
								"onUpdate:modelValue": t[2] ||= (e) => I.sort_order = e,
								min: 0,
								max: 2147483647,
								precision: 0,
								disabled: K.value || q.value,
								"aria-label": "前端排序"
							}, null, 8, ["modelValue", "disabled"])]),
							_: 1
						}), C(F(o), { label: "启用状态" }, {
							default: V(() => [C(F(ae), {
								modelValue: I.is_enabled,
								"onUpdate:modelValue": t[3] ||= (e) => I.is_enabled = e,
								disabled: K.value || q.value,
								label: "已启用",
								"aria-label": "启用状态"
							}, null, 8, ["modelValue", "disabled"])]),
							_: 1
						})])]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, Xe)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(F(u), {
				modelValue: B.value,
				"onUpdate:modelValue": t[6] ||= (e) => B.value = e,
				title: "删除课程分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !z.value
			}, {
				footer: V(() => [C(F(p), {
					disabled: z.value,
					onClick: t[5] ||= (e) => B.value = !1
				}, {
					default: V(() => [...t[11] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "danger",
					loading: z.value,
					onClick: be
				}, {
					default: V(() => [...t[12] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [x("p", null, "确认删除分类“" + P(I.name) + "”？有关联课程的分类无法删除。", 1), H.value ? (A(), v(F(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: H.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(F(u), {
				modelValue: me.value,
				"onUpdate:modelValue": t[8] ||= (e) => me.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: t[7] ||= (e) => me.value = !1 }, {
					default: V(() => [...t[13] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: ve
				}, {
					default: V(() => [...t[14] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 64));
	}
}), [["__scopeId", "data-v-e36abb56"]]), tt = { class: "academy-categories" }, nt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		return (e, t) => (A(), b("div", tt, [C(et)]));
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
	class: "course-editor__loading",
	role: "status"
}, _t = {
	key: 1,
	class: "course-editor__failure"
}, vt = {
	key: 2,
	class: "course-editor__body"
}, yt = { class: "course-editor__settings" }, bt = { class: "course-editor__content" }, xt = ["disabled", "aria-invalid"], St = ["disabled", "aria-invalid"], Ct = {
	class: "course-delete-dialog__icon",
	"aria-hidden": "true"
}, wt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "CourseEditor",
	props: { courseId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = G(), { academyDifficulties: s, academyError: c, deleteAcademyCourse: ee, getAcademyDetail: te, getAcademyMetadata: ie, saveAcademy: oe, uploadAcademyCover: f } = Ye(), h = t, se = r, w = M(!0), T = M(!1), E = M(!1), D = M(""), k = M(!1), j = M(!1), N = M(!1), de = M(G().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = M(!1), z = M(!1), U = M(""), W = _(() => a(["cms_academy:publish"])), K = _(() => !!h.courseId && a(["cms_academy:delete"]) && (W.value || L.value === "draft")), q = _(() => !a([`cms_academy:${h.courseId ? "edit" : "add"}`]) || !W.value && L.value !== "draft"), J = _(() => q.value || T.value), Y = ue({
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
		}), he = M(), X = M(), Z = M(null), ge = M(Date.now()), Q = ue({}), _e = M(""), ve = Object.fromEntries(rt.map((e) => [e, {
			required: e === "title" || e === "category_ids",
			trigger: "submit"
		}])), ye = _(() => Z.value ? ot(Y, I.value?.categories || [], Z.value === "draft" ? "draft" : Y.scheduled_local ? "scheduled" : "published", ge.value) : {}), $ = _(() => ({
			...Q,
			...ye.value
		})), be = _(() => Object.keys($.value).length);
		for (let e of rt) B(() => Y[e], () => {
			delete Q[e], _e.value = "", ge.value = Date.now();
		}, { deep: !0 });
		function xe() {
			$.value.seo_description && X.value?.focus();
		}
		async function Se() {
			await O();
			let e = [...he.value?.querySelectorAll("[data-prop]") || []].find((e) => $.value[e.dataset.prop]);
			if (!e && $.value.seo_description) {
				k.value ? xe() : k.value = !0;
				return;
			}
			e && (e.scrollIntoView({
				block: "center",
				behavior: "auto"
			}), (e.querySelector("[contenteditable=\"true\"], [role=\"combobox\"]:not([aria-disabled=\"true\"])") || e.querySelector("input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"))?.focus({ preventScroll: !0 }));
		}
		let Ce = _(() => (I.value?.categories || []).map((e) => ({
			label: e.name + (e.is_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.is_enabled
		}))), we = "", Te;
		function Ee(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function De() {
			Te?.abort(), Te = new AbortController();
			let e = Te;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (I.value = await ie(e.signal, { cms_source_type: "platform" }), h.courseId) {
					let t = await te("courses", h.courseId, e.signal);
					if (I.value = await ie(e.signal, { space_id: String(t.space_id) }), de.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					Y.scheduled_local = t.publish_status === "scheduled" ? Ee(t.scheduled_at) : "", L.value = t.publish_status;
				}
				we = JSON.stringify(Y);
			} catch (t) {
				e.signal.aborted || (D.value = c(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Oe = () => !w.value && !E.value && we !== JSON.stringify(Y);
		function ke() {
			Oe() ? j.value = !0 : se("close");
		}
		function Ae() {
			L.value === "draft" ? Me("draft") : N.value = !0;
		}
		function je() {
			N.value = !1, Me("draft");
		}
		async function Me(e) {
			if (J.value || w.value || E.value || R.value) return;
			Z.value = e === "draft" ? "draft" : "publish", ge.value = Date.now(), _e.value = "";
			for (let e of rt) delete Q[e];
			if (be.value) {
				await Se();
				return;
			}
			let t = Y.scheduled_local ? new Date(Y.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await oe("courses", {
					...Y,
					id: Y.id || void 0,
					row_version: Y.id ? Y.row_version : void 0,
					difficulty_level: Y.difficulty_level || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), we = JSON.stringify(Y), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "课程已发布"), se("saved");
			} catch (e) {
				let t = ct(e);
				Object.assign(Q, t.fields), _e.value = t.general;
			} finally {
				T.value = !1;
			}
			be.value && await Se();
		}
		function Ne() {
			U.value = "", z.value = !0;
		}
		async function Pe() {
			if (!(!K.value || w.value || E.value || T.value || R.value)) {
				T.value = !0, U.value = "";
				try {
					await ee({
						id: Y.id,
						row_version: Y.row_version
					}), we = JSON.stringify(Y), z.value = !1, d.success("课程已删除"), se("saved");
				} catch (e) {
					U.value = c(e);
				} finally {
					T.value = !1;
				}
			}
		}
		function Fe(e) {
			Q.cover_url = c(e);
		}
		function Ie() {
			delete Q.cover_url;
		}
		let Le = (e) => {
			Oe() && (e.preventDefault(), e.returnValue = "");
		};
		return me(() => !T.value && !R.value && (!Oe() || window.confirm("课程有未保存的修改，确定离开？"))), le(() => {
			De(), window.addEventListener("beforeunload", Le);
		}), ce(() => {
			Te?.abort(), window.removeEventListener("beforeunload", Le);
		}), (r, a) => (A(), b("section", {
			ref_key: "editorRoot",
			ref: he,
			class: "course-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", ut, [
				C(F(p), {
					"icon-only": "",
					title: "返回课程列表",
					"aria-label": "返回课程列表",
					disabled: T.value || R.value,
					onClick: ke
				}, {
					default: V(() => [C(F(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", dt, [x("h2", null, P(t.courseId ? "编辑课程" : "新增课程"), 1), x("span", null, P(I.value?.source_locale || "zh-CN") + " · " + P(de.value), 1)]),
				x("div", ft, [
					K.value ? (A(), v(F(p), {
						key: 0,
						variant: "danger",
						size: "sm",
						disabled: w.value || E.value || T.value || R.value,
						onClick: Ne
					}, {
						default: V(() => [...a[26] ||= [S("删除课程", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[0] ||= (e) => k.value = !0
					}, {
						icon: V(() => [C(F(g), {
							name: "search",
							size: 14
						})]),
						default: V(() => [a[27] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					q.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value || R.value,
						onClick: Ae
					}, {
						icon: V(() => [C(F(g), {
							name: "save",
							size: 14
						})]),
						default: V(() => [a[28] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					_e.value ? (A(), b("span", pt, P(_e.value), 1)) : y("", !0),
					q.value ? y("", !0) : (A(), b("div", mt, [be.value ? (A(), b("span", ht, "还有 " + P(be.value) + " 项待完善", 1)) : y("", !0), W.value ? (A(), v(F(p), {
						key: 1,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value || R.value,
						loading: T.value,
						onClick: a[1] ||= (e) => Me(Y.scheduled_local ? "scheduled" : "published")
					}, {
						icon: V(() => [C(F(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: V(() => [S(P(Y.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)]))
				])
			]),
			w.value ? (A(), b("div", gt, [C(F(g), {
				name: "loader-circle",
				class: "academy-spin",
				size: 28
			}), a[29] ||= x("span", null, "正在读取课程资料...", -1)])) : E.value ? (A(), b("div", _t, [C(F(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(F(p), { onClick: De }, {
				default: V(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (A(), b("div", vt, [x("aside", yt, [C(F(l), {
				model: Y,
				rules: F(ve),
				"label-position": "top",
				onSubmit: a[10] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "课程分类",
						prop: "category_ids",
						error: $.value.category_ids,
						required: ""
					}, {
						default: V(() => [C(F(re), {
							modelValue: Y.category_ids,
							"onUpdate:modelValue": a[2] ||= (e) => Y.category_ids = e,
							options: Ce.value,
							multiple: "",
							filterable: "",
							clearable: "",
							disabled: J.value,
							"aria-label": "课程分类"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					a[32] ||= x("h3", null, "课程设置", -1),
					C(F(o), {
						class: "course-editor__cover",
						label: "课程封面",
						prop: "cover_url",
						error: $.value.cover_url
					}, {
						default: V(() => [C(e, {
							modelValue: Y.cover_url,
							"onUpdate:modelValue": a[3] ||= (e) => Y.cover_url = e,
							label: "课程封面",
							disabled: J.value,
							upload: F(f),
							onBusyChange: a[4] ||= (e) => R.value = e,
							onStart: a[5] ||= (e) => D.value = "",
							onError: Fe,
							onSuccess: Ie
						}, null, 8, [
							"modelValue",
							"disabled",
							"upload"
						]), a[31] ||= x("small", { class: "course-editor__cover-hint" }, "照片尺寸为864px*432px", -1)]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "课程难度",
						prop: "difficulty_level",
						error: $.value.difficulty_level
					}, {
						default: V(() => [C(F(re), {
							modelValue: Y.difficulty_level,
							"onUpdate:modelValue": a[6] ||= (e) => Y.difficulty_level = e,
							options: F(s),
							disabled: J.value,
							"aria-label": "课程难度"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "前端排序",
						prop: "sort_order",
						error: $.value.sort_order
					}, {
						default: V(() => [C(F(ne), {
							modelValue: Y.sort_order,
							"onUpdate:modelValue": a[7] ||= (e) => Y.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: J.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("h3", null, "发布设置", -1),
					C(F(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: $.value.is_enabled
					}, {
						default: V(() => [C(F(ae), {
							modelValue: Y.is_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => Y.is_enabled = e,
							disabled: J.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "计划发布时间",
						prop: "scheduled_local",
						error: $.value.scheduled_local
					}, {
						default: V(() => [C(F(m), {
							modelValue: Y.scheduled_local,
							"onUpdate:modelValue": a[9] ||= (e) => Y.scheduled_local = e,
							type: "datetime-local",
							disabled: J.value || !W.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"])
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", bt, [C(F(l), {
				model: Y,
				rules: F(ve),
				"label-position": "top",
				onSubmit: a[14] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "标题",
						prop: "title",
						error: $.value.title,
						required: ""
					}, {
						default: V(() => [C(F(m), {
							modelValue: Y.title,
							"onUpdate:modelValue": a[11] ||= (e) => Y.title = e,
							maxlength: 255,
							disabled: J.value,
							placeholder: "输入课程标题",
							"aria-label": "课程标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "摘要",
						prop: "summary",
						error: $.value.summary
					}, {
						default: V(() => [H(x("textarea", {
							"onUpdate:modelValue": a[12] ||= (e) => Y.summary = e,
							class: "course-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: J.value,
							"aria-invalid": !!$.value.summary,
							"aria-label": "课程摘要"
						}, null, 8, xt), [[fe, Y.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "正文",
						prop: "body_html",
						error: $.value.body_html
					}, {
						default: V(() => [C(F(i), {
							modelValue: Y.body_html,
							"onUpdate:modelValue": a[13] ||= (e) => Y.body_html = e,
							readonly: q.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "课程正文"
						}, {
							"image-upload": V(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: F(f),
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
			C(F(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[18] ||= (e) => k.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1,
				onOpened: xe
			}, {
				footer: V(() => [C(F(p), {
					variant: "primary",
					onClick: a[17] ||= (e) => k.value = !1
				}, {
					default: V(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: V(() => [C(F(l), {
					model: Y,
					rules: F(ve),
					"label-position": "top",
					onSubmit: a[16] ||= pe(() => {}, ["prevent"])
				}, {
					default: V(() => [C(F(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: $.value.seo_description
					}, {
						default: V(() => [H(x("textarea", {
							ref_key: "seoInput",
							ref: X,
							"onUpdate:modelValue": a[15] ||= (e) => Y.seo_description = e,
							class: "course-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: J.value,
							"aria-invalid": !!$.value.seo_description,
							"aria-label": "SEO 描述"
						}, null, 8, St), [[fe, Y.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: z.value,
				"onUpdate:modelValue": a[20] ||= (e) => z.value = e,
				title: "确认删除",
				subtitle: `操作对象：${Y.title || "未命名课程"}`,
				width: "460px",
				"panel-class": "course-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": V(() => [x("span", Ct, [C(F(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: V(() => [C(F(p), {
					disabled: T.value,
					onClick: a[19] ||= (e) => z.value = !1
				}, {
					default: V(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "warning",
					loading: T.value,
					onClick: Pe
				}, {
					default: V(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [C(F(n), {
					class: "course-delete-dialog__notice",
					type: "warning",
					closable: !1,
					"show-icon": !1,
					description: "确定删除这门课程吗？删除后将不再展示，请谨慎操作。"
				}), U.value ? (A(), v(F(n), {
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
			C(F(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[23] ||= (e) => j.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[21] ||= (e) => j.value = !1 }, {
					default: V(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: a[22] ||= (e) => se("close")
				}, {
					default: V(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": a[25] ||= (e) => N.value = e,
				title: "将课程转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[24] ||= (e) => N.value = !1 }, {
					default: V(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: je
				}, {
					default: V(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, lt));
	}
}), [["__scopeId", "data-v-9c3b17b7"]]), Tt = { class: "academy-courses" }, Et = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = G(), { formatDateTime: n } = G(), { academyDifficulties: r, academyPublishStates: i, getAcademyList: a, getAcademyMetadata: o } = Ye(), s = M(!1), c = M(), l = (e) => t([`cms_academy:${e}`]), u = M(), d = ge(o, (e) => {
			u.value = e;
		}), ne = [
			...Z(),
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
		return (e, t) => (A(), b("div", Tt, [s.value ? (A(), v(wt, {
			key: 0,
			"course-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["course-id"])) : y("", !0), H(C(F(ee), D(F(ie), {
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
			"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": V(() => [l("add") ? (A(), v(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: V(() => [C(F(g), {
					name: "plus",
					size: 14
				})]),
				default: V(() => [t[2] ||= S("新增课程", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: V(() => [S(P(F(i).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": V(({ row: e }) => [S(P(F(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": V(({ row: e }) => [C(F(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑课程" : "课程详情",
				"aria-label": l("edit") ? "编辑课程" : "课程详情",
				onClick: (t) => m(e.id)
			}, {
				default: V(() => [C(F(g), {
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
		}, 16), [[z, !s.value]])]));
	}
}), [["__scopeId", "data-v-8efe9924"]]), Dt = {
	class: "taxonomy-editor__images",
	role: "radiogroup",
	"aria-label": "分类图片"
}, Ot = [
	"name",
	"value",
	"disabled"
], kt = ["src"], At = {
	key: 0,
	class: "empty-hint"
}, jt = /*#__PURE__*/ h(/* @__PURE__ */ w({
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
		let t = I(e, "modelValue");
		return (n, r) => (A(), b("div", Dt, [(A(!0), b(se, null, N(e.options, (n) => (A(), b("label", { key: n.media_id }, [
			H(x("input", {
				"onUpdate:modelValue": r[0] ||= (e) => t.value = e,
				type: "radio",
				name: e.groupName,
				value: n.media_id,
				disabled: e.disabled
			}, null, 8, Ot), [[L, t.value]]),
			x("img", {
				src: n.url,
				alt: ""
			}, null, 8, kt),
			x("span", null, P(n.name), 1)
		]))), 128)), e.options.length ? y("", !0) : (A(), b("span", At, "暂无可选图片"))]));
	}
}), [["__scopeId", "data-v-df4d9618"]]);
//#endregion
//#region src/cms/api/content/help.ts
function Mt() {
	let e = G().request, t = "/cms/help", n = (n, r = {}) => e.get({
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
var Nt = ["aria-checked", "disabled"], Pt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "EnabledToggle",
	props: {
		modelValue: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, n) => (A(), b("button", {
			type: "button",
			role: "switch",
			class: k(["help-toggle", { "is-on": e.modelValue }]),
			"aria-checked": e.modelValue,
			"aria-label": "启用状态",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("update:modelValue", !e.modelValue)
		}, [n[1] ||= x("span", {
			class: "help-toggle__track",
			"aria-hidden": "true"
		}, [x("span")], -1), x("span", null, P(e.modelValue ? "已启用" : "已停用"), 1)], 10, Nt));
	}
}), [["__scopeId", "data-v-5cfe8693"]]), Ft = { class: "help-categories" }, It = ["aria-busy"], Lt = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Rt = { class: "taxonomy-editor__field" }, zt = { class: "taxonomy-editor__row" }, Bt = "分类", Vt = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { helpError: t, deleteHelp: r, getHelpMetadata: i, getHelpList: a, getHelpDetail: s, saveHelp: c } = Mt(), { hasPermission: ie } = G(), { formatDateTime: ae } = G(), f = (e) => ie([`cms_help_category:${e}`]), h = M(), se = M(), w = ge(i, (e) => {
			h.value = e;
		}), T = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Z(),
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
		]), { proTableBindings: O, rows: k, reload: le, currentPage: j } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let o = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), s = await he(() => a("categories", {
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
				].includes(i) && (de.value = Object.keys(o).length ? new Set(s.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), s;
			}
		})), { visibleRows: N, expanded: de, groups: I, allExpanded: L, toggle: R, toggleAll: fe } = X(k), z = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), B = ue(z()), H = M(!1), U = M(!1), W = M(!1), me = M(!1), K = M(!1), q = M(""), J = M(!1), _e = M(""), ve = _(() => !f(B.id ? "edit" : "add")), ye = _(() => W.value || me.value), $ = "", be;
		async function xe(e) {
			be?.abort(), be = new AbortController();
			let n = be;
			$ = "", Object.assign(B, z(), { id: e || "" }), _e.value = "", K.value = !1, q.value = "", J.value = !1, H.value = !0, U.value = !0;
			try {
				if (se.value = await i(n.signal, { cms_source_type: "platform" }), !e || n.signal.aborted) return;
				let t = await s("categories", e, n.signal);
				if (se.value = await i(n.signal, { space_id: String(t.space_id) }), n.signal.aborted) return;
				$ = t.image_media_id || "", Object.assign(B, {
					image_media_id: $,
					id: t.id,
					row_version: t.row_version,
					name: t.name,
					code: t.code,
					parent_id: t.parent_id || "",
					sort_order: t.sort_order,
					is_enabled: t.is_enabled
				});
			} catch (e) {
				n.signal.aborted || (J.value = !0, _e.value = t(e));
			} finally {
				n.signal.aborted || (U.value = !1);
			}
		}
		function Se() {
			return ye.value ? !1 : (be?.abort(), !0);
		}
		function Ce() {
			Se() && (H.value = !1);
		}
		async function we() {
			if (!(ve.value || ye.value || U.value || J.value)) {
				if (!B.name.trim() || B.sort_order === null) {
					_e.value = "请填写分类名称和排序";
					return;
				}
				W.value = !0, _e.value = "";
				try {
					await c("categories", {
						name: B.name,
						parent_id: B.parent_id || null,
						...!B.parent_id && B.image_media_id && B.image_media_id !== $ ? { image_media_id: B.image_media_id } : {},
						sort_order: B.sort_order,
						is_enabled: B.is_enabled,
						id: B.id || void 0,
						row_version: B.id ? B.row_version : void 0
					}), H.value = !1, d.success("保存成功"), await Promise.all([le(), Oe()]);
				} catch (e) {
					_e.value = t(e);
				} finally {
					W.value = !1;
				}
			}
		}
		function Te() {
			!B.id || !f("delete") || ye.value || U.value || J.value || (q.value = "", K.value = !0);
		}
		async function Ee() {
			if (!(!K.value || !B.id || !f("delete") || ye.value || U.value || J.value)) {
				me.value = !0, q.value = "";
				try {
					await r("categories", B.id, B.row_version), K.value = !1, H.value = !1, d.success("分类已删除"), await Promise.all([le(), Oe()]);
				} catch (e) {
					q.value = t(e);
				} finally {
					me.value = !1;
				}
			}
		}
		let De = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== B.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Oe = w.loadMetadata;
		return ce(() => {
			be?.abort();
		}), (e, t) => (A(), b("div", Ft, [
			C(F(ee), D(F(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Bt}管理`,
				data: F(N)
			}), {
				"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": V(() => [f("add") ? (A(), v(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => xe()
				}, {
					icon: V(() => [C(F(g), {
						name: "plus",
						size: 14
					})]),
					default: V(() => [S("新增" + P(Bt))]),
					_: 1
				})) : y("", !0), C(F(p), {
					size: "sm",
					disabled: !F(I).children.size,
					onClick: F(fe)
				}, {
					icon: V(() => [C(F(g), {
						name: F(L) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: V(() => [S(" " + P(F(L) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": V(({ row: e }) => [C(Y, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(I).children.has(e.id),
					expanded: F(de).has(e.id),
					onToggle: (t) => F(R)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": V(({ row: e }) => [C(F(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Bt}` : `${Bt}详情`,
					"aria-label": `编辑${Bt}`,
					onClick: (t) => xe(e.id)
				}, {
					default: V(() => [C(F(g), {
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
			C(F(u), {
				modelValue: H.value,
				"onUpdate:modelValue": t[6] ||= (e) => H.value = e,
				title: `${B.id ? "编辑" : "新增"}帮助${Bt}`,
				width: "680px",
				subtitle: "帮助分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Se
			}, {
				footer: V(() => [
					B.id && f("delete") ? (A(), v(F(p), {
						key: 0,
						variant: "danger",
						disabled: U.value || J.value || ye.value,
						onClick: Te
					}, {
						icon: V(() => [C(F(g), {
							name: "trash-2",
							size: 14
						})]),
						default: V(() => [t[10] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						disabled: ye.value,
						onClick: Ce
					}, {
						default: V(() => [...t[11] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					ve.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						variant: "primary",
						loading: W.value,
						disabled: U.value || J.value || me.value,
						onClick: we
					}, {
						default: V(() => [S("保存" + P(Bt))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: V(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": U.value
				}, [
					U.value ? (A(), b("div", Lt, [C(F(g), {
						name: "loader-circle",
						class: "help-spin",
						size: 24
					}), x("span", null, "正在读取" + P(Bt) + "...")])) : y("", !0),
					_e.value ? (A(), v(F(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: _e.value
					}, null, 8, ["description"])) : y("", !0),
					!U.value && !J.value ? (A(), v(F(l), {
						key: 2,
						model: B,
						"label-position": "top",
						onSubmit: pe(we, ["prevent"])
					}, {
						default: V(() => [
							B.id ? (A(), v(F(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: V(() => [C(F(m), {
									"model-value": B.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(F(o), {
								label: `${Bt}名称`,
								required: ""
							}, {
								default: V(() => [C(F(m), {
									modelValue: B.name,
									"onUpdate:modelValue": t[1] ||= (e) => B.name = e,
									maxlength: 120,
									disabled: ve.value || ye.value,
									"aria-label": `${Bt}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(F(o), { label: "父分类" }, {
								default: V(() => [x("div", Rt, [C(F(re), {
									modelValue: B.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => B.parent_id = e,
									options: De.value,
									disabled: ve.value || ye.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[9] ||= x("p", { class: "help-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类文章。 ", -1)])]),
								_: 1
							}),
							B.parent_id ? y("", !0) : (A(), v(F(o), {
								key: 1,
								label: "分类图片"
							}, {
								default: V(() => [C(jt, {
									modelValue: B.image_media_id,
									"onUpdate:modelValue": t[3] ||= (e) => B.image_media_id = e,
									options: se.value?.category_image_presets || [],
									"group-name": "help-category-image",
									disabled: ve.value || ye.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							x("div", zt, [C(F(o), {
								label: "前端排序",
								required: ""
							}, {
								default: V(() => [C(F(ne), {
									modelValue: B.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => B.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: ve.value || ye.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(F(o), { label: "启用状态" }, {
								default: V(() => [C(Pt, {
									modelValue: B.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => B.is_enabled = e,
									disabled: ve.value || ye.value,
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
			C(F(u), {
				modelValue: K.value,
				"onUpdate:modelValue": t[8] ||= (e) => K.value = e,
				title: "删除帮助分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !me.value
			}, {
				footer: V(() => [C(F(p), {
					disabled: me.value,
					onClick: t[7] ||= (e) => K.value = !1
				}, {
					default: V(() => [...t[12] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "danger",
					loading: me.value,
					onClick: Ee
				}, {
					default: V(() => [...t[13] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [x("p", null, "确认删除分类“" + P(B.name) + "”？有关联文章或子分类的分类无法删除。", 1), q.value ? (A(), v(F(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: q.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"])
		]));
	}
}), [["__scopeId", "data-v-20396fed"]]), Ht = ["aria-busy"], Ut = { class: "article-editor__header" }, Wt = { class: "article-editor__heading" }, Gt = { class: "article-editor__commands" }, Kt = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, qt = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Jt = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Yt = {
	key: 1,
	class: "article-editor__failure"
}, Xt = {
	key: 0,
	class: "article-editor__error"
}, Zt = { class: "article-editor__body" }, Qt = { class: "article-editor__settings" }, $t = { class: "article-editor__related" }, en = { class: "article-editor__content" }, tn = ["aria-invalid", "disabled"], nn = ["aria-invalid", "disabled"], rn = {
	class: "help-delete-dialog__icon",
	"aria-hidden": "true"
}, an = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { helpError: a, helpCategoryLabel: s, deleteHelp: c, getHelpDetail: ee, getHelpMetadata: te, getHelpList: ie, saveHelp: ae, uploadHelpCover: oe } = Mt(), { hasPermission: f } = G(), h = t, w = r, T = M(!0), E = M(!1), D = M(!1), O = M(""), k = M(!1), j = M(!1), N = M(!1), de = M(!1), I = M(G().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), L = M(), R = M("draft"), z = _(() => f(["cms_help:publish"])), B = _(() => !f([`cms_help:${h.articleId ? "edit" : "add"}`]) || !z.value && R.value !== "draft"), W = _(() => f(["cms_help:delete"]) && (z.value || R.value === "draft"));
		async function K() {
			if (!(!W.value || E.value || T.value || D.value)) {
				E.value = !0, O.value = "";
				try {
					await c("articles", J.id, J.row_version), Oe = JSON.stringify(J), d.success("文章已删除"), w("saved");
				} catch (e) {
					O.value = a(e), de.value = !1;
				} finally {
					E.value = !1;
				}
			}
		}
		let q = _(() => B.value || E.value), J = ue({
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
		}), { editorRoot: Y, seoInput: he, fieldRules: X, fieldErrors: Z, pendingCount: ge, saveError: Q, validateSave: _e, setSaveFailure: ve, focusFirstError: ye, focusSeoError: $ } = Ae(J, () => L.value?.categories || [], "help", k), be = M(""), xe = M(!1), Se = M([]), Ce = _(() => Se.value.filter((e) => e.id !== h.articleId).map((e) => ({
			label: `${e.title} · ${e.code}`,
			value: e.id
		})));
		async function we() {
			if (!(q.value || xe.value)) {
				xe.value = !0;
				try {
					let e = await ie("articles", {
						keyword: be.value,
						page_size: 100
					}, ke?.signal), t = Se.value.filter((e) => J.related_content_ids.includes(e.id));
					Se.value = [...new Map([...t, ...e.lists].map((e) => [e.id, e])).values()];
				} catch (e) {
					ke?.signal.aborted || (O.value = a(e));
				} finally {
					xe.value = !1;
				}
			}
		}
		let Te = _(() => (L.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: s(L.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), Ee = _(() => L.value?.categories.find((e) => e.id === J.category_id && e.parent_id == null)), De = _({
			get: () => Ee.value ? "" : J.category_id,
			set: (e) => {
				J.category_id = e;
			}
		}), Oe = "", ke;
		function je(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function Me() {
			ke?.abort(), ke = new AbortController();
			let e = ke;
			T.value = !0, D.value = !1, O.value = "";
			try {
				if (L.value = await te(e.signal, { cms_source_type: "platform" }), h.articleId) {
					let t = await ee("articles", h.articleId, e.signal);
					if (L.value = await te(e.signal, { space_id: String(t.space_id) }), I.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
					for (let e of [
						"id",
						"row_version",
						"title",
						"sort_order",
						"is_enabled"
					]) Object.assign(J, { [e]: t[e] });
					J.category_id = t.category_id || "", J.search_keywords = t.search_keywords || "", J.helpful_enabled = t.helpful_enabled ?? !0, J.related_content_ids = t.related_content_ids || [], Se.value = t.related_articles || [];
					for (let e of [
						"summary",
						"body_html",
						"seo_description",
						"cover_url",
						"content_source",
						"author_name"
					]) J[e] = t[e] || "";
					J.scheduled_local = t.publish_status === "scheduled" ? je(t.scheduled_at) : "", R.value = t.publish_status;
				}
				Oe = JSON.stringify(J);
			} catch (t) {
				e.signal.aborted || (O.value = a(t), D.value = !0);
			} finally {
				e.signal.aborted || (T.value = !1);
			}
		}
		let Ne = () => !T.value && !D.value && Oe !== JSON.stringify(J);
		function Pe() {
			Ne() ? j.value = !0 : w("close");
		}
		function Fe() {
			R.value === "draft" ? Le("draft") : N.value = !0;
		}
		function Ie() {
			N.value = !1, Le("draft");
		}
		async function Le(e) {
			if (q.value || T.value || D.value || (O.value = "", !await _e(e))) return;
			let t = J.scheduled_local ? new Date(J.scheduled_local) : null;
			E.value = !0, O.value = "";
			try {
				await ae("articles", {
					...J,
					id: J.id || void 0,
					row_version: J.id ? J.row_version : void 0,
					category_id: J.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), Oe = JSON.stringify(J), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "文章已发布"), w("saved");
			} catch (e) {
				ve(e);
			} finally {
				E.value = !1;
			}
			ge.value && await ye();
		}
		function Re(e) {
			O.value = a(e);
		}
		let ze = (e) => {
			Ne() && (e.preventDefault(), e.returnValue = "");
		};
		return me(() => !E.value && (!Ne() || window.confirm("文章有未保存的修改，确定离开？"))), le(() => {
			Me(), window.addEventListener("beforeunload", ze);
		}), ce(() => {
			ke?.abort(), window.removeEventListener("beforeunload", ze);
		}), (r, a) => (A(), b("section", {
			ref_key: "editorRoot",
			ref: Y,
			class: "article-editor",
			"aria-busy": T.value || E.value
		}, [
			x("header", Ut, [
				C(F(p), {
					"icon-only": "",
					title: "返回文章列表",
					"aria-label": "返回文章列表",
					disabled: E.value,
					onClick: Pe
				}, {
					default: V(() => [C(F(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", Wt, [x("h2", null, P(t.articleId ? "编辑文章" : "新增文章"), 1), x("span", null, P(L.value?.source_locale || "zh-CN") + " · " + P(I.value), 1)]),
				x("div", Gt, [
					t.articleId && W.value ? (A(), v(F(p), {
						key: 0,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: a[0] ||= (e) => de.value = !0
					}, {
						default: V(() => [...a[29] ||= [S("删除文章", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						size: "sm",
						disabled: T.value || D.value,
						onClick: a[1] ||= (e) => k.value = !0
					}, {
						icon: V(() => [C(F(g), {
							name: "search",
							size: 14
						})]),
						default: V(() => [a[30] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					B.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						size: "sm",
						disabled: T.value || D.value || E.value,
						onClick: Fe
					}, {
						icon: V(() => [C(F(g), {
							name: "save",
							size: 14
						})]),
						default: V(() => [a[31] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(Q) ? (A(), b("span", Kt, P(F(Q)), 1)) : y("", !0),
					!B.value && F(ge) ? (A(), b("span", qt, "还有 " + P(F(ge)) + " 项待完善", 1)) : y("", !0),
					!B.value && z.value ? (A(), v(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: T.value || D.value,
						loading: E.value,
						onClick: a[2] ||= (e) => Le(J.scheduled_local ? "scheduled" : "published")
					}, {
						icon: V(() => [C(F(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: V(() => [S(P(J.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			T.value ? (A(), b("div", Jt, [C(F(g), {
				name: "loader-circle",
				class: "help-spin",
				size: 28
			}), a[32] ||= x("span", null, "正在读取文章资料...", -1)])) : D.value ? (A(), b("div", Yt, [C(F(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"]), C(F(p), { onClick: Me }, {
				default: V(() => [...a[33] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (A(), b(se, { key: 2 }, [O.value ? (A(), b("div", Xt, [C(F(n), {
				type: "error",
				description: O.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", Zt, [x("aside", Qt, [C(F(l), {
				model: J,
				rules: F(X),
				"label-position": "top",
				onSubmit: a[13] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "文章分类",
						prop: "category_id",
						error: F(Z).category_id,
						required: ""
					}, {
						default: V(() => [C(F(re), {
							modelValue: De.value,
							"onUpdate:modelValue": a[3] ||= (e) => De.value = e,
							options: Te.value,
							placeholder: Ee.value ? "原分类：" + Ee.value.name + "（请选择二级分类）" : "请选择二级分类",
							clearable: "",
							disabled: q.value,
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
					C(F(o), {
						label: "内容来源",
						prop: "content_source",
						error: F(Z).content_source
					}, {
						default: V(() => [C(F(m), {
							modelValue: J.content_source,
							"onUpdate:modelValue": a[4] ||= (e) => J.content_source = e,
							maxlength: 160,
							disabled: q.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "作者署名",
						prop: "author_name",
						error: F(Z).author_name
					}, {
						default: V(() => [C(F(m), {
							modelValue: J.author_name,
							"onUpdate:modelValue": a[5] ||= (e) => J.author_name = e,
							maxlength: 120,
							disabled: q.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "前端排序",
						prop: "sort_order",
						error: F(Z).sort_order
					}, {
						default: V(() => [C(F(ne), {
							modelValue: J.sort_order,
							"onUpdate:modelValue": a[6] ||= (e) => J.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: q.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[37] ||= x("h3", null, "发布设置", -1),
					C(F(o), {
						label: "搜索关键词",
						prop: "search_keywords",
						error: F(Z).search_keywords
					}, {
						default: V(() => [C(F(m), {
							modelValue: J.search_keywords,
							"onUpdate:modelValue": a[7] ||= (e) => J.search_keywords = e,
							maxlength: 2e3,
							disabled: q.value,
							placeholder: "使用空格或逗号分隔",
							"aria-label": "搜索关键词"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: F(Z).helpful_enabled
					}, {
						default: V(() => [C(Pt, {
							modelValue: J.helpful_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => J.helpful_enabled = e,
							disabled: q.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "相关文章",
						prop: "related_content_ids",
						error: F(Z).related_content_ids
					}, {
						default: V(() => [x("div", $t, [
							C(F(m), {
								modelValue: be.value,
								"onUpdate:modelValue": a[9] ||= (e) => be.value = e,
								disabled: q.value,
								placeholder: "搜索文章标题",
								"aria-label": "搜索相关文章",
								onKeydown: U(pe(we, ["prevent"]), ["enter"])
							}, null, 8, [
								"modelValue",
								"disabled",
								"onKeydown"
							]),
							C(F(p), {
								size: "sm",
								disabled: q.value,
								loading: xe.value,
								onClick: we
							}, {
								default: V(() => [...a[34] ||= [S("查找文章", -1)]]),
								_: 1
							}, 8, ["disabled", "loading"]),
							C(F(re), {
								modelValue: J.related_content_ids,
								"onUpdate:modelValue": a[10] ||= (e) => J.related_content_ids = e,
								options: Ce.value,
								multiple: "",
								clearable: "",
								disabled: q.value,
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
					C(F(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(Z).is_enabled
					}, {
						default: V(() => [C(Pt, {
							modelValue: J.is_enabled,
							"onUpdate:modelValue": a[11] ||= (e) => J.is_enabled = e,
							disabled: q.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(Z).scheduled_local
					}, {
						default: V(() => [C(F(m), {
							modelValue: J.scheduled_local,
							"onUpdate:modelValue": a[12] ||= (e) => J.scheduled_local = e,
							type: "datetime-local",
							disabled: q.value || !z.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[38] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", en, [C(F(l), {
				model: J,
				rules: F(X),
				"label-position": "top",
				onSubmit: a[17] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "标题",
						prop: "title",
						error: F(Z).title,
						required: ""
					}, {
						default: V(() => [C(F(m), {
							modelValue: J.title,
							"onUpdate:modelValue": a[14] ||= (e) => J.title = e,
							maxlength: 255,
							disabled: q.value,
							placeholder: "输入文章标题",
							"aria-label": "文章标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "摘要",
						prop: "summary",
						error: F(Z).summary
					}, {
						default: V(() => [H(x("textarea", {
							"onUpdate:modelValue": a[15] ||= (e) => J.summary = e,
							"aria-invalid": !!F(Z).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: q.value,
							"aria-label": "文章摘要"
						}, null, 8, tn), [[fe, J.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "正文",
						prop: "body_html",
						error: F(Z).body_html
					}, {
						default: V(() => [C(F(i), {
							modelValue: J.body_html,
							"onUpdate:modelValue": a[16] ||= (e) => J.body_html = e,
							readonly: B.value,
							disabled: E.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "文章正文"
						}, {
							"image-upload": V(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: F(oe),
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
			C(F(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[21] ||= (e) => k.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: V(() => [C(F(p), {
					variant: "primary",
					onClick: a[20] ||= (e) => k.value = !1
				}, {
					default: V(() => [...a[39] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: V(() => [C(F(l), {
					model: J,
					rules: F(X),
					"label-position": "top",
					onSubmit: a[19] ||= pe(() => {}, ["prevent"])
				}, {
					default: V(() => [C(F(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(Z).seo_description
					}, {
						default: V(() => [H(x("textarea", {
							ref_key: "seoInput",
							ref: he,
							"onUpdate:modelValue": a[18] ||= (e) => J.seo_description = e,
							"aria-invalid": !!F(Z).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: q.value,
							"aria-label": "SEO 描述"
						}, null, 8, nn), [[fe, J.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: de.value,
				"onUpdate:modelValue": a[23] ||= (e) => de.value = e,
				title: "确认删除",
				subtitle: `操作对象：${J.title || "未命名文章"}`,
				width: "460px",
				"panel-class": "help-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !E.value
			}, {
				"header-actions": V(() => [x("span", rn, [C(F(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: V(() => [C(F(p), {
					disabled: E.value,
					onClick: a[22] ||= (e) => de.value = !1
				}, {
					default: V(() => [...a[40] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "warning",
					loading: E.value,
					onClick: K
				}, {
					default: V(() => [...a[41] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [C(F(n), {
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
			C(F(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[26] ||= (e) => j.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[24] ||= (e) => j.value = !1 }, {
					default: V(() => [...a[42] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: a[25] ||= (e) => w("close")
				}, {
					default: V(() => [...a[43] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": a[28] ||= (e) => N.value = e,
				title: "将文章转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[27] ||= (e) => N.value = !1 }, {
					default: V(() => [...a[44] ||= [S("取消", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: Ie
				}, {
					default: V(() => [...a[45] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Ht));
	}
}), [["__scopeId", "data-v-2d1e391f"]]), on = { class: "help-articles" }, sn = {
	key: 0,
	class: "help-statistics-note"
}, cn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let t = G(), { helpPublishStates: n, helpCategoryLabel: r, getHelpList: i, getHelpMetadata: a } = Mt(), { hasPermission: o } = G(), { formatDateTime: s } = G(), c = M(!1), l = M(), u = (e) => o([`cms_help:${e}`]), d = M(), ne = ge(a, (e) => {
			d.value = e;
		}), re = [
			...Z(),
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
		return (e, r) => (A(), b("div", on, [
			!c.value && F(t).mode === "platform" ? (A(), b("p", sn, " 当前管理平台默认模板。浏览量、评价数及有帮助率属于站点运行数据，此处显示“—”，不汇总白标站点。 ")) : y("", !0),
			c.value ? (A(), v(an, {
				key: 1,
				"article-id": l.value,
				onClose: r[0] ||= (e) => c.value = !1,
				onSaved: se
			}, null, 8, ["article-id"])) : y("", !0),
			H(C(F(ee), D(F(ae), {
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
				"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": V(() => [u("add") ? (A(), v(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: r[1] ||= (e) => h()
				}, {
					icon: V(() => [C(F(g), {
						name: "plus",
						size: 14
					})]),
					default: V(() => [r[2] ||= S("新增文章", -1)]),
					_: 1
				})) : y("", !0)]),
				"cell-publish_status": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.publish_status === "published" ? "success" : "warning"
				}, {
					default: V(() => [S(P(F(n).find((t) => t.value === e.publish_status)?.label), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-publish_time": V(({ row: e }) => [S(P(F(s)(e.published_at || e.scheduled_at)), 1)]),
				"cell-actions": V(({ row: e }) => [C(F(p), {
					size: "sm",
					"icon-only": "",
					title: u("edit") ? "编辑文章" : "文章详情",
					"aria-label": u("edit") ? "编辑文章" : "文章详情",
					onClick: (t) => h(e.id)
				}, {
					default: V(() => [C(F(g), {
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
			}, 16), [[z, !c.value]])
		]));
	}
}), [["__scopeId", "data-v-44de6b83"]]);
//#endregion
//#region src/cms/api/content/feedback.ts
function ln() {
	let e = G().request, t = "/cms/feedback", n = (n, r) => e.get({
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
var un = { class: "feedback-page" }, dn = ["aria-busy"], fn = {
	key: 0,
	role: "status"
}, pn = { class: "feedback-info" }, mn = { class: "feedback-content" }, hn = {
	key: 0,
	class: "muted"
}, gn = { class: "attachment-title" }, _n = ["src", "alt"], vn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { getFeedbackList: t, getFeedbackMetadata: r, getFeedbackDetail: i, getFeedbackAttachment: a, feedbackSourceTypes: o, feedbackSourceLabel: s, feedbackError: c } = ln(), { formatDateTime: l } = G(), d = M({
			scenes: [],
			issues: []
		}), ne = ge(r, (e) => {
			d.value = e;
		}), re = [
			...Z(),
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
		})), f = M(!1), m = M(!1), h = M(""), w = M(), T = M({}), E = M(""), O;
		async function k(e) {
			O?.abort();
			let t = new AbortController();
			O = t, w.value = void 0, T.value = {}, h.value = "", E.value = "", f.value = !0, m.value = !0;
			try {
				let n = await i(e, t.signal);
				t.signal.aborted || (w.value = n);
			} catch (e) {
				t.signal.aborted || (h.value = c(e));
			} finally {
				t.signal.aborted || (m.value = !1);
			}
		}
		async function le(e) {
			let t = O, n = w.value?.id;
			if (!(!t || !n || E.value)) {
				E.value = e, h.value = "";
				try {
					let r = await a(n, e, t.signal);
					!t.signal.aborted && /^data:image\/(png|jpeg|webp|svg\+xml|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/.test(r.data_url) && (T.value[e] = r.data_url);
				} catch (e) {
					t.signal.aborted || (h.value = c(e));
				} finally {
					t.signal.aborted || (E.value = "");
				}
			}
		}
		return B(f, (e) => {
			e || (O?.abort(), w.value = void 0, T.value = {}, h.value = "");
		}), ce(() => {
			O?.abort();
		}), (e, t) => (A(), b("div", un, [C(F(ee), D(F(ae), {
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
			"cell-cms_source_type": V(({ row: e }) => [C(Q, {
				"platform-label": "平台",
				"source-type": e.cms_source_type ?? null
			}, null, 8, ["source-type"])]),
			"cell-source_type": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.source_type === "merchant" ? "warning" : e.source_type === "platform" ? "success" : "primary"
			}, {
				default: V(() => [S(P(F(s)(e.source_type)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-actions": V(({ row: e }) => [C(F(p), {
				size: "sm",
				"icon-only": "",
				title: "查看反馈",
				"aria-label": "查看反馈",
				onClick: (t) => k(e.id)
			}, {
				default: V(() => [C(F(g), {
					name: "eye",
					size: 15
				})]),
				_: 1
			}, 8, ["onClick"])]),
			_: 1
		}, 16), C(F(u), {
			modelValue: f.value,
			"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
			title: "反馈详情",
			subtitle: w.value?.code || "查看用户正式提交的意见反馈",
			width: "760px",
			"close-on-click-modal": !1
		}, {
			footer: V(() => [C(F(p), { onClick: t[0] ||= (e) => f.value = !1 }, {
				default: V(() => [...t[14] ||= [S("关闭", -1)]]),
				_: 1
			})]),
			default: V(() => [x("div", {
				class: "feedback-detail",
				"aria-busy": m.value
			}, [
				m.value ? (A(), b("p", fn, "正在读取反馈…")) : y("", !0),
				h.value ? (A(), v(F(n), {
					key: 1,
					type: "error",
					closable: !1,
					description: h.value
				}, null, 8, ["description"])) : y("", !0),
				w.value && !m.value ? (A(), b(se, { key: 2 }, [
					x("dl", pn, [
						x("div", null, [t[2] ||= x("dt", null, "UID", -1), x("dd", null, P(w.value.public_user_id_snapshot), 1)]),
						x("div", null, [t[3] ||= x("dt", null, "用户账号", -1), x("dd", null, P(w.value.username_snapshot || "—"), 1)]),
						x("div", null, [t[4] ||= x("dt", null, "来源类型", -1), x("dd", null, P(F(s)(w.value.source_type)), 1)]),
						x("div", null, [t[5] ||= x("dt", null, "来源名称", -1), x("dd", null, P(w.value.source_name_snapshot || "—"), 1)]),
						x("div", null, [t[6] ||= x("dt", null, "业务场景", -1), x("dd", null, P(w.value.scene_name_snapshot), 1)]),
						x("div", null, [t[7] ||= x("dt", null, "问题分类", -1), x("dd", null, P(w.value.issue_category_name_snapshot), 1)]),
						x("div", null, [t[8] ||= x("dt", null, "联系方式（脱敏）", -1), x("dd", null, P(w.value.contact_display), 1)]),
						x("div", null, [t[9] ||= x("dt", null, "提交时间", -1), x("dd", null, P(F(l)(w.value.submitted_at)), 1)])
					]),
					x("section", null, [t[10] ||= x("h3", null, "反馈内容", -1), x("div", mn, P(w.value.content), 1)]),
					x("section", null, [
						x("h3", null, [t[11] ||= S(" 附件 ", -1), x("span", null, P(w.value.attachments?.length || 0), 1)]),
						w.value.attachments?.length ? y("", !0) : (A(), b("p", hn, "暂无附件")),
						(A(!0), b(se, null, N(w.value.attachments, (e) => (A(), b("div", {
							key: e.id,
							class: "feedback-attachment"
						}, [x("div", gn, [x("span", null, P(e.original_name || "图片附件") + " · " + P(Math.ceil(e.byte_size / 1024)) + " KB", 1), C(F(p), {
							size: "sm",
							loading: E.value === e.id,
							onClick: (t) => le(e.id)
						}, {
							default: V(() => [...t[12] ||= [S("查看图片", -1)]]),
							_: 1
						}, 8, ["loading", "onClick"])]), T.value[e.id] ? (A(), b("img", {
							key: 0,
							src: T.value[e.id],
							alt: e.original_name || "反馈图片"
						}, null, 8, _n)) : y("", !0)]))), 128))
					]),
					t[13] ||= x("p", { class: "muted" }, "来源和分类为提交时快照；此页面仅查看，不修改用户原始反馈。", -1)
				], 64)) : y("", !0)
			], 8, dn)]),
			_: 1
		}, 8, ["modelValue", "subtitle"])]));
	}
}), [["__scopeId", "data-v-41056a0a"]]);
//#endregion
//#region src/cms/api/content/announcement.ts
function yn() {
	let e = G().request, t = "/cms/announcement", n = (n, r = {}) => e.get({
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
var bn = { class: "announcement-categories" }, xn = ["aria-busy"], Sn = {
	key: 0,
	class: "taxonomy-editor__loading",
	role: "status"
}, Cn = { class: "taxonomy-editor__field" }, wn = { class: "taxonomy-editor__row" }, Tn = "分类", En = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = G(), { formatDateTime: r } = G(), { announcementError: i, deleteAnnouncement: a, getAnnouncementMetadata: s, getAnnouncementList: c, getAnnouncementDetail: ie, saveAnnouncement: ae } = yn(), f = (e) => t([`cms_announcement_category:${e}`]), h = M(), se = M(), w = ge(s, (e) => {
			h.value = e;
		}), T = [
			{
				key: "name",
				dataIndex: "name",
				title: "分类名称",
				width: 210,
				hideable: !1
			},
			...Z(),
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
		], { proTableBindings: O, rows: k, reload: le, currentPage: j } = w.bindTable(te({
			initialAutoRefreshSeconds: 0,
			initialPageSize: 20,
			queryFields: E,
			request: async ({ filters: e, page: t, pageSize: n, signal: r, reason: i }) => {
				let a = Object.fromEntries(Object.entries(e).filter(([, e]) => e !== "" && e != null)), o = await he(() => c("categories", {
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
				].includes(i) && (de.value = Object.keys(a).length ? new Set(o.rows.filter((e) => e.parent_id != null).map((e) => String(e.parent_id))) : /* @__PURE__ */ new Set()), o;
			}
		})), { visibleRows: N, expanded: de, groups: I, allExpanded: L, toggle: R, toggleAll: fe } = X(k), z = () => ({
			id: "",
			row_version: "",
			name: "",
			code: "",
			parent_id: "",
			image_media_id: "",
			sort_order: 10,
			is_enabled: !0
		}), B = ue(z()), H = "", U = M(!1), W = M(!1), me = M(!1), K = M(!1), q = M(!1), J = M(""), _e = M(!1), ve = M(""), $ = M(!1), be = _(() => !f(B.id ? "edit" : "add")), xe = _(() => me.value || K.value), Se = "", Ce;
		async function we(e) {
			Ce?.abort(), Ce = new AbortController();
			let t = Ce;
			H = "", Object.assign(B, z(), { id: e || "" }), ve.value = "", q.value = !1, J.value = "", _e.value = !1, U.value = !0, W.value = !0, Se = JSON.stringify(B);
			try {
				if (se.value = await s(t.signal, { cms_source_type: "platform" }), !e || t.signal.aborted) return;
				let n = await ie("categories", e, t.signal);
				if (se.value = await s(t.signal, { space_id: String(n.space_id) }), t.signal.aborted) return;
				H = n.image_media_id || "", Object.assign(B, {
					image_media_id: H,
					id: n.id,
					row_version: n.row_version,
					name: n.name,
					code: n.code,
					parent_id: n.parent_id || "",
					sort_order: n.sort_order,
					is_enabled: n.is_enabled
				}), Se = JSON.stringify(B);
			} catch (e) {
				t.signal.aborted || (_e.value = !0, ve.value = i(e));
			} finally {
				t.signal.aborted || (W.value = !1);
			}
		}
		function Te() {
			return xe.value ? !1 : !W.value && !_e.value && JSON.stringify(B) !== Se ? ($.value = !0, !1) : (Ce?.abort(), !0);
		}
		function Ee() {
			Te() && (U.value = !1);
		}
		function De() {
			Ce?.abort(), $.value = !1, U.value = !1;
		}
		async function Oe() {
			if (!(be.value || xe.value || W.value || _e.value)) {
				if (!B.name.trim() || B.sort_order === null) {
					ve.value = "请填写分类名称和排序";
					return;
				}
				me.value = !0, ve.value = "";
				try {
					await ae("categories", {
						name: B.name,
						parent_id: B.parent_id || null,
						...!B.parent_id && B.image_media_id && B.image_media_id !== H ? { image_media_id: B.image_media_id } : {},
						sort_order: B.sort_order,
						is_enabled: B.is_enabled,
						id: B.id || void 0,
						row_version: B.id ? B.row_version : void 0
					}), U.value = !1, d.success("保存成功"), await Promise.all([le(), Me()]);
				} catch (e) {
					ve.value = i(e);
				} finally {
					me.value = !1;
				}
			}
		}
		function ke() {
			!B.id || !f("delete") || xe.value || W.value || _e.value || (J.value = "", q.value = !0);
		}
		async function Ae() {
			if (!(!q.value || !B.id || !f("delete") || xe.value || W.value || _e.value)) {
				K.value = !0, J.value = "";
				try {
					await a("categories", B.id, B.row_version), q.value = !1, U.value = !1, d.success("分类已删除"), await Promise.all([le(), Me()]);
				} catch (e) {
					J.value = i(e);
				} finally {
					K.value = !1;
				}
			}
		}
		let je = _(() => [{
			label: "无（一级分类）",
			value: ""
		}, ...(se.value?.categories || []).filter((e) => !e.parent_id && e.id !== B.id).map((e) => ({
			label: e.name + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		}))]), Me = w.loadMetadata;
		return ce(() => {
			Ce?.abort();
		}), (e, t) => (A(), b("div", bn, [
			C(F(ee), D(F(O), {
				"auto-refreshable": !1,
				columns: T,
				"row-key": "id",
				"fill-height": "",
				"columns-configurable": "",
				"show-cell-title": "",
				"aria-label": `${Tn}管理`,
				data: F(N)
			}), {
				"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
				"toolbar-actions": V(() => [f("add") ? (A(), v(F(p), {
					key: 0,
					variant: "primary",
					size: "sm",
					onClick: t[0] ||= (e) => we()
				}, {
					icon: V(() => [C(F(g), {
						name: "plus",
						size: 14
					})]),
					default: V(() => [S("新增" + P(Tn))]),
					_: 1
				})) : y("", !0), C(F(p), {
					size: "sm",
					disabled: !F(I).children.size,
					onClick: F(fe)
				}, {
					icon: V(() => [C(F(g), {
						name: F(L) ? "chevron-up" : "chevron-down",
						size: 14
					}, null, 8, ["name"])]),
					default: V(() => [S(" " + P(F(L) ? "全部收起" : "全部展开"), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				"cell-name": V(({ row: e }) => [C(Y, {
					name: e.name,
					child: e.parent_id != null,
					branch: F(I).children.has(e.id),
					expanded: F(de).has(e.id),
					onToggle: (t) => F(R)(e.id)
				}, null, 8, [
					"name",
					"child",
					"branch",
					"expanded",
					"onToggle"
				])]),
				"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
					size: "sm",
					effect: "soft",
					type: e.is_enabled ? "success" : "danger"
				}, {
					default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-actions": V(({ row: e }) => [C(F(p), {
					size: "sm",
					"icon-only": "",
					title: f("edit") ? `编辑${Tn}` : `${Tn}详情`,
					"aria-label": f("edit") ? `编辑${Tn}` : `${Tn}详情`,
					onClick: (t) => we(e.id)
				}, {
					default: V(() => [C(F(g), {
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
			C(F(u), {
				modelValue: U.value,
				"onUpdate:modelValue": t[6] ||= (e) => U.value = e,
				title: `${B.id ? "编辑" : "新增"}公告${Tn}`,
				width: "680px",
				subtitle: "公告分类用于前端导航与内容归档，最多支持两级",
				"close-on-click-modal": !1,
				"before-close": Te
			}, {
				footer: V(() => [
					B.id && f("delete") ? (A(), v(F(p), {
						key: 0,
						variant: "danger",
						disabled: W.value || _e.value || xe.value,
						onClick: ke
					}, {
						icon: V(() => [C(F(g), {
							name: "trash-2",
							size: 14
						})]),
						default: V(() => [t[12] ||= S("删除分类", -1)]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						disabled: xe.value,
						onClick: Ee
					}, {
						default: V(() => [...t[13] ||= [S("取消", -1)]]),
						_: 1
					}, 8, ["disabled"]),
					be.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						variant: "primary",
						loading: me.value,
						disabled: W.value || _e.value || K.value,
						onClick: Oe
					}, {
						default: V(() => [S("保存" + P(Tn))]),
						_: 1
					}, 8, ["loading", "disabled"]))
				]),
				default: V(() => [x("div", {
					class: "taxonomy-editor",
					"aria-busy": W.value
				}, [
					W.value ? (A(), b("div", Sn, [C(F(g), {
						name: "loader-circle",
						class: "announcement-spin",
						size: 24
					}), x("span", null, "正在读取" + P(Tn) + "...")])) : y("", !0),
					ve.value ? (A(), v(F(n), {
						key: 1,
						type: "error",
						closable: !1,
						description: ve.value
					}, null, 8, ["description"])) : y("", !0),
					!W.value && !_e.value ? (A(), v(F(l), {
						key: 2,
						model: B,
						"label-position": "top",
						onSubmit: pe(Oe, ["prevent"])
					}, {
						default: V(() => [
							B.id ? (A(), v(F(o), {
								key: 0,
								label: "分类ID"
							}, {
								default: V(() => [C(F(m), {
									"model-value": B.code,
									disabled: ""
								}, null, 8, ["model-value"])]),
								_: 1
							})) : y("", !0),
							C(F(o), {
								label: `${Tn}名称`,
								required: ""
							}, {
								default: V(() => [C(F(m), {
									modelValue: B.name,
									"onUpdate:modelValue": t[1] ||= (e) => B.name = e,
									maxlength: 120,
									disabled: be.value || xe.value,
									"aria-label": `${Tn}名称`
								}, null, 8, [
									"modelValue",
									"disabled",
									"aria-label"
								])]),
								_: 1
							}, 8, ["label"]),
							C(F(o), { label: "父分类" }, {
								default: V(() => [x("div", Cn, [C(F(re), {
									modelValue: B.parent_id,
									"onUpdate:modelValue": t[2] ||= (e) => B.parent_id = e,
									options: je.value,
									disabled: be.value || xe.value,
									"aria-label": "父分类"
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								]), t[11] ||= x("p", { class: "announcement-hint" }, " 选择“无”创建一级分类；一级分类数量包含其子分类公告。 ", -1)])]),
								_: 1
							}),
							B.parent_id ? y("", !0) : (A(), v(F(o), {
								key: 1,
								label: "分类图片"
							}, {
								default: V(() => [C(jt, {
									modelValue: B.image_media_id,
									"onUpdate:modelValue": t[3] ||= (e) => B.image_media_id = e,
									options: se.value?.category_image_presets || [],
									"group-name": "announcement-category-image",
									disabled: be.value || xe.value
								}, null, 8, [
									"modelValue",
									"options",
									"disabled"
								])]),
								_: 1
							})),
							x("div", wn, [C(F(o), {
								label: "前端排序",
								required: ""
							}, {
								default: V(() => [C(F(ne), {
									modelValue: B.sort_order,
									"onUpdate:modelValue": t[4] ||= (e) => B.sort_order = e,
									min: 0,
									max: 2147483647,
									precision: 0,
									disabled: be.value || xe.value,
									"aria-label": "前端排序"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							}), C(F(o), { label: "启用状态" }, {
								default: V(() => [C(ye, {
									modelValue: B.is_enabled,
									"onUpdate:modelValue": t[5] ||= (e) => B.is_enabled = e,
									disabled: be.value || xe.value,
									label: "已启用",
									"aria-label": "启用状态"
								}, null, 8, ["modelValue", "disabled"])]),
								_: 1
							})])
						]),
						_: 1
					}, 8, ["model"])) : y("", !0)
				], 8, xn)]),
				_: 1
			}, 8, ["modelValue", "title"]),
			C(F(u), {
				modelValue: q.value,
				"onUpdate:modelValue": t[8] ||= (e) => q.value = e,
				title: "删除公告分类",
				width: "420px",
				"close-on-click-modal": !1,
				"before-close": () => !K.value
			}, {
				footer: V(() => [C(F(p), {
					disabled: K.value,
					onClick: t[7] ||= (e) => q.value = !1
				}, {
					default: V(() => [...t[14] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "danger",
					loading: K.value,
					onClick: Ae
				}, {
					default: V(() => [...t[15] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [x("p", null, "确认删除分类“" + P(B.name) + "”？有关联公告或子分类的分类无法删除。", 1), J.value ? (A(), v(F(n), {
					key: 0,
					type: "error",
					closable: !1,
					description: J.value
				}, null, 8, ["description"])) : y("", !0)]),
				_: 1
			}, 8, ["modelValue", "before-close"]),
			C(F(u), {
				modelValue: $.value,
				"onUpdate:modelValue": t[10] ||= (e) => $.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: t[9] ||= (e) => $.value = !1 }, {
					default: V(() => [...t[16] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: De
				}, {
					default: V(() => [...t[17] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		]));
	}
}), [["__scopeId", "data-v-370ab5a0"]]), Dn = ["aria-busy"], On = { class: "article-editor__header" }, kn = { class: "article-editor__heading" }, An = { class: "article-editor__commands" }, jn = {
	key: 2,
	class: "article-editor__save-error",
	role: "alert"
}, Mn = {
	key: 3,
	class: "article-editor__pending",
	role: "status",
	"aria-live": "polite"
}, Nn = {
	key: 0,
	class: "article-editor__loading",
	role: "status"
}, Pn = {
	key: 1,
	class: "article-editor__failure"
}, Fn = {
	key: 0,
	class: "article-editor__error"
}, In = { class: "article-editor__body" }, Ln = { class: "article-editor__settings" }, Rn = { class: "article-editor__content" }, zn = ["aria-invalid", "disabled"], Bn = ["aria-invalid", "disabled"], Vn = {
	class: "announcement-delete-dialog__icon",
	"aria-hidden": "true"
}, Hn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "ArticleEditor",
	props: { articleId: {} },
	emits: ["close", "saved"],
	setup(t, { emit: r }) {
		let { hasPermission: a } = G(), { announcementError: s, announcementCategoryLabel: c, deleteAnnouncement: ee, getAnnouncementDetail: te, getAnnouncementMetadata: ie, saveAnnouncement: ae, uploadAnnouncementCover: oe } = yn(), f = t, h = r, w = M(!0), T = M(!1), E = M(!1), D = M(""), O = M(!1), k = M(!1), j = M(!1), N = M(!1), de = M(G().mode === "white_label" ? "当前站点内容" : "平台默认内容模板"), I = M(), L = M("draft"), R = _(() => a(["cms_announcement:publish"])), z = _(() => !a([`cms_announcement:${f.articleId ? "edit" : "add"}`]) || !R.value && L.value !== "draft"), B = _(() => a(["cms_announcement:delete"]) && (R.value || L.value === "draft"));
		async function U() {
			if (!(!B.value || T.value || w.value || E.value)) {
				T.value = !0, D.value = "";
				try {
					await ee("articles", K.id, K.row_version), xe = JSON.stringify(K), d.success("公告已删除"), h("saved");
				} catch (e) {
					D.value = s(e), N.value = !1;
				} finally {
					T.value = !1;
				}
			}
		}
		let W = _(() => z.value || T.value), K = ue({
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
		}), { editorRoot: q, seoInput: J, fieldRules: Y, fieldErrors: he, pendingCount: X, saveError: Z, validateSave: ge, setSaveFailure: Q, focusFirstError: _e, focusSeoError: ve } = Ae(K, () => I.value?.categories || [], "announcement", O), ye = _(() => (I.value?.categories || []).filter((e) => e.parent_id != null).map((e) => ({
			label: c(I.value, e.id) + (e.effective_enabled ? "" : " (已停用)"),
			value: e.id,
			disabled: !e.effective_enabled
		}))), $ = _(() => I.value?.categories.find((e) => e.id === K.category_id && e.parent_id == null)), be = _({
			get: () => $.value ? "" : K.category_id,
			set: (e) => {
				K.category_id = e;
			}
		}), xe = "", Se;
		function Ce(e) {
			if (!e) return "";
			let t = new Date(e);
			return Number.isNaN(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}T${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
		}
		async function we() {
			Se?.abort(), Se = new AbortController();
			let e = Se;
			w.value = !0, E.value = !1, D.value = "";
			try {
				if (I.value = await ie(e.signal, { cms_source_type: "platform" }), f.articleId) {
					let t = await te("articles", f.articleId, e.signal);
					if (I.value = await ie(e.signal, { space_id: String(t.space_id) }), de.value = String(t.cms_source_name || "—"), e.signal.aborted) return;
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
					K.scheduled_local = t.publish_status === "scheduled" ? Ce(t.scheduled_at) : "", L.value = t.publish_status;
				}
				xe = JSON.stringify(K);
			} catch (t) {
				e.signal.aborted || (D.value = s(t), E.value = !0);
			} finally {
				e.signal.aborted || (w.value = !1);
			}
		}
		let Te = () => !w.value && !E.value && xe !== JSON.stringify(K);
		function Ee() {
			Te() ? k.value = !0 : h("close");
		}
		function De() {
			L.value === "draft" ? ke("draft") : j.value = !0;
		}
		function Oe() {
			j.value = !1, ke("draft");
		}
		async function ke(e) {
			if (W.value || w.value || E.value || (D.value = "", !await ge(e))) return;
			let t = K.scheduled_local ? new Date(K.scheduled_local) : null;
			T.value = !0, D.value = "";
			try {
				await ae("articles", {
					...K,
					id: K.id || void 0,
					row_version: K.id ? K.row_version : void 0,
					category_id: K.category_id || null,
					publish_status: e,
					scheduled_at: e === "scheduled" ? t.toISOString() : null
				}), xe = JSON.stringify(K), d.success(e === "draft" ? "草稿已保存" : e === "scheduled" ? "已安排定时发布" : "公告已发布"), h("saved");
			} catch (e) {
				Q(e);
			} finally {
				T.value = !1;
			}
			X.value && await _e();
		}
		function je(e) {
			D.value = s(e);
		}
		let Me = (e) => {
			Te() && (e.preventDefault(), e.returnValue = "");
		};
		return me(() => !T.value && (!Te() || window.confirm("公告有未保存的修改，确定离开？"))), le(() => {
			we(), window.addEventListener("beforeunload", Me);
		}), ce(() => {
			Se?.abort(), window.removeEventListener("beforeunload", Me);
		}), (r, a) => (A(), b("section", {
			ref_key: "editorRoot",
			ref: q,
			class: "article-editor",
			"aria-busy": w.value || T.value
		}, [
			x("header", On, [
				C(F(p), {
					"icon-only": "",
					title: "返回公告列表",
					"aria-label": "返回公告列表",
					disabled: T.value,
					onClick: Ee
				}, {
					default: V(() => [C(F(g), {
						name: "arrow-left",
						size: 16
					})]),
					_: 1
				}, 8, ["disabled"]),
				x("div", kn, [x("h2", null, P(t.articleId ? "编辑公告" : "新增公告"), 1), x("span", null, P(I.value?.source_locale || "zh-CN") + " · " + P(de.value), 1)]),
				x("div", An, [
					t.articleId && B.value ? (A(), v(F(p), {
						key: 0,
						size: "sm",
						disabled: w.value || E.value || T.value,
						onClick: a[0] ||= (e) => N.value = !0
					}, {
						default: V(() => [...a[26] ||= [S("删除公告", -1)]]),
						_: 1
					}, 8, ["disabled"])) : y("", !0),
					C(F(p), {
						size: "sm",
						disabled: w.value || E.value,
						onClick: a[1] ||= (e) => O.value = !0
					}, {
						icon: V(() => [C(F(g), {
							name: "search",
							size: 14
						})]),
						default: V(() => [a[27] ||= S("SEO 设置", -1)]),
						_: 1
					}, 8, ["disabled"]),
					z.value ? y("", !0) : (A(), v(F(p), {
						key: 1,
						size: "sm",
						disabled: w.value || E.value || T.value,
						onClick: De
					}, {
						icon: V(() => [C(F(g), {
							name: "save",
							size: 14
						})]),
						default: V(() => [a[28] ||= S("保存草稿", -1)]),
						_: 1
					}, 8, ["disabled"])),
					F(Z) ? (A(), b("span", jn, P(F(Z)), 1)) : y("", !0),
					!z.value && F(X) ? (A(), b("span", Mn, "还有 " + P(F(X)) + " 项待完善", 1)) : y("", !0),
					!z.value && R.value ? (A(), v(F(p), {
						key: 4,
						variant: "primary",
						size: "sm",
						disabled: w.value || E.value,
						loading: T.value,
						onClick: a[2] ||= (e) => ke(K.scheduled_local ? "scheduled" : "published")
					}, {
						icon: V(() => [C(F(g), {
							name: "arrow-up-to-line",
							size: 14
						})]),
						default: V(() => [S(P(K.scheduled_local ? "定时发布" : "发布"), 1)]),
						_: 1
					}, 8, ["disabled", "loading"])) : y("", !0)
				])
			]),
			w.value ? (A(), b("div", Nn, [C(F(g), {
				name: "loader-circle",
				class: "announcement-spin",
				size: 28
			}), a[29] ||= x("span", null, "正在读取公告资料...", -1)])) : E.value ? (A(), b("div", Pn, [C(F(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"]), C(F(p), { onClick: we }, {
				default: V(() => [...a[30] ||= [S("重新加载", -1)]]),
				_: 1
			})])) : (A(), b(se, { key: 2 }, [D.value ? (A(), b("div", Fn, [C(F(n), {
				type: "error",
				description: D.value,
				closable: !1
			}, null, 8, ["description"])])) : y("", !0), x("div", In, [x("aside", Ln, [C(F(l), {
				model: K,
				rules: F(Y),
				"label-position": "top",
				onSubmit: a[10] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "公告分类",
						prop: "category_id",
						error: F(he).category_id,
						required: ""
					}, {
						default: V(() => [C(F(re), {
							modelValue: be.value,
							"onUpdate:modelValue": a[3] ||= (e) => be.value = e,
							options: ye.value,
							placeholder: $.value ? "原分类：" + $.value.name + "（一级）" : "请选择二级分类",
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
					C(F(o), {
						label: "内容来源",
						prop: "content_source",
						error: F(he).content_source
					}, {
						default: V(() => [C(F(m), {
							modelValue: K.content_source,
							"onUpdate:modelValue": a[4] ||= (e) => K.content_source = e,
							maxlength: 160,
							disabled: W.value,
							"aria-label": "内容来源"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "作者署名",
						prop: "author_name",
						error: F(he).author_name
					}, {
						default: V(() => [C(F(m), {
							modelValue: K.author_name,
							"onUpdate:modelValue": a[5] ||= (e) => K.author_name = e,
							maxlength: 120,
							disabled: W.value,
							"aria-label": "作者署名"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "前端排序",
						prop: "sort_order",
						error: F(he).sort_order
					}, {
						default: V(() => [C(F(ne), {
							modelValue: K.sort_order,
							"onUpdate:modelValue": a[6] ||= (e) => K.sort_order = e,
							min: 0,
							max: 2147483647,
							precision: 0,
							disabled: W.value,
							"aria-label": "前端排序"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[32] ||= x("h3", null, "发布设置", -1),
					C(F(o), {
						label: "允许有帮助评价",
						prop: "helpful_enabled",
						error: F(he).helpful_enabled
					}, {
						default: V(() => [C(Pt, {
							modelValue: K.helpful_enabled,
							"onUpdate:modelValue": a[7] ||= (e) => K.helpful_enabled = e,
							disabled: W.value,
							label: "允许评价",
							"aria-label": "允许有帮助评价"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "启用状态",
						prop: "is_enabled",
						error: F(he).is_enabled
					}, {
						default: V(() => [C(Pt, {
							modelValue: K.is_enabled,
							"onUpdate:modelValue": a[8] ||= (e) => K.is_enabled = e,
							disabled: W.value,
							label: "已启用",
							"aria-label": "启用状态"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "计划发布时间（本地时区）",
						prop: "scheduled_local",
						error: F(he).scheduled_local
					}, {
						default: V(() => [C(F(m), {
							modelValue: K.scheduled_local,
							"onUpdate:modelValue": a[9] ||= (e) => K.scheduled_local = e,
							type: "datetime-local",
							disabled: W.value || !R.value,
							"aria-label": "计划发布时间"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					a[33] ||= x("p", { class: "article-editor__hint" }, " 不填时间则立即发布。源语言正文修改后，已有对应翻译将标记为待更新。 ", -1)
				]),
				_: 1
			}, 8, ["model", "rules"])]), x("main", Rn, [C(F(l), {
				model: K,
				rules: F(Y),
				"label-position": "top",
				onSubmit: a[14] ||= pe(() => {}, ["prevent"])
			}, {
				default: V(() => [
					C(F(o), {
						label: "标题",
						prop: "title",
						error: F(he).title,
						required: ""
					}, {
						default: V(() => [C(F(m), {
							modelValue: K.title,
							"onUpdate:modelValue": a[11] ||= (e) => K.title = e,
							maxlength: 255,
							disabled: W.value,
							placeholder: "输入公告标题",
							"aria-label": "公告标题"
						}, null, 8, ["modelValue", "disabled"])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "摘要",
						prop: "summary",
						error: F(he).summary
					}, {
						default: V(() => [H(x("textarea", {
							"onUpdate:modelValue": a[12] ||= (e) => K.summary = e,
							"aria-invalid": !!F(he).summary,
							class: "article-editor__textarea",
							rows: 3,
							maxlength: 1e4,
							disabled: W.value,
							"aria-label": "公告摘要"
						}, null, 8, zn), [[fe, K.summary]])]),
						_: 1
					}, 8, ["error"]),
					C(F(o), {
						label: "正文",
						prop: "body_html",
						error: F(he).body_html
					}, {
						default: V(() => [C(F(i), {
							modelValue: K.body_html,
							"onUpdate:modelValue": a[13] ||= (e) => K.body_html = e,
							readonly: z.value,
							disabled: T.value,
							"min-height": 420,
							"max-height": 760,
							"aria-label": "公告正文"
						}, {
							"image-upload": V(({ url: t, setUrl: n, setBusy: r }) => [C(e, {
								label: "正文图片",
								"model-value": t,
								upload: F(oe),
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
			C(F(u), {
				modelValue: O.value,
				"onUpdate:modelValue": a[18] ||= (e) => O.value = e,
				title: "SEO 设置",
				width: "540px",
				"close-on-click-modal": !1
			}, {
				footer: V(() => [C(F(p), {
					variant: "primary",
					onClick: a[17] ||= (e) => O.value = !1
				}, {
					default: V(() => [...a[34] ||= [S("确定", -1)]]),
					_: 1
				})]),
				default: V(() => [C(F(l), {
					model: K,
					rules: F(Y),
					"label-position": "top",
					onSubmit: a[16] ||= pe(() => {}, ["prevent"])
				}, {
					default: V(() => [C(F(o), {
						label: "SEO 描述",
						prop: "seo_description",
						error: F(he).seo_description
					}, {
						default: V(() => [H(x("textarea", {
							ref_key: "seoInput",
							ref: J,
							"onUpdate:modelValue": a[15] ||= (e) => K.seo_description = e,
							"aria-invalid": !!F(he).seo_description,
							class: "article-editor__textarea",
							rows: 5,
							maxlength: 2e3,
							disabled: W.value,
							"aria-label": "SEO 描述"
						}, null, 8, Bn), [[fe, K.seo_description]])]),
						_: 1
					}, 8, ["error"])]),
					_: 1
				}, 8, ["model", "rules"])]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: N.value,
				"onUpdate:modelValue": a[20] ||= (e) => N.value = e,
				title: "确认删除",
				subtitle: `操作对象：${K.title || "未命名公告"}`,
				width: "460px",
				"panel-class": "announcement-delete-dialog",
				"close-on-click-modal": !1,
				"before-close": () => !T.value
			}, {
				"header-actions": V(() => [x("span", Vn, [C(F(g), {
					name: "shield-alert",
					size: 18,
					color: "var(--mm-color-danger)"
				})])]),
				footer: V(() => [C(F(p), {
					disabled: T.value,
					onClick: a[19] ||= (e) => N.value = !1
				}, {
					default: V(() => [...a[35] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "warning",
					loading: T.value,
					onClick: U
				}, {
					default: V(() => [...a[36] ||= [S("确认删除", -1)]]),
					_: 1
				}, 8, ["loading"])]),
				default: V(() => [C(F(n), {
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
			C(F(u), {
				modelValue: k.value,
				"onUpdate:modelValue": a[23] ||= (e) => k.value = e,
				title: "放弃未保存的修改？",
				width: "360px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[21] ||= (e) => k.value = !1 }, {
					default: V(() => [...a[37] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: a[22] ||= (e) => h("close")
				}, {
					default: V(() => [...a[38] ||= [S("放弃修改", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"]),
			C(F(u), {
				modelValue: j.value,
				"onUpdate:modelValue": a[25] ||= (e) => j.value = e,
				title: "将公告转为草稿？",
				subtitle: "当前发布或定时发布状态将被取消。",
				width: "420px"
			}, {
				footer: V(() => [C(F(p), { onClick: a[24] ||= (e) => j.value = !1 }, {
					default: V(() => [...a[39] ||= [S("取消", -1)]]),
					_: 1
				}), C(F(p), {
					variant: "primary",
					onClick: Oe
				}, {
					default: V(() => [...a[40] ||= [S("转为草稿", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, Dn));
	}
}), [["__scopeId", "data-v-864d1d52"]]), Un = { class: "announcement-articles" }, Wn = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { hasPermission: t } = G(), { formatDateTime: n } = G(), { announcementPublishStates: r, announcementCategoryLabel: i, getAnnouncementList: a, getAnnouncementMetadata: o } = yn(), s = M(!1), c = M(), l = (e) => t([`cms_announcement:${e}`]), u = M(), d = ge(o, (e) => {
			u.value = e;
		}), ne = [
			...Z(),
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
		return (e, t) => (A(), b("div", Un, [s.value ? (A(), v(Hn, {
			key: 0,
			"article-id": c.value,
			onClose: t[0] ||= (e) => s.value = !1,
			onSaved: h
		}, null, 8, ["article-id"])) : y("", !0), H(C(F(ee), D(F(ie), {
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
			"cell-cms_source_type": V(({ row: e }) => [C(Q, { "source-type": e.cms_source_type ?? null }, null, 8, ["source-type"])]),
			"toolbar-actions": V(() => [l("add") ? (A(), v(F(p), {
				key: 0,
				variant: "primary",
				size: "sm",
				onClick: t[1] ||= (e) => m()
			}, {
				icon: V(() => [C(F(g), {
					name: "plus",
					size: 14
				})]),
				default: V(() => [t[2] ||= S("新增公告", -1)]),
				_: 1
			})) : y("", !0)]),
			"cell-publish_status": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.publish_status === "published" ? "success" : "warning"
			}, {
				default: V(() => [S(P(F(r).find((t) => t.value === e.publish_status)?.label), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-is_enabled": V(({ row: e }) => [C(F(oe), {
				size: "sm",
				effect: "soft",
				type: e.is_enabled ? "success" : "danger"
			}, {
				default: V(() => [S(P(e.is_enabled ? "已启用" : "已停用"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-publish_time": V(({ row: e }) => [S(P(F(n)(e.published_at || e.scheduled_at)), 1)]),
			"cell-actions": V(({ row: e }) => [C(F(p), {
				size: "sm",
				"icon-only": "",
				title: l("edit") ? "编辑公告" : "公告详情",
				"aria-label": l("edit") ? "编辑公告" : "公告详情",
				onClick: (t) => m(e.id)
			}, {
				default: V(() => [C(F(g), {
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
		}, 16), [[z, !s.value]])]));
	}
}), [["__scopeId", "data-v-49e169a2"]]);
//#endregion
//#region src/cms/api/content/translations.ts
function Gn() {
	let e = G().request, t = "/cms/translations";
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
function Kn() {
	if (typeof crypto.randomUUID == "function") return crypto.randomUUID();
	let e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
var qn = (e, t) => t > 0 ? Math.min(100, Math.round(e / t * 100)) : 0, Jn = (e, t) => `${e}:${t}`;
function Yn(e, t) {
	return e ? e.fields.flatMap((e) => e.translations.flatMap((n) => {
		let r = t[Jn(e.key, n.locale)] ?? n.text;
		return r === n.text ? [] : [{
			field_name: e.key,
			locale: n.locale,
			text: r,
			source_hash: e.source_hash,
			row_version: n.row_version
		}];
	})) : [];
}
function Xn(e) {
	return Object.fromEntries(e.fields.flatMap((e) => e.translations.map((t) => [Jn(e.key, t.locale), t.text])));
}
function Zn(e) {
	return e?.translations.filter((e) => e.status === "ready").length ?? 0;
}
var Qn = (e) => !!e && ["queued", "running"].includes(e.status), $n = {
	queued: "等待处理",
	running: "翻译中",
	succeeded: "翻译完成",
	partial_failed: "部分未完成",
	failed: "翻译未完成",
	cancelled: "已取消"
}, er = {
	draft: "草稿",
	scheduled: "定时发布",
	published: "已发布"
};
function tr(e) {
	if (e && typeof e == "object") {
		let t = e;
		return Object.values(t.errors || {}).flat()[0] || t.msg || t.message || "操作失败，请稍后重试";
	}
	return "操作失败，请稍后重试";
}
//#endregion
//#region src/cms/views/content/localization/translations/index.vue?vue&type=script&setup=true&lang.ts
var nr = ["aria-busy"], rr = { class: "translation-toolbar surface" }, ir = { class: "translation-title" }, ar = { class: "translation-title__icon" }, or = { class: "translation-progress" }, sr = { class: "translation-toolbar__actions" }, cr = { class: "source-language" }, lr = {
	key: 3,
	class: "translation-job surface",
	role: "status"
}, ur = { key: 0 }, dr = { key: 1 }, fr = ["title"], pr = {
	class: "language-overview surface",
	"aria-label": "目标语言完成度"
}, mr = [
	"disabled",
	"title",
	"onClick"
], hr = {
	class: "module-bar surface",
	"aria-label": "翻译内容模块"
}, gr = { class: "module-count" }, _r = { class: "translation-workspace surface" }, vr = { class: "content-browser" }, yr = { class: "content-browser__header" }, br = ["aria-busy"], xr = {
	key: 0,
	class: "region-status",
	role: "status"
}, Sr = [
	"aria-current",
	"disabled",
	"onClick"
], Cr = { class: "content-item__text" }, wr = ["title"], Tr = {
	key: 0,
	class: "region-status"
}, Er = { class: "content-browser__footer" }, Dr = ["aria-busy"], Or = {
	key: 0,
	class: "editor-state",
	role: "status"
}, kr = { class: "translation-editor__header" }, Ar = { class: "translation-editor__title" }, jr = { key: 0 }, Mr = ["title"], Nr = { class: "source-field" }, Pr = { class: "section-heading" }, Fr = [
	"value",
	"rows",
	"aria-label"
], Ir = { class: "section-heading target-heading" }, Lr = {
	key: 0,
	class: "empty-source"
}, Rr = {
	key: 1,
	class: "empty-source"
}, zr = ["data-locale"], Br = { class: "target-field__heading" }, Vr = ["for"], Hr = {
	key: 0,
	class: "status-stale"
}, Ur = {
	key: 1,
	class: "status-ready"
}, Wr = [
	"id",
	"onUpdate:modelValue",
	"rows",
	"maxlength",
	"disabled",
	"dir",
	"placeholder"
], Gr = { class: "target-field__count" }, Kr = {
	key: 2,
	class: "editor-state"
}, qr = { class: "job-confirm" }, Jr = /*#__PURE__*/ h(/* @__PURE__ */ w({
	__name: "index",
	setup(e) {
		let { cancelTranslationJob: i, createTranslationJob: l, getTranslationDetail: ee, getTranslationJob: te, getTranslationList: ne, getTranslationMetadata: ae, getTranslationSettings: f, saveTranslations: h, saveTranslationSettings: w, testTranslationConnection: T } = Gn(), { hasPermission: E } = G(), D = M(), j = M(""), ue = M("news:content"), de = M([]), I = M(), L = M(""), R = M("title"), z = M(""), B = M(""), pe = M(1), W = M(0), K = M({}), q = M(!1), J = M(!1), Y = M(!1), he = M(!1), X = M(""), Z = M(""), ge = M(), Q = M(null), _e = M(!1), ve = M(!1), ye = {
			load: () => f(j.value, Ae.signal),
			save: (e, t) => {
				if (Le.value) throw Error("请先保存或放弃当前译文修改，再修改配置。");
				return w(e, t);
			},
			testConnection: (e, t) => T(e.space_id, e.space_revision, t)
		}, $ = M(!1), be = M("field"), xe = M([]), Se = M(""), Ce = M(!1), we = M(!1), Te, Ee, De, Oe, ke, Ae = new AbortController(), je, Me = "", Ne = _(() => E(["cms_translation:edit"])), Pe = _(() => E(["cms_translation:config"])), Fe = _(() => E(["cms_translation:translate"])), Ie = _(() => he.value || ve.value || Ce.value), Le = _(() => Yn(I.value, K.value).length > 0), Re = _(() => qn(D.value?.done || 0, D.value?.total || 0)), ze = _(() => ({
			space_id: j.value,
			module: ue.value.split(":")[0],
			kind: ue.value.endsWith(":category") ? "category" : "content"
		})), Be = _(() => D.value?.spaces.map((e) => ({
			label: e.label + (e.is_enabled ? "" : "（已停用）"),
			value: e.id
		})) || []), Ve = _(() => D.value?.locales.filter((e) => e.code !== D.value?.source_locale) || []), He = _(() => Ve.value.map((e) => ({
			label: `${e.flag} ${e.label}`,
			value: e.code
		}))), Ue = _(() => D.value?.locales.map((e) => ({
			label: `${e.label} · ${e.code}`,
			value: e.code
		})) || []), We = _(() => He.value.filter((e) => Ze(String(e.value)))), Ge = _(() => D.value?.locales.find((e) => e.code === D.value?.source_locale)?.label || D.value?.source_locale || "简体中文"), Ke = _(() => I.value?.fields.find((e) => e.key === R.value)), qe = _(() => {
			let e = D.value?.modules.find((e) => e.key === ue.value);
			return e?.kind === "category" ? `${D.value?.modules.find((t) => t.module === e.module && t.kind === "content")?.label || ""}分类` : e?.label || "新闻";
		}), Je = _(() => {
			let e = [];
			for (let t of D.value?.modules || []) {
				let n = e.find((e) => e[0].module === t.module);
				n ? n.push(t) : e.push([t]);
			}
			return e;
		}), Ye = _(() => !!j.value && D.value?.space_enabled && !!D.value.target_locales.length && !Qn(Q.value) && !Ie.value && !Le.value && !q.value && !J.value), Xe = _(() => Q.value ? qn([
			"succeeded",
			"skipped",
			"cancelled"
		].reduce((e, t) => e + (Q.value?.counts[t] || 0), 0) + (Qn(Q.value) ? 0 : Q.value.counts.failed || 0), Q.value.total) : 0), Ze = (e) => D.value?.target_locales.includes(e) ?? !1, Qe = (e) => D.value?.locales.find((t) => t.code === e), $e = (e) => ({
			news: "file-text",
			academy: "landmark",
			help: "info",
			announcement: "megaphone"
		})[e] || "info";
		function et(e) {
			Ie.value || (Le.value ? (Te = e, we.value = !0) : e());
		}
		function tt() {
			let e = Te;
			Te = void 0, we.value = !1, K.value = I.value ? Xn(I.value) : {}, e?.();
		}
		function nt() {
			we.value = !1, Te = void 0, ke?.(!1), ke = void 0;
		}
		function rt(e) {
			e !== j.value && et(() => {
				j.value = e, z.value = "", B.value = "", pe.value = 1, Q.value = null, ct();
			});
		}
		function it(e) {
			e.available && ue.value !== e.key && et(() => {
				ue.value = e.key, z.value = "", B.value = "", pe.value = 1, ut();
			});
		}
		function at(e) {
			et(() => {
				pe.value = e, ut();
			});
		}
		function ot() {
			et(() => {
				B.value = z.value.trim(), pe.value = 1, ut();
			});
		}
		function st(e) {
			e !== L.value && et(() => {
				dt(e);
			});
		}
		async function ct() {
			Oe?.abort();
			let e = Oe = new AbortController();
			q.value = !0, X.value = "";
			try {
				let t = await ae(j.value || void 0, e.signal);
				if (e.signal.aborted) return;
				D.value = t, j.value = t.space_id || "", await ut(), vt();
			} catch (t) {
				e.signal.aborted || (X.value = tr(t));
			} finally {
				e.signal.aborted || (q.value = !1);
			}
		}
		async function lt() {
			let e = j.value;
			if (e) try {
				let t = await ae(e, Ae.signal);
				e === j.value && (D.value = t);
			} catch {}
		}
		async function ut() {
			Ee?.abort(), De?.abort();
			let e = Ee = new AbortController();
			if (J.value = !0, Y.value = !1, I.value = void 0, L.value = "", K.value = {}, X.value = "", !j.value) {
				de.value = [], W.value = 0, J.value = !1;
				return;
			}
			let t = { ...ze.value };
			try {
				let n = await ne(t, B.value, pe.value, e.signal);
				if (e.signal.aborted) return;
				de.value = n.lists, W.value = n.count, de.value[0] && await dt(de.value[0].id);
			} catch (t) {
				e.signal.aborted || (de.value = [], W.value = 0, X.value = tr(t));
			} finally {
				e.signal.aborted || (J.value = !1);
			}
		}
		async function dt(e) {
			De?.abort();
			let t = De = new AbortController();
			Y.value = !0, L.value = e, I.value = void 0, K.value = {}, X.value = "";
			try {
				let n = await ee({ ...ze.value }, e, t.signal);
				if (t.signal.aborted) return;
				I.value = n, K.value = Xn(n), n.fields.some((e) => e.key === R.value) || (R.value = n.fields[0]?.key || ""), ge.value?.scrollTo({ top: 0 });
			} catch (e) {
				t.signal.aborted || (X.value = tr(e));
			} finally {
				t.signal.aborted || (Y.value = !1);
			}
		}
		async function ft() {
			if (!I.value || !Ne.value || Ie.value) return;
			let e = Yn(I.value, K.value);
			if (e.length) {
				if (e.some((e) => !e.text.trim())) {
					X.value = "译文不能为空；未翻译的语言请保持未填写。";
					return;
				}
				he.value = !0, X.value = "";
				try {
					let t = await h({ ...ze.value }, I.value.id, e);
					I.value = t, K.value = Xn(t);
					let n = de.value.findIndex((e) => e.id === t.id);
					n >= 0 && (de.value[n] = t), d.success("翻译已保存"), lt();
				} catch (e) {
					X.value = tr(e);
				} finally {
					he.value = !1;
				}
			}
		}
		async function pt(e) {
			Z.value = e, await O();
			let t = ge.value?.querySelector(`[data-locale="${e}"]`);
			t?.scrollIntoView({
				block: "nearest",
				behavior: "smooth"
			}), t?.querySelector("textarea")?.focus();
		}
		function mt() {
			Pe.value && j.value && !Le.value ? _e.value = !0 : Le.value && d.warning("请先保存或放弃当前译文修改，再修改配置。");
		}
		function ht(e) {
			be.value = e, xe.value = [...D.value?.target_locales || []], Se.value = "", Me = Kn(), $.value = !0;
		}
		async function gt() {
			if (!(!xe.value.length || Ce.value)) {
				Ce.value = !0, Se.value = "";
				try {
					let e = await l({ ...ze.value }, {
						request_key: Me,
						target_locales: xe.value,
						...be.value === "field" ? {
							id: L.value,
							field_name: R.value
						} : { keyword: B.value }
					});
					Q.value = e.job, $.value = !1, d.success("翻译任务已提交"), _t();
				} catch (e) {
					Se.value = tr(e);
				} finally {
					Ce.value = !1;
				}
			}
		}
		function _t() {
			clearTimeout(je), Qn(Q.value) && (je = setTimeout(() => {
				vt();
			}, 3e3));
		}
		async function vt() {
			let e = j.value;
			if (!e || Ae.signal.aborted) return;
			let t = Qn(Q.value);
			try {
				let n = await te(e, Ae.signal);
				if (e !== j.value) return;
				Q.value = n.job, t && !Qn(Q.value) && (await lt(), !Le.value && !Ie.value && L.value && await dt(L.value));
			} catch {}
			_t();
		}
		async function yt() {
			if (Q.value) try {
				let e = await i(j.value, Q.value.id);
				Q.value = e.job, clearTimeout(je), lt();
			} catch (e) {
				X.value = tr(e);
			}
		}
		function bt(e) {
			(Le.value || Ie.value) && (e.preventDefault(), e.returnValue = "");
		}
		return me(() => !Le.value && !Ie.value || !Ie.value && new Promise((e) => {
			ke?.(!1), ke = e, Te = () => {
				ke = void 0, e(!0);
			}, we.value = !0;
		})), le(() => {
			window.addEventListener("beforeunload", bt), ct();
		}), ce(() => {
			ke?.(!1), Ae.abort(), Ee?.abort(), De?.abort(), Oe?.abort(), clearTimeout(je), window.removeEventListener("beforeunload", bt);
		}), (e, i) => (A(), b("section", {
			class: "translations-page",
			"aria-label": "多语言翻译管理",
			"aria-busy": q.value
		}, [
			x("header", rr, [x("div", ir, [x("span", ar, [C(F(g), {
				name: "globe",
				size: 21
			})]), x("div", null, [i[15] ||= x("h1", null, "语言翻译管理", -1), x("div", or, [
				x("strong", null, P(Re.value) + "%", 1),
				C(F(c), {
					percentage: Re.value,
					"show-text": !1,
					"stroke-width": 4,
					"aria-label": "全部翻译完成度"
				}, null, 8, ["percentage"]),
				x("span", null, P(D.value?.done.toLocaleString() || 0) + " / " + P(D.value?.total.toLocaleString() || 0) + " 个目标字段", 1)
			])])]), x("div", sr, [
				C(F(re), {
					"model-value": j.value,
					options: Be.value,
					size: "sm",
					disabled: q.value || Ie.value,
					placeholder: "内容空间",
					"aria-label": "内容空间",
					"onUpdate:modelValue": i[0] ||= (e) => rt(String(e))
				}, null, 8, [
					"model-value",
					"options",
					"disabled"
				]),
				x("span", cr, [i[16] ||= S("内容源语言 ", -1), x("b", null, P(Ge.value), 1)]),
				Pe.value ? (A(), v(F(t), {
					key: 0,
					disabled: !j.value || Ie.value,
					onClick: mt
				}, null, 8, ["disabled"])) : y("", !0),
				Fe.value ? (A(), v(F(p), {
					key: 1,
					size: "sm",
					disabled: !Ye.value,
					onClick: i[1] ||= (e) => ht("batch")
				}, {
					icon: V(() => [C(F(g), {
						name: "rocket",
						size: 14
					})]),
					default: V(() => [i[17] ||= S("批量翻译", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Fe.value ? (A(), v(F(p), {
					key: 2,
					size: "sm",
					disabled: !Ye.value || !I.value || !Ke.value?.translatable,
					onClick: i[2] ||= (e) => ht("field")
				}, {
					icon: V(() => [C(F(g), {
						name: "globe",
						size: 14
					})]),
					default: V(() => [i[18] ||= S("翻译当前字段", -1)]),
					_: 1
				}, 8, ["disabled"])) : y("", !0),
				Ne.value ? (A(), v(F(p), {
					key: 3,
					size: "sm",
					variant: "primary",
					loading: he.value,
					disabled: !Le.value || Ie.value || !D.value?.space_enabled,
					onClick: ft
				}, {
					icon: V(() => [C(F(g), {
						name: "save",
						size: 14
					})]),
					default: V(() => [i[19] ||= S("保存翻译", -1)]),
					_: 1
				}, 8, ["loading", "disabled"])) : y("", !0)
			])]),
			X.value ? (A(), v(F(n), {
				key: 0,
				type: "error",
				closable: !0,
				onClose: i[3] ||= (e) => X.value = ""
			}, {
				default: V(() => [S(P(X.value), 1)]),
				_: 1
			})) : y("", !0),
			D.value && !D.value.space_enabled && j.value ? (A(), v(F(n), {
				key: 1,
				type: "warning"
			}, {
				default: V(() => [...i[20] ||= [S("当前内容空间已停用，仅可查看翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			D.value && !D.value.target_locales.length && j.value ? (A(), v(F(n), {
				key: 2,
				type: "info"
			}, {
				default: V(() => [...i[21] ||= [S("尚未启用目标语言，请在“翻译配置”中选择语言后开始翻译。", -1)]]),
				_: 1
			})) : y("", !0),
			Q.value ? (A(), b("div", lr, [
				C(F(g), {
					name: F(Qn)(Q.value) ? "loader-circle" : "info",
					size: 15
				}, null, 8, ["name"]),
				x("strong", null, P(F($n)[Q.value.status] || Q.value.status), 1),
				x("span", null, "任务 #" + P(Q.value.id), 1),
				C(F(c), {
					percentage: Xe.value,
					"show-text": !1,
					"stroke-width": 4
				}, null, 8, ["percentage"]),
				x("span", null, [
					S(P(Q.value.counts.succeeded || 0) + " / " + P(Q.value.total) + " 已完成", 1),
					Q.value.counts.failed ? (A(), b("span", ur, " · " + P(Q.value.counts.failed) + " 失败", 1)) : y("", !0),
					Q.value.counts.skipped ? (A(), b("span", dr, " · " + P(Q.value.counts.skipped) + " 冲突跳过", 1)) : y("", !0)
				]),
				F(Qn)(Q.value) && Fe.value ? (A(), v(F(p), {
					key: 0,
					size: "sm",
					variant: "text",
					disabled: Ie.value,
					onClick: yt
				}, {
					default: V(() => [...i[22] ||= [S("取消任务", -1)]]),
					_: 1
				}, 8, ["disabled"])) : (A(), v(F(p), {
					key: 1,
					size: "sm",
					variant: "text",
					onClick: i[4] ||= (e) => Q.value = null
				}, {
					default: V(() => [...i[23] ||= [S("收起", -1)]]),
					_: 1
				})),
				Q.value.errors.length ? (A(), b("span", {
					key: 2,
					class: "translation-job__error",
					title: Q.value.errors.map((e) => `${e.target_locale}: ${e.error_code}`).join("；")
				}, P(Q.value.errors[0].error_code) + "（可重新提交补翻）", 9, fr)) : y("", !0)
			])) : y("", !0),
			x("div", pr, [(A(!0), b(se, null, N(Ve.value, (e) => (A(), b("button", {
				key: e.code,
				type: "button",
				class: k(["language-card", {
					"is-active": Z.value === e.code,
					"is-disabled": !Ze(e.code)
				}]),
				disabled: !Ze(e.code),
				title: Ze(e.code) ? `${e.native}：${e.done} / ${e.total}` : "请在翻译配置中启用",
				onClick: (t) => pt(e.code)
			}, [
				x("span", null, P(e.flag), 1),
				x("span", null, P(e.label), 1),
				x("strong", null, P(Ze(e.code) ? F(qn)(e.done, e.total) + "%" : "未启用"), 1),
				C(F(c), {
					percentage: F(qn)(e.done, e.total),
					"show-text": !1,
					"stroke-width": 2
				}, null, 8, ["percentage"])
			], 10, mr))), 128))]),
			x("nav", hr, [(A(!0), b(se, null, N(Je.value, (e) => (A(), b("div", {
				key: e[0].module,
				class: "module-group"
			}, [(A(!0), b(se, null, N(e, (e) => (A(), v(F(p), {
				key: e.key,
				variant: ue.value === e.key ? "primary" : "text",
				plain: ue.value === e.key,
				size: "sm",
				disabled: !e.available || Ie.value,
				title: e.reason,
				"aria-pressed": ue.value === e.key,
				onClick: (t) => it(e)
			}, {
				default: V(() => [
					e.kind === "category" ? y("", !0) : (A(), v(F(g), {
						key: 0,
						name: $e(e.module),
						size: 14
					}, null, 8, ["name"])),
					S(P(e.label), 1),
					x("span", gr, P(e.count), 1)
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
			x("main", _r, [x("aside", vr, [
				x("div", yr, [x("div", null, [x("strong", null, P(qe.value), 1), x("span", null, P(W.value) + " 条" + P(ze.value.kind === "category" ? "分类" : "内容"), 1)]), C(F(m), {
					modelValue: z.value,
					"onUpdate:modelValue": i[5] ||= (e) => z.value = e,
					size: "sm",
					clearable: "",
					placeholder: "搜索内容",
					"aria-label": "搜索内容",
					onKeydown: U(ot, ["enter"])
				}, {
					prefix: V(() => [C(F(g), {
						name: "search",
						size: 14
					})]),
					_: 1
				}, 8, ["modelValue"])]),
				x("div", {
					class: "content-browser__list",
					"aria-busy": J.value
				}, [J.value ? (A(), b("p", xr, "加载内容中…")) : (A(), b(se, { key: 1 }, [(A(!0), b(se, null, N(de.value, (e) => (A(), b("button", {
					key: e.id,
					type: "button",
					class: k(["content-item", { "is-selected": L.value === e.id }]),
					"aria-current": L.value === e.id ? "true" : void 0,
					disabled: Ie.value,
					onClick: (t) => st(e.id)
				}, [x("span", Cr, [x("strong", { title: e.title }, P(e.title), 9, wr), x("small", null, P(F(er)[e.publish_status || ""] || "分类") + " · " + P(e.done) + "/" + P(e.total), 1)]), C(F(c), {
					type: "circle",
					percentage: F(qn)(e.done, e.total),
					"show-text": !1,
					size: 16,
					"stroke-width": 2,
					status: e.total && e.done === e.total ? "success" : "warning"
				}, null, 8, ["percentage", "status"])], 10, Sr))), 128)), de.value.length ? y("", !0) : (A(), b("p", Tr, P(B.value ? "没有匹配的内容" : "暂无可翻译内容"), 1))], 64))], 8, br),
				x("footer", Er, [
					C(F(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "上一页",
						disabled: pe.value <= 1 || J.value || Ie.value,
						onClick: i[6] ||= (e) => at(pe.value - 1)
					}, {
						default: V(() => [C(F(g), {
							name: "chevron-left",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"]),
					x("span", null, P(pe.value) + " / " + P(Math.max(1, Math.ceil(W.value / 30))), 1),
					C(F(p), {
						size: "sm",
						"icon-only": "",
						"aria-label": "下一页",
						disabled: pe.value * 30 >= W.value || J.value || Ie.value,
						onClick: i[7] ||= (e) => at(pe.value + 1)
					}, {
						default: V(() => [C(F(g), {
							name: "chevron-right",
							size: 14
						})]),
						_: 1
					}, 8, ["disabled"])
				])
			]), x("section", {
				class: "translation-editor",
				"aria-busy": Y.value
			}, [Y.value ? (A(), b("div", Or, [C(F(g), {
				name: "loader-circle",
				size: 28
			}), i[24] ||= x("p", null, "加载译文中…", -1)])) : I.value ? (A(), b(se, { key: 1 }, [x("header", kr, [x("div", Ar, [x("span", null, [S(P(qe.value) + " ", 1), Le.value ? (A(), b("em", jr, "有未保存修改")) : y("", !0)]), x("h2", { title: I.value.title }, P(I.value.title), 9, Mr)]), C(F(r), {
				modelValue: R.value,
				"onUpdate:modelValue": i[8] ||= (e) => R.value = e
			}, {
				default: V(() => [(A(!0), b(se, null, N(I.value.fields, (e) => (A(), v(F(a), {
					key: e.key,
					name: e.key,
					label: `${e.label} ${e.translatable ? F(Zn)(e) + "/" + e.translations.length : "—"}`
				}, null, 8, ["name", "label"]))), 128))]),
				_: 1
			}, 8, ["modelValue"])]), Ke.value ? (A(), b("div", {
				key: 0,
				class: "translation-editor__body",
				ref_key: "editorBody",
				ref: ge
			}, [
				x("section", Nr, [x("div", Pr, [x("strong", null, [S(P(Ge.value) + " ", 1), C(F(oe), {
					size: "sm",
					type: "primary",
					effect: "soft"
				}, {
					default: V(() => [...i[25] ||= [S("内容源语言", -1)]]),
					_: 1
				})]), i[26] ||= x("span", null, "只读原文", -1)]), x("textarea", {
					value: Ke.value.source,
					readonly: "",
					rows: Ke.value.key === "body_html" ? 5 : 2,
					class: "translation-textarea source-textarea",
					"aria-label": `原文${Ke.value.label}`
				}, null, 8, Fr)]),
				x("div", Ir, [i[27] ||= x("strong", null, "目标语言", -1), x("span", null, P(I.value.fields.find((e) => e.key === R.value)?.translations.length || 0) + " 种语言 · 手工修改后请保存", 1)]),
				Ke.value.translatable ? Ke.value.translations.length ? (A(), b("div", {
					key: 2,
					class: k(["target-grid", { "is-body": R.value === "body_html" }])
				}, [(A(!0), b(se, null, N(Ke.value.translations, (e) => (A(), b("div", {
					key: e.locale,
					class: k(["target-field", { "is-focused": Z.value === e.locale }]),
					"data-locale": e.locale
				}, [
					x("div", Br, [x("label", { for: `translation-${R.value}-${e.locale}` }, [S(P(Qe(e.locale)?.native || e.locale) + " ", 1), x("small", null, P(e.locale), 1)], 8, Vr), e.status === "stale" ? (A(), b("span", Hr, "原文已更新")) : e.status === "ready" ? (A(), b("span", Ur, P(e.method === "machine" ? "机器翻译" : "已保存"), 1)) : y("", !0)]),
					H(x("textarea", {
						id: `translation-${R.value}-${e.locale}`,
						"onUpdate:modelValue": (t) => K.value[F(Jn)(R.value, e.locale)] = t,
						class: "translation-textarea",
						rows: R.value === "body_html" ? 10 : 2,
						maxlength: Ke.value.max_length,
						disabled: !Ne.value || !D.value?.space_enabled || Ie.value,
						dir: e.locale === "ar" ? "rtl" : "auto",
						placeholder: `请输入${Qe(e.locale)?.native || e.locale}翻译${R.value === "body_html" ? "（HTML）" : ""}`
					}, null, 8, Wr), [[fe, K.value[F(Jn)(R.value, e.locale)]]]),
					x("div", Gr, P((K.value[F(Jn)(R.value, e.locale)] || "").length.toLocaleString()) + " / " + P(Ke.value.max_length.toLocaleString()), 1)
				], 10, zr))), 128))], 2)) : (A(), b("div", Rr, " 请先在“翻译配置”中启用目标语言。 ")) : (A(), b("div", Lr, [C(F(g), {
					name: "info",
					size: 18
				}), i[28] ||= S("原文字段为空，不参与翻译和完成度统计。 ", -1)]))
			], 512)) : y("", !0)], 64)) : (A(), b("div", Kr, [C(F(ie), { description: X.value ? "内容加载失败，可点击刷新重试" : "选择左侧内容开始翻译" }, null, 8, ["description"]), X.value ? (A(), v(F(p), {
				key: 0,
				size: "sm",
				onClick: ct
			}, {
				default: V(() => [...i[29] ||= [S("重新加载", -1)]]),
				_: 1
			})) : y("", !0)]))], 8, Dr)]),
			C(F(s), {
				modelValue: _e.value,
				"onUpdate:modelValue": i[9] ||= (e) => _e.value = e,
				actions: ye,
				locales: Ue.value,
				onBusy: i[10] ||= (e) => ve.value = e,
				onSaved: ct
			}, null, 8, ["modelValue", "locales"]),
			C(F(u), {
				modelValue: $.value,
				"onUpdate:modelValue": i[13] ||= (e) => $.value = e,
				title: be.value === "field" ? "翻译当前字段" : "批量翻译",
				subtitle: "Google Translate · 仅补齐缺失及原文已更新的译文",
				width: "520px",
				"close-on-click-modal": !1,
				"before-close": () => !Ce.value
			}, {
				footer: V(() => [C(F(p), {
					size: "sm",
					disabled: Ce.value,
					onClick: i[12] ||= (e) => $.value = !1
				}, {
					default: V(() => [...i[31] ||= [S("取消", -1)]]),
					_: 1
				}, 8, ["disabled"]), C(F(p), {
					variant: "primary",
					size: "sm",
					loading: Ce.value,
					disabled: !xe.value.length,
					onClick: gt
				}, {
					default: V(() => [...i[32] ||= [S("确认翻译", -1)]]),
					_: 1
				}, 8, ["loading", "disabled"])]),
				default: V(() => [x("div", qr, [
					x("p", null, P(be.value === "field" ? `当前内容的「${Ke.value?.label}」` : `当前空间「${qe.value}」${B.value ? "中匹配搜索条件的内容" : "全部内容"}`), 1),
					C(F(o), { label: "目标语言" }, {
						default: V(() => [C(F(re), {
							modelValue: xe.value,
							"onUpdate:modelValue": i[11] ||= (e) => xe.value = e,
							options: We.value,
							multiple: "",
							filterable: "",
							"max-tag-count": 5,
							disabled: Ce.value
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])]),
						_: 1
					}),
					C(F(n), { type: "warning" }, {
						default: V(() => [...i[30] ||= [S("内容将发送至 Google Translate，并可能产生翻译费用。已有有效译文不会覆盖；单次最多 200 条内容、5,000 个字段任务。后台任务需要已启动翻译 worker。", -1)]]),
						_: 1
					}),
					Se.value ? (A(), v(F(n), {
						key: 0,
						type: "error"
					}, {
						default: V(() => [S(P(Se.value), 1)]),
						_: 1
					})) : y("", !0)
				])]),
				_: 1
			}, 8, [
				"modelValue",
				"title",
				"before-close"
			]),
			C(F(u), {
				modelValue: we.value,
				"onUpdate:modelValue": i[14] ||= (e) => we.value = e,
				title: "有未保存的翻译",
				subtitle: "切换后将丢弃当前修改，是否继续？",
				width: "380px",
				onClose: nt
			}, {
				footer: V(() => [C(F(p), {
					size: "sm",
					onClick: nt
				}, {
					default: V(() => [...i[33] ||= [S("继续编辑", -1)]]),
					_: 1
				}), C(F(p), {
					size: "sm",
					variant: "warning",
					onClick: tt
				}, {
					default: V(() => [...i[34] ||= [S("放弃修改并继续", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, ["modelValue"])
		], 8, nr));
	}
}), [["__scopeId", "data-v-d03815fd"]]), Yr = {
	key: 0,
	class: "mm-cms-site"
}, Xr = ["disabled"], Zr = ["value"], Qr = {
	key: 1,
	role: "alert"
}, $r = {
	key: 2,
	role: "status"
}, ei = { key: 3 }, ti = ["disabled"], ni = /*#__PURE__*/ h(/* @__PURE__ */ w({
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
			"news/categories": Te,
			"news/list": Je,
			"academy/categories": nt,
			"academy/courses": Et,
			"help/categories": Vt,
			"help/articles": cn,
			"feedback/list": vn,
			"announcement/categories": En,
			"announcement/list": Wn,
			"localization/translations": Jr
		}, r = t.runtime.mode === "white_label" && !!t.runtime.resolveSiteInRequest, i = M(!1), a = M(0), o = M([]), s = M(""), c = M(""), l = M(t.runtime.mode === "white_label" && !r), ee = M(!1), u = _(() => o.value.find((e) => e.site_id === s.value)), te = _(() => n[t.page]), d = _(() => t.runtime.hasPermission([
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
		let oe = K(t.runtime, ae);
		B(s, () => {
			!r || ie || (oe.invalidate(), oe = K(t.runtime, ae, u.value?.space_id ?? null), a.value++);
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
		j(W, {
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
					oe.invalidate(), oe = K(t.runtime, ae, n.cms_context.space_id), ae(n.cms_context), a.value++;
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
		}), (t, n) => (A(), b("section", { class: k(["mm-cms-page", { "is-viewport": e.viewport }]) }, [e.runtime.mode === "white_label" && e.showSiteSelector && (!F(r) || i.value) ? (A(), b("header", Yr, [x("label", null, [n[1] ||= S("内容站点 ", -1), H(x("select", {
			"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
			disabled: l.value
		}, [(A(!0), b(se, null, N(o.value, (e) => (A(), b("option", {
			key: e.site_id,
			value: e.site_id
		}, P(e.label), 9, Zr))), 128))], 8, Xr), [[R, s.value]])]), n[2] ||= x("span", null, "各站点内容独立管理", -1)])) : y("", !0), c.value ? (A(), b("p", Qr, P(c.value), 1)) : l.value ? (A(), b("p", $r, "正在加载站点…")) : e.runtime.mode === "white_label" && (!F(r) || i.value) && !u.value?.space_id ? (A(), b("div", ei, [x("p", null, P(u.value ? "该站点尚未初始化内容空间。" : "暂无可管理的内容站点。"), 1), u.value && d.value ? (A(), b("button", {
			key: 0,
			type: "button",
			disabled: ee.value,
			onClick: m
		}, "初始化空内容空间", 8, ti)) : y("", !0)])) : (A(), v(de(te.value), { key: `${e.page}:${e.identityKey}:${F(r) ? a.value : u.value?.space_id ?? "platform"}` }))], 2));
	}
}), [["__scopeId", "data-v-f447749a"]]);
//#endregion
//#region src/cms/permission-tree.ts
function ri(e, t, n = "", r = 0) {
	let i = e.children ?? [], a = e.type === "C" && !!(e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:")), o = t(e), s = n ? `${n} / ${o}` : o, c = a || e.type === "M" && r > 0 ? s : n;
	return [...!i.length || a ? [{
		id: e.id,
		name: a || e.type === "A" && e.perms?.startsWith("cms_") ? s : o
	}] : [], ...i.flatMap((e) => ri(e, t, c, r + 1))];
}
function ii(e, t) {
	let n = new Set(t.map(String)), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		let t = e.children ?? [], o = (!t.length || e.type === "C" && (e.perms?.startsWith("cms_") || e.perms?.startsWith("whiteLabel:site:"))) && n.has(String(e.id));
		for (let e of t) a(e) && (o = !0);
		return o && !r.has(String(e.id)) && (r.add(String(e.id)), i.push(e.id)), !!o;
	}
	return e.forEach(a), i;
}
//#endregion
export { ni as MmCmsPage, e as MmMediaUpload, ri as cmsPermissionItems, ii as cmsPermissionSubmission, f as createMediaUploader };

//# sourceMappingURL=cms.js.map