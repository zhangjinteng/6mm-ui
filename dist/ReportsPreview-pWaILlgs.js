import { Ur as e } from "./src-DrRnm031.js";
import { u as t } from "./Loading-CnGgDnDT.js";
import { d as n, f as r, i } from "./Table-CQmTL228.js";
import { n as a } from "./session-book-dragbaeW.js";
import { n as o, r as s, t as c } from "./finance.css_vue_type_style_index_0_src_true_lang-BYUnNNMW.js";
import { n as l } from "./navigation-vJI9qK4-.js";
import { Fragment as u, computed as d, createBlock as f, createCommentVNode as p, createElementBlock as m, createElementVNode as h, createTextVNode as g, createVNode as _, defineComponent as v, openBlock as y, ref as b, renderList as x, toDisplayString as S, unref as C, watch as w, withCtx as T } from "vue";
//#region src/components/copy-workspace/report-data.ts
var E = (e) => Math.round(Number(e || 0) * 100), D = (e) => (e / 100).toFixed(2);
function O(e, t, n) {
	let r = t === "copy-share-report", i = /* @__PURE__ */ new Map(), a = Array.isArray(n.dates) ? n.dates : [], o = String(n.keyword || "").trim().toLowerCase();
	function s(e, r, s, c) {
		let l = r.slice(0, 10);
		if (a[0] && l < a[0] || a[1] && l > a[1] || n.business && n.business !== e.business || n.owner && n.owner !== e.ownerId || o && ![
			e.uid,
			e.leaderUid,
			e.leaderId,
			e.nickname
		].some((e) => e.toLowerCase().includes(o))) return;
		let u = n.interval === "month" ? l.slice(0, 7) : l, d = t === "copy-user-report" ? e.uid : t === "copy-leader-report" ? e.nickname + " · " + e.leaderUid : "", f = [
			u,
			e.ownerId,
			e.business,
			d
		].join("|"), p = i.get(f);
		p || (p = {
			period: u,
			identity: d,
			owner: e.ownerName,
			business: e.business,
			orders: 0,
			closed: 0,
			wins: 0,
			volume: 0,
			stake: 0,
			net: 0,
			due: 0,
			paid: 0,
			recovery: 0,
			batches: 0,
			skipped: 0,
			pending: 0,
			users: /* @__PURE__ */ new Set(),
			details: /* @__PURE__ */ new Map()
		}, i.set(f, p)), p.users.add(e.uid), p.details.set(s + e.id, {
			id: e.id,
			page: s,
			time: r
		}), c(p);
	}
	if (r) {
		let t = new Map(e.settlements.map((e) => [e.id, e]));
		for (let t of e.settlements) s(t, t.time, "copy-settlements", (e) => {
			e.batches++, e.due += E(t.due), e.recovery += E(t.recovery);
		});
		for (let n of e.ledger) {
			let e = t.get(n.settlement);
			n.entry === "带单员分润入账" && e && s({
				...n,
				uid: e.uid
			}, n.time, "asset-copy-ledger", (e) => {
				e.paid += E(n.amount);
			});
		}
	} else {
		for (let t of e.followOrders) s(t, t.time, "copy-follow-orders", (e) => {
			e.orders++, t.business === "合约" ? e.volume += E(t.volume) : e.stake += E(t.amount);
		}), t.end && s(t, t.end, "copy-follow-orders", (e) => {
			e.closed++, e.net += E(t.pnl), Number(t.pnl) > 0 && e.wins++;
		});
		for (let t of e.executions) t.status !== "已生成订单" && s(t, t.time, "copy-executions", (e) => {
			t.status === "已跳过" && e.skipped++, (t.status === "待核查" || t.status === "核查中") && e.pending++;
		});
	}
	return Array.from(i, ([e, t]) => ({
		id: e,
		period: t.period,
		identity: t.identity,
		owner: t.owner,
		business: t.business,
		users: t.users.size,
		orders: t.orders,
		closed: t.closed,
		volume: D(t.volume),
		stake: D(t.stake),
		net: D(t.net),
		winRate: t.closed ? (100 * t.wins / t.closed).toFixed(2) + "%" : "—",
		skipped: t.skipped,
		pending: t.pending,
		batches: t.batches,
		due: D(t.due),
		paid: D(t.paid),
		recovery: D(t.recovery),
		details: [...t.details.values()]
	})).sort((e, t) => t.period.localeCompare(e.period) || e.id.localeCompare(t.id));
}
//#endregion
//#region src/components/copy-workspace/ReportsPreview.vue?vue&type=script&setup=true&lang.ts
var k = { class: "cw-fin" }, A = ["aria-label"], j = ["onClick"], M = { class: "cw-dl" }, N = ["onClick"], P = /* @__PURE__ */ v({
	__name: "ReportsPreview",
	props: {
		host: {},
		page: {}
	},
	emits: ["navigate"],
	setup(v, { emit: E }) {
		let D = v, P = E, { locale: F } = t(), I = d(() => F.value === "en-US"), L = (e, t) => I.value ? t : e, R = l.filter((e) => e.screen === "reports"), z = d(() => {
			let e = R.find((e) => e.id === D.page);
			return L(e.name, e.en);
		}), B = a(() => D.host), V = b({}), H = b({}), U = b(1), W = b(20), G = b(""), K = d(() => O(B.value, D.page, H.value)), q = d(() => K.value.slice((U.value - 1) * W.value, U.value * W.value)), J = d(() => K.value.find((e) => e.id === G.value)), Y = d(() => D.page === "copy-share-report"), X = d(() => [
			{
				key: "dates",
				type: "date-range",
				label: L("统计日期", "Date range")
			},
			c("interval", L("统计粒度", "Interval"), [["day", L("按日", "Day")], ["month", L("按月", "Month")]]),
			c("business", L("业务", "Product"), [["合约", L("合约", "Futures")], ["预测", L("预测", "Prediction")]]),
			...D.host === "platform" ? [c("owner", L("归属名称", "Owner"), [...new Map(B.value.followOrders.map((e) => [e.ownerId, e.ownerName])).entries()])] : [],
			{
				key: "keyword",
				type: "keyword",
				label: L("搜索", "Search"),
				placeholder: L("用户 UID / 带单员", "User UID / lead trader")
			}
		]), Z = d(() => {
			let e = [[
				"period",
				"统计周期",
				"Period"
			]];
			return D.host === "platform" && e.push([
				"owner",
				"归属名称",
				"Owner"
			]), D.page === "copy-leader-report" && e.push([
				"identity",
				"带单员 / UID",
				"Leader / UID",
				172
			]), D.page === "copy-user-report" && e.push([
				"identity",
				"跟单用户 UID",
				"Follower UID"
			]), e.push([
				"business",
				"业务",
				"Product"
			], [
				"users",
				"跟单人数",
				"Followers"
			]), Y.value ? e.push([
				"batches",
				"结算批次",
				"Batches"
			], [
				"recovery",
				"弥补亏损(U)",
				"Loss recovery (U)"
			], [
				"due",
				"应分润(U)",
				"Due (U)"
			], [
				"paid",
				"实际入账(U)",
				"Paid (U)"
			]) : e.push([
				"orders",
				"跟单订单数",
				"Copy orders"
			], [
				"closed",
				"已结束订单",
				"Closed orders"
			], [
				"volume",
				"合约成交额(U)",
				"Futures volume (U)"
			], [
				"stake",
				"预测下注额(U)",
				"Prediction stake (U)"
			], [
				"net",
				"已实现净盈亏(U)",
				"Realized net P&L (U)"
			], [
				"winRate",
				"胜率",
				"Win rate"
			], [
				"skipped",
				"执行跳过",
				"Skipped"
			], [
				"pending",
				"待核查",
				"Pending review"
			]), s(e, I.value);
		});
		function Q(e) {
			H.value = { ...e }, U.value = 1, G.value = "";
		}
		w(() => [D.host, D.page], () => {
			V.value = { interval: "day" }, Q(V.value);
		}, { immediate: !0 });
		function $(e, t) {
			G.value = "", P("navigate", e, t);
		}
		return (t, a) => (y(), m("section", k, [
			h("header", null, [h("h1", null, S(z.value), 1), _(C(r), { type: "info" }, {
				default: T(() => [g(S(L("示例预览", "Preview data")), 1)]),
				_: 1
			})]),
			h("nav", {
				class: "cw-actions",
				"aria-label": L("跟单报表", "Copy trading reports")
			}, [(y(!0), m(u, null, x(C(R), (e) => (y(), f(C(n), {
				key: e.id,
				size: "sm",
				variant: e.id === v.page ? "primary" : "default",
				onClick: (t) => $(e.id)
			}, {
				default: T(() => [g(S(L(e.name, e.en)), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128))], 8, A),
			_(C(e), {
				"aria-label": z.value,
				columns: Z.value,
				data: q.value,
				"row-key": "id",
				total: K.value.length,
				"current-page": U.value,
				"onUpdate:currentPage": a[1] ||= (e) => U.value = e,
				"page-size": W.value,
				"onUpdate:pageSize": a[2] ||= (e) => W.value = e,
				filters: V.value,
				"onUpdate:filters": a[3] ||= (e) => V.value = e,
				"query-fields": X.value,
				refreshable: !1,
				"auto-refreshable": !1,
				onQuery: Q,
				onReset: Q
			}, {
				"toolbar-actions": T(() => [_(C(n), {
					size: "sm",
					onClick: a[0] ||= (e) => C(o)(z.value, Z.value, K.value)
				}, {
					default: T(() => [g(S(L("导出", "Export")), 1)]),
					_: 1
				})]),
				"cell-period": T(({ row: e }) => [h("button", {
					class: "cw-link",
					onClick: (t) => G.value = e.id
				}, S(e.period), 9, j)]),
				_: 1
			}, 8, [
				"aria-label",
				"columns",
				"data",
				"total",
				"current-page",
				"page-size",
				"filters",
				"query-fields"
			]),
			_(C(i), {
				"model-value": !!J.value,
				title: z.value + " · " + (J.value?.period || ""),
				size: "min(680px,96vw)",
				"onUpdate:modelValue": a[4] ||= (e) => {
					e || (G.value = "");
				}
			}, {
				default: T(() => [J.value ? (y(), m(u, { key: 0 }, [
					h("dl", M, [(y(!0), m(u, null, x(Z.value, (e) => (y(), m(u, { key: e.key }, [h("dt", null, S(e.title), 1), h("dd", null, S(J.value[e.key]), 1)], 64))), 128))]),
					h("h3", null, S(L("关联明细", "Source records")), 1),
					h("ul", null, [(y(!0), m(u, null, x(J.value.details, (e) => (y(), m("li", { key: e.id }, [h("button", {
						class: "cw-link",
						onClick: (t) => $(e.page, e.id)
					}, S(e.id), 9, N), g(" · " + S(e.time), 1)]))), 128))])
				], 64)) : p("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
});
//#endregion
export { P as default };

//# sourceMappingURL=ReportsPreview-pWaILlgs.js.map