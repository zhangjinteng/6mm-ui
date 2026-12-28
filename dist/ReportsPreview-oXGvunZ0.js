import { _ as e } from "./_plugin-vue_export-helper-sov_keps.js";
import { i as t, n, r, t as i } from "./finance-view-DzlB4FNp.js";
/* empty css                                                          */
import { t as a } from "./data-Czci7yd1.js";
import { n as o } from "./navigation-B01eDV0w.js";
import { Fragment as s, computed as c, createBlock as l, createCommentVNode as u, createElementBlock as d, createElementVNode as f, createSlots as p, createTextVNode as m, createVNode as h, defineComponent as g, mergeProps as ee, openBlock as _, ref as v, renderList as y, toDisplayString as b, unref as x, watch as S, withCtx as C, withModifiers as te } from "vue";
import { MmButton as ne, MmDrawer as re, MmIcon as w, MmProTable as T, MmTable as ie, MmTag as E, MmTooltip as ae } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/report-data.ts
var D = (e) => Math.round(Number(e || 0) * 100), O = (e) => (e / 100).toFixed(2);
function oe(e, t, n, r = []) {
	let i = t === "copy-share-report", a = t === "copy-leader-report", o = t === "copy-user-report", s = Array.isArray(n.dates) ? n.dates : [], c = String(n.keyword || "").trim().toLowerCase(), l = /* @__PURE__ */ new Map();
	function u(e, t, r, i, u = {}, d = "") {
		let f = t?.slice(0, 10);
		if (!f || s[0] && f < s[0] || s[1] && f > s[1] || n.business && e.business !== n.business || n.owner && e.ownerId !== n.owner || n.ownerType && e.ownerType !== n.ownerType || c && (o ? e.uid !== c : ![
			e.leaderId,
			d,
			e.nickname
		].some((e) => String(e ?? "").toLowerCase().includes(c)))) return;
		let p = n.interval === "month" ? f.slice(0, 7) : f, m = JSON.stringify([
			p,
			e.business,
			a || o || n.groupOwner === "yes" ? e.ownerId : "",
			a ? e.leaderId : o ? e.uid : ""
		]), h = l.get(m) ?? {
			period: p,
			events: []
		};
		h.events.push({
			row: e,
			leaderUid: d,
			amounts: u,
			detail: {
				id: e.id,
				page: r,
				time: t,
				uid: e.uid,
				product: e.product || e.business,
				status: e.status || "",
				metrics: i
			}
		}), l.set(m, h);
	}
	if (!i) {
		for (let t of e.followOrders) {
			let e = t.business === "合约" ? Number(t.quantity ?? t.volume) > 0 : Number(t.amount) > 0 && !/退款|作废|取消|撤销|失败|拒绝/.test(t.status);
			u(t, t.time, "copy-follow-orders", e ? ["orders", "traded"] : ["orders"], e ? t.business === "合约" ? { volume: t.volume } : { stake: t.amount } : {}, t.leaderUid), e && t.end && u(t, t.end, "copy-follow-orders", ["closed"], {
				net: t.pnl,
				fee: t.fee,
				funding: t.fundingNet
			}, t.leaderUid);
		}
		if (a) for (let t of e.leadOrders) t.end && u(t, t.end, "copy-lead-orders", ["leaderPnl"], { leaderPnl: t.pnl }, t.leaderUid);
		if (!a && !o) for (let t of e.executions) {
			let e = ["tasks"];
			t.status === "已跳过" && e.push("skipped"), /待核查|核查中|失败|异常/.test(t.status) && e.push("pending"), u(t, t.time, "copy-executions", e, {}, t.leaderUid);
		}
		else {
			let t = new Map([...e.leadOrders, ...e.followOrders].map((e) => [e.ownerId + ":" + e.leaderId, e.leaderUid]));
			for (let e of r) {
				let n = t.get(e.ownerId + ":" + e.leaderId);
				u(e, e.started, "copy-follow-accounts", ["joined"], {}, n), e.ended && u(e, e.ended, "copy-follow-accounts", ["cancelled"], {}, n);
			}
		}
	}
	if (i || a || o) {
		let t = new Map(e.settlements.map((e) => [e.ownerId + ":" + e.id, e]));
		if (i) for (let t of e.settlements) {
			let e = ["settled"];
			Number(t.due) > 0 && e.push("dueBatches"), t.status === "结算异常" && e.push("exceptionBatches"), u(t, t.time, "copy-settlements", e, {
				due: t.due,
				recovery: t.recovery
			}, t.leaderUid);
		}
		let n = /* @__PURE__ */ new Set([...e.followOrders.map((e) => e.account), ...r.map((e) => e.account)]);
		for (let r of e.ledger) if (r.entry === "带单员分润入账") {
			let e = t.get(r.ownerId + ":" + r.settlement);
			e && u(e, r.time, "copy-settlements", ["paidBatches"], { paid: r.amount }, r.leaderUid);
		} else o && n.has(r.account) && (r.entry === "项目资金转入" && u(r, r.time, "asset-copy-ledger", ["transfer"], { invested: r.amount }, r.leaderUid), r.entry === "退出返款" && u(r, r.time, "asset-copy-ledger", ["transfer"], { returned: String(Math.abs(Number(r.amount))) }, r.leaderUid));
	}
	let d = new Date(Date.now() + 480 * 60 * 1e3).toISOString().slice(0, 10);
	return Array.from(l, ([e, { period: t, events: n }]) => {
		let { row: r } = n[0], i = (e) => n.filter((t) => t.detail.metrics.includes(e)).length, a = (e, t) => new Set(n.filter((t) => t.detail.metrics.includes(e)).map((e) => e.row.ownerId + ":" + e.row[t])).size, o = (e) => O(n.reduce((t, n) => t + D(n.amounts[e]), 0)), s = n.filter((e) => e.detail.metrics.includes("closed") && Number(e.amounts.net) > 0).length, c = i("closed");
		return {
			id: e,
			period: t,
			uid: r.uid,
			leaderId: r.leaderId,
			leaderUid: n.find((e) => e.leaderUid)?.leaderUid || "",
			nickname: r.nickname,
			ownerId: r.ownerId,
			owner: r.ownerName,
			ownerType: r.ownerType,
			business: r.business,
			traders: a("traded", "uid"),
			leaders: a("traded", "leaderId"),
			orders: i("orders"),
			traded: i("traded"),
			closed: c,
			volume: o("volume"),
			stake: o("stake"),
			net: o("net"),
			fee: o("fee"),
			funding: o("funding"),
			leaderPnl: o("leaderPnl"),
			winRate: c ? (100 * s / c).toFixed(2) + "%" : "—",
			joined: i("joined"),
			cancelled: i("cancelled"),
			invested: o("invested"),
			returned: o("returned"),
			tasks: i("tasks"),
			skipped: i("skipped"),
			pending: i("pending"),
			batches: i("settled"),
			dueBatches: i("dueBatches"),
			dueUsers: a("dueBatches", "uid"),
			due: o("due"),
			paid: o("paid"),
			recovery: o("recovery"),
			paidBatches: i("paidBatches"),
			shareUsers: a("paidBatches", "uid"),
			exceptionBatches: i("exceptionBatches"),
			users: new Set(n.map((e) => e.row.ownerId + ":" + e.row.uid)).size,
			statStatus: d.startsWith(t) ? "统计中" : "已汇总",
			details: n.map((e) => e.detail)
		};
	}).sort((e, t) => t.period.localeCompare(e.period) || e.business.localeCompare(t.business) || e.id.localeCompare(t.id));
}
//#endregion
//#region src/components/copy-workspace/ReportsPreview.vue?vue&type=script&setup=true&lang.ts
var se = {
	key: 1,
	class: "cw-fin"
}, ce = ["aria-label"], le = ["onClick"], ue = { key: 1 }, de = ["onClick"], fe = ["onClick"], pe = ["onClick"], me = { key: 1 }, he = ["onClick"], k = /* @__PURE__ */ g({
	__name: "ReportsPreview",
	props: {
		host: {},
		data: {},
		page: {}
	},
	emits: ["navigate"],
	setup(g, { emit: D }) {
		let O = g, k = D, { locale: A } = e(), j = c(() => A.value === "en-US"), M = (e, t) => j.value ? t : e, N = c(() => {
			let e = o.find((e) => e.id === O.page);
			return M(e.name, e.en);
		}), P = c(() => O.data?.orders ?? a), F = v({}), I = v({}), L = v(1), R = v(20), z = v(""), B = v(""), V = v({
			key: "",
			order: null
		}), H = c(() => oe(P.value, O.page, I.value, O.data?.people?.relations)), U = c(() => {
			let { key: e, order: t } = V.value;
			return t ? [...H.value].sort((n, r) => String(n[e] ?? "").localeCompare(String(r[e] ?? ""), void 0, { numeric: !0 }) * (t === "asc" ? 1 : -1)) : H.value;
		}), ge = c(() => U.value.slice((L.value - 1) * R.value, L.value * R.value)), W = c(() => H.value.find((e) => e.id === z.value)), G = c(() => W.value?.details.filter((e) => e.metrics.some((e) => e === B.value)) ?? []), _e = c(() => O.page === "copy-share-report"), K = c(() => O.page === "copy-leader-report"), q = c(() => O.page === "copy-user-report"), J = c(() => {
			let e = [{
				key: "interval",
				type: "segmented",
				label: M("统计粒度", "Interval"),
				width: 118,
				defaultValue: "day",
				options: [{
					value: "day",
					label: M("日报", "Day")
				}, {
					value: "month",
					label: M("月报", "Month")
				}]
			}];
			if (O.host === "platform" && e.push({
				key: "groupOwner",
				type: "segmented",
				label: M("统计视图", "View"),
				width: 140,
				defaultValue: "",
				options: [{
					value: "",
					label: M("汇总", "Summary")
				}, {
					value: "yes",
					label: M("按来源", "By source")
				}]
			}), e.push({
				...i("business", M("业务", "Product"), [["合约", M("合约", "Futures")], ["预测", M("预测", "Prediction")]]),
				placeholder: M("全部业务", "All products")
			}), O.host === "platform" && F.value.groupOwner === "yes") {
				e.push(i("ownerType", M("来源类型", "Source type"), [["商户", M("商户", "Merchant")], ["白标", M("白标", "White label")]]));
				let t = [...Object.values(P.value).flat(), ...O.data?.people?.relations ?? []].filter((e) => !F.value.ownerType || F.value.ownerType === e.ownerType);
				e.push(i("owner", M("来源名称", "Source name"), [...new Map(t.map((e) => [e.ownerId, e.ownerName])).entries()]));
			}
			if (q.value || K.value) {
				let t = q.value ? M("跟单用户UID", "Follower UID") : M("带单员ID / UID / 昵称", "Leader ID / UID / nickname");
				e.push({
					key: "keyword",
					type: "keyword",
					label: t,
					placeholder: t
				});
			}
			return e;
		}), Y = {
			traded: ["按有效成交或下注的跟单订单去重。", "Distinct copy orders with a fill or valid stake."],
			net: ["已结束跟单订单的净盈亏，含交易手续费和资金费，不含分润或浮动盈亏。", "Net booked P&L after fees and funding, before profit sharing."],
			paid: ["按实际入账日期统计已付分润。", "Paid shares are grouped by the actual posting date."],
			exceptionBatches: ["本期生成且当前处于结算异常的批次。", "Batches created in this period that currently have a settlement exception."]
		}, X = c(() => {
			let e = I.value.interval === "month", r = [[
				"period",
				e ? "统计月份" : "统计日期",
				e ? "Report month" : "Report date"
			]];
			K.value && r.push([
				"leaderId",
				"带单员ID",
				"Leader ID"
			], [
				"leaderUid",
				"UID",
				"UID"
			], [
				"nickname",
				"带单昵称",
				"Leader nickname"
			]), q.value && r.push([
				"uid",
				"UID",
				"UID"
			], [
				"user",
				"跟单详情",
				"Copy details"
			]), O.host === "platform" && I.value.groupOwner === "yes" && r.push([
				"ownerId",
				"来源",
				"Source"
			], [
				"owner",
				"来源名称",
				"Source name"
			], [
				"ownerType",
				"来源类型",
				"Source type"
			]), r.push([
				"business",
				"业务",
				"Product"
			]);
			let i = [];
			return I.value.business !== "预测" && i.push([
				"volume",
				"合约成交额(U)",
				"Futures volume (U)"
			]), I.value.business !== "合约" && i.push([
				"stake",
				"预测下注额(U)",
				"Prediction stake (U)"
			]), i.push([
				"net",
				"跟单交易净盈亏(U)",
				"Net copy P&L (U)"
			], [
				"fee",
				"交易手续费(U)",
				"Trading fees (U)"
			]), I.value.business !== "预测" && i.push([
				"funding",
				"资金费净额(U)",
				"Net funding (U)"
			]), _e.value ? r.push([
				"dueBatches",
				"应分润批次数",
				"Batches due"
			], [
				"dueUsers",
				"应分润用户数",
				"Users due"
			], [
				"due",
				"本次应分润(U)",
				"Share due (U)"
			], [
				"paid",
				"实际入账分润(U)",
				"Share paid (U)"
			], [
				"recovery",
				"历史亏损抵扣(U)",
				"Loss recovery (U)"
			], [
				"paidBatches",
				"入账批次数",
				"Paid batches"
			], [
				"shareUsers",
				"入账用户数",
				"Paid users"
			], [
				"exceptionBatches",
				"异常批次数",
				"Exception batches"
			]) : K.value || q.value ? (r.push([
				"joined",
				"新增跟随",
				"New subscriptions"
			], [
				"cancelled",
				"取消跟随",
				"Ended subscriptions"
			]), K.value && r.push([
				"traders",
				"交易用户",
				"Trading users"
			]), r.push([
				"closed",
				"已结束订单数",
				"Closed orders"
			]), q.value && r.push([
				"invested",
				"转入子账户(U)",
				"Transfers in (U)"
			], [
				"returned",
				"子账户转回(U)",
				"Transfers out (U)"
			]), r.push(...i), K.value && r.push([
				"leaderPnl",
				"带单员交易净盈亏(U)",
				"Leader net P&L (U)"
			]), r.push([
				"winRate",
				K.value ? "跟单胜率" : "交易胜率",
				"Win rate"
			], [
				"paid",
				K.value ? "收到分润(U)" : "已付分润(U)",
				"Paid share (U)"
			])) : r.push([
				"traders",
				"交易用户",
				"Trading users"
			], [
				"leaders",
				"交易带单员",
				"Trading leaders"
			], [
				"orders",
				"跟单订单数",
				"Copy orders"
			], [
				"traded",
				"有效交易订单数",
				"Filled orders"
			], [
				"closed",
				"已结束订单数",
				"Closed orders"
			], ...i, [
				"tasks",
				"执行次数",
				"Executions"
			], [
				"skipped",
				"跳过次数",
				"Skipped executions"
			], [
				"pending",
				"异常次数",
				"Execution exceptions"
			]), r.push([
				"statStatus",
				"统计状态",
				"Report status"
			]), t(r, j.value).map((e) => ({
				...e,
				width: n(e.title, Y[e.key] ? 16 : 0),
				sortable: !0
			}));
		}), Z = v([]);
		S(X, (e) => {
			Z.value = e.map((e) => e.key);
		}, { immediate: !0 });
		let ve = [
			"orders",
			"traded",
			"closed",
			"tasks",
			"skipped",
			"pending",
			"dueBatches",
			"paidBatches",
			"exceptionBatches"
		];
		function Q(e) {
			I.value = { ...e }, L.value = 1, z.value = "", e.groupOwner !== "yes" && (delete I.value.owner, delete I.value.ownerType);
		}
		function ye(e) {
			e.groupOwner !== F.value.groupOwner && (e = {
				...e,
				owner: "",
				ownerType: ""
			}), e.ownerType !== F.value.ownerType && (e = {
				...e,
				owner: ""
			}), F.value = e, (e.interval !== I.value.interval || e.groupOwner !== I.value.groupOwner) && Q(e);
		}
		S(() => [O.host, O.page], () => {
			F.value = {
				interval: "day",
				groupOwner: ""
			}, V.value = {
				key: "",
				order: null
			}, Q(F.value);
		}, { immediate: !0 });
		function $(e, t) {
			z.value = "", k("navigate", e, t);
		}
		function be(e, t) {
			z.value = e.id, B.value = t;
		}
		function xe() {
			let e = X.value.filter((e) => Z.value.includes(e.key) && e.key !== "user");
			r(N.value, e, U.value);
		}
		let Se = c(() => ({
			dueBatches: M("应分润批次明细", "Batches due"),
			paidBatches: M("分润入账明细", "Paid batches"),
			exceptionBatches: M("分润异常批次明细", "Exception batches"),
			tasks: M("跟单执行明细", "Executions"),
			skipped: M("跟单执行明细", "Executions"),
			pending: M("跟单执行明细", "Executions")
		})[B.value] ?? M("报表订单明细", "Copy orders"));
		return (e, n) => g.data?.orders ? (_(), d("section", se, [(_(), l(x(T), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"page-sizes": [
				20,
				50,
				100
			],
			"fill-height": "",
			key: g.page,
			"aria-label": N.value,
			columns: X.value,
			"visible-column-keys": Z.value,
			"onUpdate:visibleColumnKeys": n[1] ||= (e) => Z.value = e,
			data: ge.value,
			"row-key": "id",
			total: H.value.length,
			"current-page": L.value,
			"onUpdate:currentPage": n[2] ||= (e) => L.value = e,
			"page-size": R.value,
			"onUpdate:pageSize": n[3] ||= (e) => R.value = e,
			sort: V.value,
			"onUpdate:sort": n[4] ||= (e) => V.value = e,
			filters: F.value,
			"onUpdate:filters": ye,
			"query-fields": J.value,
			"inline-query-field-keys": J.value.map((e) => e.key),
			"auto-refreshable": !1,
			onRefresh: n[5] ||= (e) => g.data?.refreshPage?.(g.page),
			onQuery: Q,
			onReset: Q
		}, p({
			"toolbar-actions": C(() => [h(x(ne), {
				size: "sm",
				"icon-only": "",
				title: M("导出", "Export"),
				"aria-label": M("导出", "Export"),
				onClick: xe
			}, {
				default: C(() => [h(x(w), {
					name: "download",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])]),
			"cell-business": C(({ row: e }) => [h(x(E), {
				round: "",
				size: "sm",
				type: e.business === "合约" ? "success" : "default"
			}, {
				default: C(() => [m(b(e.business === "合约" ? M("合约", "Futures") : M("预测", "Prediction")), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-statStatus": C(({ row: e }) => [h(x(E), {
				round: "",
				size: "sm",
				type: e.statStatus === "统计中" ? "warning" : "default"
			}, {
				default: C(() => [m(b(e.statStatus === "统计中" ? M("统计中", "In progress") : M("已汇总", "Completed")), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-nickname": C(({ row: e }) => [f("button", {
				class: "cw-link",
				onClick: (t) => $("copy-leaders", e.leaderId + ":" + e.business)
			}, b(e.nickname), 9, de)]),
			"cell-user": C(({ row: e }) => [f("button", {
				class: "cw-link",
				onClick: (t) => $("copy-follow-accounts", e.uid)
			}, b(M("跟单详情", "Copy details")), 9, fe)]),
			_: 2
		}, [
			y(Y, (e, t) => ({
				name: `header-${t}`,
				fn: C(({ column: t }) => [m(b(t.title), 1), h(x(ae), { content: e[+!!j.value] }, {
					default: C(({ triggerAttrs: e }) => [f("span", ee(e, {
						class: "cw-hint",
						"aria-label": t.title,
						onClick: n[0] ||= te(() => {}, ["stop"])
					}), [h(x(w), {
						name: "circle-help",
						size: 12
					})], 16, ce)]),
					_: 2
				}, 1032, ["content"])])
			})),
			y(ve, (e) => ({
				name: `cell-${e}`,
				fn: C(({ row: t }) => [t[e] > 0 ? (_(), d("button", {
					key: 0,
					class: "cw-link",
					onClick: (n) => be(t, e)
				}, b(t[e]), 9, le)) : (_(), d("span", ue, b(t[e]), 1))])
			})),
			y(["uid", "leaderUid"], (e) => ({
				name: `cell-${e}`,
				fn: C(({ row: t }) => [g.data?.openUserProfile ? (_(), d("button", {
					key: 0,
					class: "cw-link",
					onClick: (n) => g.data.openUserProfile(t[e])
				}, b(t[e]), 9, pe)) : (_(), d("span", me, b(t[e]), 1))])
			}))
		]), 1032, [
			"aria-label",
			"columns",
			"visible-column-keys",
			"data",
			"total",
			"current-page",
			"page-size",
			"sort",
			"filters",
			"query-fields",
			"inline-query-field-keys"
		])), h(x(re), {
			"model-value": !!W.value,
			title: Se.value,
			size: "min(780px,96vw)",
			"onUpdate:modelValue": n[6] ||= (e) => {
				e || (z.value = "");
			}
		}, {
			default: C(() => [W.value ? (_(), d(s, { key: 0 }, [f("p", null, b(W.value.period) + " · " + b(G.value.length) + " " + b(M("条", "records")), 1), h(x(T), {
				"keep-empty-header": "",
				columns: x(t)([
					[
						"id",
						"编号",
						"ID",
						155
					],
					[
						"uid",
						"UID",
						"UID"
					],
					[
						"product",
						"业务 / 玩法",
						"Product"
					],
					[
						"status",
						"状态",
						"Status"
					],
					[
						"time",
						"归集时间",
						"Report time",
						160
					]
				], j.value),
				data: G.value,
				"row-key": "id",
				"columns-configurable": !1,
				"show-pagination": !1,
				refreshable: !1
			}, {
				"cell-id": C(({ row: e }) => [f("button", {
					class: "cw-link",
					onClick: (t) => e.page === "copy-follow-orders" && g.data?.openRelated ? g.data.openRelated("trade-order", e.id, e) : $(e.page, e.id)
				}, b(e.id), 9, he)]),
				_: 1
			}, 8, ["columns", "data"])], 64)) : u("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])])) : (_(), l(x(ie), {
			key: 0,
			"aria-label": N.value,
			data: [],
			columns: X.value.filter((e) => !["action", "actions"].includes(e.key)).map((e) => ({
				...e,
				sortable: !1
			})),
			"empty-text": x(A) === "en-US" ? "Not connected to the copy trading service" : "此功能尚未接入跟单服务"
		}, null, 8, [
			"aria-label",
			"columns",
			"empty-text"
		]));
	}
});
//#endregion
export { k as default };

//# sourceMappingURL=ReportsPreview-oXGvunZ0.js.map