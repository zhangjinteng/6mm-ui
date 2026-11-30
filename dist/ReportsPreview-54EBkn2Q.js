import { Ur as e } from "./src-RILchNJr.js";
import { u as t } from "./Loading-DsPriS-4.js";
import { g as n, i as r } from "./Table-DtyEP2hl.js";
import { n as i, r as a, t as o } from "./finance-view-CjbuMIaH.js";
/* empty css                                                          */
import { t as s } from "./data-Czci7yd1.js";
import { n as c } from "./navigation-B01eDV0w.js";
import { Fragment as l, computed as u, createBlock as d, createCommentVNode as f, createElementBlock as p, createElementVNode as m, createTextVNode as h, createVNode as g, defineComponent as _, openBlock as v, ref as y, renderList as b, toDisplayString as x, unref as S, watch as C, withCtx as w } from "vue";
//#region src/components/copy-workspace/report-data.ts
var T = (e) => Math.round(Number(e || 0) * 100), E = (e) => (e / 100).toFixed(2);
function D(e, t, n) {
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
			e.batches++, e.due += T(t.due), e.recovery += T(t.recovery);
		});
		for (let n of e.ledger) {
			let e = t.get(n.settlement);
			n.entry === "带单员分润入账" && e && s({
				...n,
				uid: e.uid
			}, n.time, "asset-copy-ledger", (e) => {
				e.paid += T(n.amount);
			});
		}
	} else {
		for (let t of e.followOrders) s(t, t.time, "copy-follow-orders", (e) => {
			e.orders++, t.business === "合约" ? e.volume += T(t.volume) : e.stake += T(t.amount);
		}), t.end && s(t, t.end, "copy-follow-orders", (e) => {
			e.closed++, e.net += T(t.pnl), Number(t.pnl) > 0 && e.wins++;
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
		volume: E(t.volume),
		stake: E(t.stake),
		net: E(t.net),
		winRate: t.closed ? (100 * t.wins / t.closed).toFixed(2) + "%" : "—",
		skipped: t.skipped,
		pending: t.pending,
		batches: t.batches,
		due: E(t.due),
		paid: E(t.paid),
		recovery: E(t.recovery),
		details: [...t.details.values()]
	})).sort((e, t) => t.period.localeCompare(e.period) || e.id.localeCompare(t.id));
}
//#endregion
//#region src/components/copy-workspace/ReportsPreview.vue?vue&type=script&setup=true&lang.ts
var O = { class: "cw-fin" }, k = ["aria-label"], A = ["onClick"], j = { class: "cw-dl" }, M = ["onClick"], N = /* @__PURE__ */ _({
	__name: "ReportsPreview",
	props: {
		host: {},
		data: {},
		page: {}
	},
	emits: ["navigate"],
	setup(_, { emit: T }) {
		let E = _, N = T, { locale: P } = t(), F = u(() => P.value === "en-US"), I = (e, t) => F.value ? t : e, L = c.filter((e) => e.screen === "reports"), R = u(() => {
			let e = L.find((e) => e.id === E.page);
			return I(e.name, e.en);
		}), z = u(() => E.data?.orders ?? s), B = y({}), V = y({}), H = y(1), U = y(20), W = y(""), G = u(() => D(z.value, E.page, V.value)), K = u(() => G.value.slice((H.value - 1) * U.value, H.value * U.value)), q = u(() => G.value.find((e) => e.id === W.value)), J = u(() => E.page === "copy-share-report"), Y = u(() => [
			{
				key: "dates",
				type: "date-range",
				label: I("统计日期", "Date range")
			},
			o("interval", I("统计粒度", "Interval"), [["day", I("按日", "Day")], ["month", I("按月", "Month")]]),
			o("business", I("业务", "Product"), [["合约", I("合约", "Futures")], ["预测", I("预测", "Prediction")]]),
			...E.host === "platform" ? [o("owner", I("归属名称", "Owner"), [...new Map(z.value.followOrders.map((e) => [e.ownerId, e.ownerName])).entries()])] : [],
			{
				key: "keyword",
				type: "keyword",
				label: I("搜索", "Search"),
				placeholder: I("用户 UID / 带单员", "User UID / lead trader")
			}
		]), X = u(() => {
			let e = [[
				"period",
				"统计周期",
				"Period"
			]];
			return E.host === "platform" && e.push([
				"owner",
				"归属名称",
				"Owner"
			]), E.page === "copy-leader-report" && e.push([
				"identity",
				"带单员 / UID",
				"Leader / UID",
				172
			]), E.page === "copy-user-report" && e.push([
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
			]), J.value ? e.push([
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
			]), a(e, F.value);
		});
		function Z(e) {
			V.value = { ...e }, H.value = 1, W.value = "";
		}
		C(() => [E.host, E.page], () => {
			B.value = { interval: "day" }, Z(B.value);
		}, { immediate: !0 });
		function Q(e, t) {
			W.value = "", N("navigate", e, t);
		}
		return (t, a) => (v(), p("section", O, [
			m("nav", {
				class: "cw-actions",
				"aria-label": I("跟单报表", "Copy trading reports")
			}, [(v(!0), p(l, null, b(S(L), (e) => (v(), d(S(n), {
				key: e.id,
				size: "sm",
				variant: e.id === _.page ? "primary" : "default",
				onClick: (t) => Q(e.id)
			}, {
				default: w(() => [h(x(I(e.name, e.en)), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128))], 8, k),
			g(S(e), {
				"aria-label": R.value,
				columns: X.value,
				data: K.value,
				"row-key": "id",
				total: G.value.length,
				"current-page": H.value,
				"onUpdate:currentPage": a[1] ||= (e) => H.value = e,
				"page-size": U.value,
				"onUpdate:pageSize": a[2] ||= (e) => U.value = e,
				filters: B.value,
				"onUpdate:filters": a[3] ||= (e) => B.value = e,
				"query-fields": Y.value,
				refreshable: !1,
				"auto-refreshable": !1,
				onQuery: Z,
				onReset: Z
			}, {
				"toolbar-actions": w(() => [g(S(n), {
					size: "sm",
					onClick: a[0] ||= (e) => S(i)(R.value, X.value, G.value)
				}, {
					default: w(() => [h(x(I("导出", "Export")), 1)]),
					_: 1
				})]),
				"cell-period": w(({ row: e }) => [m("button", {
					class: "cw-link",
					onClick: (t) => W.value = e.id
				}, x(e.period), 9, A)]),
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
			g(S(r), {
				"model-value": !!q.value,
				title: R.value + " · " + (q.value?.period || ""),
				size: "min(680px,96vw)",
				"onUpdate:modelValue": a[4] ||= (e) => {
					e || (W.value = "");
				}
			}, {
				default: w(() => [q.value ? (v(), p(l, { key: 0 }, [
					m("dl", j, [(v(!0), p(l, null, b(X.value, (e) => (v(), p(l, { key: e.key }, [m("dt", null, x(e.title), 1), m("dd", null, x(q.value[e.key]), 1)], 64))), 128))]),
					m("h3", null, x(I("关联明细", "Source records")), 1),
					m("ul", null, [(v(!0), p(l, null, b(q.value.details, (e) => (v(), p("li", { key: e.id }, [m("button", {
						class: "cw-link",
						onClick: (t) => Q(e.page, e.id)
					}, x(e.id), 9, M), h(" · " + x(e.time), 1)]))), 128))])
				], 64)) : f("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		]));
	}
});
//#endregion
export { N as default };

//# sourceMappingURL=ReportsPreview-54EBkn2Q.js.map