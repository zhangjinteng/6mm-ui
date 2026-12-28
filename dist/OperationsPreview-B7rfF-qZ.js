import { _ as e, t } from "./_plugin-vue_export-helper-sov_keps.js";
import { _a as n, sa as r } from "./src-CJFRTm60.js";
import { i as ee, n as te, r as ne } from "./finance-view-DzlB4FNp.js";
import { t as re } from "./data-Czci7yd1.js";
import { a as ie, c as ae, i as oe, l as se, n as ce, o as le, r as ue, s as de, t as fe } from "./operations-view-BUlyaTBY.js";
import { Fragment as i, computed as a, createBlock as o, createCommentVNode as s, createElementBlock as c, createElementVNode as l, createSlots as pe, createTextVNode as u, createVNode as d, defineComponent as me, mergeProps as he, onDeactivated as ge, openBlock as f, ref as p, renderList as m, toDisplayString as h, unref as g, vModelText as _e, watch as ve, withCtx as _, withDirectives as ye, withModifiers as be } from "vue";
import { MmButton as v, MmDrawer as xe, MmIcon as y, MmProTable as b, MmTable as Se, MmTag as Ce, MmTooltip as we } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/OperationsPreview.vue?vue&type=script&setup=true&lang.ts
var Te = {
	key: 1,
	class: "ops"
}, Ee = ["aria-label"], De = { class: "ops-symbol" }, Oe = ["src"], ke = { key: 1 }, Ae = ["onClick"], je = ["onClick"], Me = ["onClick"], Ne = ["onClick"], Pe = { key: 3 }, Fe = ["onClick"], Ie = ["onClick"], Le = ["onClick"], Re = { key: 1 }, ze = ["onClick"], Be = ["onClick"], Ve = { key: 2 }, He = ["onClick"], Ue = ["onClick"], We = { key: 1 }, Ge = ["onClick"], Ke = ["onClick"], qe = ["onClick"], Je = ["onClick"], Ye = ["onClick"], Xe = ["onClick"], Ze = {
	key: 0,
	class: "ops-detail"
}, Qe = { key: 0 }, $e = { key: 1 }, et = ["onClick"], tt = { key: 2 }, nt = { key: 0 }, rt = { key: 3 }, it = ["onClick"], at = { key: 4 }, ot = { key: 5 }, st = {
	key: 6,
	class: "ops-review"
}, ct = {
	key: 0,
	role: "status"
}, lt = {
	key: 1,
	role: "alert"
}, ut = { key: 7 }, dt = ["onClick"], x = /*#__PURE__*/ t(/* @__PURE__ */ me({
	__name: "OperationsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		reference: {}
	},
	emits: ["navigate"],
	setup(t, { emit: me }) {
		let x = t, ft = me, { locale: S } = e(), C = (e) => de(e, S.value), w = a(() => x.page), pt = a(() => C(le[w.value])), T = a(() => x.host === "platform"), E = a(() => x.data?.orders ?? re), D = a(() => w.value === "copy-exit-losses"), O = a(() => w.value === "copy-lead-orders" || w.value === "copy-follow-orders"), k = a(() => w.value === "copy-share-ledger"), A = a(() => {
			let e = E.value[ae[w.value]] ?? [];
			if (!k.value) return e;
			let t = /* @__PURE__ */ new Map();
			for (let e of [!1, !0]) for (let n of x.data?.accounts?.(e) ?? []) t.set(n.account, {
				snapshot: n,
				role: e ? "跟单子账户" : "带单子账户"
			});
			return e.map((e) => {
				let n = t.get(e.account);
				return {
					...e,
					purpose: e.purpose || n?.snapshot.purpose || "",
					accountType: e.accountType || n?.snapshot.type || "",
					accountRole: e.accountRole || n?.role || "",
					executionUid: e.executionUid || n?.snapshot.executionUid || "",
					relatedId: e.relatedId || e.order || e.settlement || e.transfer || ""
				};
			});
		}), j = p("leaders"), M = a(() => D.value && j.value === "leaders"), N = p({}), P = p({}), F = p(1), I = p(20), L = p({
			key: "",
			order: null
		}), R = p(), z = p(!1), B = p(""), V = p(""), H = p(""), U = (e) => C(ce(e, w.value, P.value.phase)), mt = a(() => fe(w.value, M.value, T.value)), ht = {
			counts: ["已生成订单用户数 / 应执行用户数，按用户去重。", "Distinct users with orders / distinct expected users."],
			unresolved: ["尚待核查的执行异常次数。", "Execution exceptions awaiting review."],
			copyVolume: ["关联跟单用户订单的实际成交额合计。", "Total filled volume on related copy orders."],
			copyFee: ["关联跟单用户订单的实际手续费合计。", "Total fees on related copy orders."],
			orderPnl: ["进行中含已实现和浮动盈亏，历史按已实现盈亏显示。", "Current orders include booked and floating P&L. History shows booked P&L."],
			followersPnl: ["本笔带单关联用户的盈亏，进行中含浮动盈亏。", "P&L of the linked follower orders, including floating P&L on current orders."],
			plannedActual: ["计划金额 / 实际执行金额，合约按保证金，预测按本金。", "Planned / executed amount in margin or prediction stake."],
			volume: ["合约按实际成交额，预测按实际下注本金。", "Filled futures value or prediction stake."],
			fee: ["订单实际发生的交易手续费。", "Trading fee incurred by this order."]
		}, gt = a(() => O.value ? mt.value.filter((e) => ht[e]) : []), _t = a(() => mt.value.map((e) => {
			let t = {
				id: 154,
				time: D.value ? 132 : 128,
				symbol: 109,
				reason: 164,
				sourceOrder: 150,
				followOrder: 150,
				relatedId: 155
			};
			return {
				key: e,
				title: U(e),
				align: e === "action" ? "center" : void 0,
				width: e === "action" ? 56 : Math.max(t[e] || 0, te(U(e), gt.value.includes(e) ? 15 : 0)),
				fixed: e === "action" ? "right" : void 0,
				sortable: e !== "action",
				formatter: (e) => C(e) || "—"
			};
		})), W = (e, t, n) => ({
			key: e,
			label: C(t),
			type: "select",
			clearable: !0,
			filterable: e === "ownerName",
			placeholder: e === "ownerName" ? S.value === "en-US" ? "Search or select owner" : "搜索或选择归属名称" : C("全部") + (S.value === "en-US" ? " " : "") + C(t),
			options: (n ?? [...new Set(A.value.map((t) => t[e]).filter(Boolean))]).map((e) => ({
				label: C(e),
				value: e
			}))
		});
		function G(e, t, n, r = 150) {
			return {
				key: e,
				type: "segmented",
				label: C(t),
				width: r,
				defaultValue: "",
				options: n.map((e) => ({
					value: e,
					label: C(e || "全部")
				}))
			};
		}
		let vt = a(() => {
			let e = w.value, t = {
				"copy-lead-orders": "订单号 / 交易对",
				"copy-follow-orders": "订单号 / 来源带单订单号",
				"copy-executions": "执行编号 / 订单号 / 带单员",
				"copy-settlements": "结算编号 / 跟单编号 / 账户",
				"copy-exit-losses": M.value ? "带单员UID / 昵称" : "用户UID / 带单员UID / 昵称",
				"copy-share-ledger": "流水编号 / 关联单号 / 子账户"
			}, n = [];
			if (D.value && n.push({
				key: "view",
				type: "segmented",
				label: C("视图"),
				width: 165,
				defaultValue: "leaders",
				options: [{
					value: "leaders",
					label: C("带单员汇总")
				}, {
					value: "users",
					label: C("用户明细")
				}]
			}), k.value ? n.push(T.value ? G("accountType", "账户类型", [
				"",
				"资金账户",
				"合约账户"
			], 194) : W("accountType", "账户类型", ["资金账户", "合约账户"]), W("accountRole", "子账户身份")) : n.push(G("business", "业务", [
				"",
				"合约",
				"预测"
			])), O.value) {
				let e = G("phase", "记录范围", [
					"",
					"进行中",
					"已结束"
				]);
				e.options = e.options.map((e) => typeof e == "object" && e.value === "已结束" ? {
					...e,
					label: C("历史")
				} : e), n.push(T.value ? e : {
					...W("phase", "记录范围", ["进行中", "已结束"]),
					options: e.options.filter((e) => typeof e == "object" && e.value !== "")
				});
			}
			return D.value && (n.push({
				key: "period",
				type: "select",
				label: C("统计时间"),
				width: 96,
				defaultValue: 30,
				clearable: !1,
				options: [...[
					7,
					30,
					90,
					180
				].map((e) => ({
					value: e,
					label: e + (S.value === "en-US" ? " days" : "天")
				})), {
					value: "custom",
					label: C("自定义")
				}]
			}), N.value.period === "custom" && n.push({
				key: "date",
				type: "date-range",
				label: C("时间范围")
			})), n.push({
				key: "keyword",
				label: C("搜索"),
				type: "keyword",
				placeholder: C(t[e]),
				width: 188
			}), D.value || n.push({
				key: "uid",
				type: "keyword",
				label: "UID",
				placeholder: "UID",
				width: 115
			}), T.value && n.push(G("ownerType", "归属类型", [
				"",
				"商户",
				"白标"
			]), W("ownerName", "归属名称")), N.value.business === "预测" && !k.value && n.push(W("product", "业务／玩法")), D.value ? n.push(W("condition", "亏损情况", [
				"当前有待补亏损",
				"期间有新增亏损",
				"期间有亏损退出",
				"当前已无待补亏损"
			])) : k.value ? n.push(W("entry", "变动类型")) : (n.push({
				key: "leader",
				label: C("带单员"),
				placeholder: C("带单员ID / 昵称"),
				type: "keyword",
				width: 150
			}), O.value && n.push({
				key: "account",
				label: C("账户编号"),
				type: "keyword"
			}), (O.value || e === "copy-executions") && n.push(W("symbol", "交易对")), n.push(W("status", ce("status", e)), {
				key: "date",
				label: C("时间范围"),
				type: "date-range"
			})), n;
		}), yt = a(() => vt.value.map((e) => e.key)), bt = a(() => {
			let e = n();
			return P.value.period === "custom" ? P.value.date : [r(e, 1 - Number(P.value.period || 30)), e];
		}), xt = a(() => {
			if (!D.value) {
				let e = se(A.value, P.value);
				return O.value ? e.map((e) => ({
					...e,
					orderPnl: oe(e, !1, P.value.phase),
					followersPnl: oe(e, !0, P.value.phase)
				})) : e;
			}
			let { date: e, period: t, condition: n, ...r } = P.value;
			return se(ue(A.value, E.value.settlements, bt.value), r);
		}), K = a(() => {
			let e = M.value ? ie(xt.value) : xt.value;
			if (D.value) {
				let t = P.value.condition;
				e = e.filter((e) => t === "当前有待补亏损" ? Number(e.remaining) > 0 : t === "期间有新增亏损" ? Number(e.added) > 0 : t === "期间有亏损退出" ? Number(e.terminated) > 0 : t !== "当前已无待补亏损" || Number(e.remaining) === 0), e.sort((e, t) => Number(t.remaining) - Number(e.remaining) || t.time.localeCompare(e.time));
			} else O.value && e.sort((e, t) => Number(!!e.end) - Number(!!t.end) || t.time.localeCompare(e.time));
			let { key: t, order: n } = L.value;
			return n ? [...e].sort((e, r) => String(e[t] ?? "").localeCompare(String(r[t] ?? ""), void 0, { numeric: !0 }) * (n === "asc" ? 1 : -1)) : e;
		}), St = a(() => K.value.slice((F.value - 1) * I.value, F.value * I.value));
		function Ct(e) {
			e.business !== N.value.business && e.business !== "预测" && (e = {
				...e,
				product: ""
			}, P.value = {
				...P.value,
				product: ""
			}), N.value = e, D.value && e.view && j.value !== e.view && Q(e.view === "users" ? "users" : "leaders");
			for (let t of [
				"business",
				"period",
				"phase",
				"ownerType",
				"accountType"
			]) e[t] !== P.value[t] && (P.value = {
				...P.value,
				[t]: e[t]
			}, F.value = 1);
		}
		function q(e) {
			Ct(e);
			let { view: t, ...n } = e;
			P.value = n, F.value = 1;
		}
		function J() {
			R.value = void 0, z.value = !1, B.value = "", V.value = "", H.value = "";
		}
		ge(J);
		function Y(e, t) {
			J(), ft("navigate", e, t);
		}
		function X(e) {
			J(), R.value = e;
		}
		function Z(e, t = e.id) {
			x.data?.openRelated ? x.data.openRelated("trade-order", t, e) : t === e.id && O.value ? X(e) : t === e.id && w.value === "copy-settlements" ? Y("copy-follow-orders", t) : Y(t === e.sourceOrder ? "copy-lead-orders" : "copy-follow-orders", t);
		}
		let wt = a(() => C(O.value && x.data?.openRelated ? "查看原始交易" : "查看详情"));
		function Tt(e) {
			O.value ? Z(e) : X(e);
		}
		function Q(e) {
			J(), j.value = e, N.value = {
				...N.value,
				view: e
			}, F.value = 1, L.value = {
				key: "",
				order: null
			};
		}
		ve(() => [
			x.host,
			x.page,
			x.reference
		], () => {
			J(), N.value = {}, q({}), I.value = 20, j.value = "leaders", L.value = {
				key: "",
				order: null
			};
			let e = x.reference?.trim();
			if (!e) return;
			let t = A.value.find((t) => t.id === e);
			if (t) {
				D.value && Q("users"), X(t);
				return;
			}
			D.value && Q("users");
			let n = A.value.some((t) => t.account === e) || /^(LEAD|COPY)\d+$|^SHARE-LDR\d+$/.test(e) ? "account" : "keyword";
			N.value = {
				...N.value,
				[n]: e
			}, q(N.value);
		}, { immediate: !0 }), ve(() => [K.value.length, I.value], () => {
			F.value = Math.min(F.value, Math.max(1, Math.ceil(K.value.length / I.value)));
		});
		function Et() {
			ne(pt.value, _t.value.filter((e) => e.key !== "action"), K.value, C);
		}
		let Dt = a(() => {
			let e = R.value;
			if (!e) return [];
			let t = [
				"id",
				"uid",
				...T.value ? ["ownerType", "ownerName"] : [],
				"nickname",
				"business",
				"account",
				"relation"
			], n = (t, n) => ({
				name: t,
				keys: n.filter((t) => e[t] !== void 0 && e[t] !== "")
			});
			return M.value ? [n("基本信息", [
				"nickname",
				"leaderUid",
				...T.value ? ["ownerType", "ownerName"] : []
			])] : O.value ? [n("基本信息", [
				...t,
				"role",
				"contractVersion",
				"time",
				"end"
			]), n("订单与成交", [
				"product",
				"symbol",
				"status",
				"direction",
				"amount",
				"volume",
				"fee",
				"pnl",
				"floating",
				"leverage",
				"quantity",
				"price",
				"position",
				"fill",
				"round",
				"period",
				"grid",
				"estimatedOdds",
				"odds"
			])] : w.value === "copy-executions" ? [n("基本信息", [
				...t,
				"product",
				"symbol",
				"time"
			]), n("下单结果", [
				"status",
				"plan",
				"sourceOrder",
				"followOrder",
				"reason",
				"signal",
				"request",
				"review",
				"evidence"
			])] : w.value === "copy-settlements" ? [n("结算信息", [
				"uid",
				"nickname",
				"product",
				"trigger",
				"status",
				"periodStart",
				"time"
			]), n("分润结果", [
				"opening",
				"net",
				"recovery",
				"billable",
				"rate",
				"rateBasis",
				"due",
				"reserved",
				"actual",
				"remaining",
				"reason"
			])] : D.value ? [n("基本信息", [
				"uid",
				"nickname",
				"product",
				"phase",
				"time"
			]), n("待补情况", [
				"added",
				"recovered",
				"terminated",
				"remaining"
			])] : [n("资金变动", fe("copy-share-ledger", !1, T.value).filter((e) => e !== "action"))];
		}), Ot = a(() => {
			let e = R.value;
			if (!e) return [];
			let t = [];
			function n(e, n, r) {
				n && !t.some((t) => t.page === e && t.ref === n) && t.push({
					page: e,
					ref: n,
					text: r,
					key: e + n
				});
			}
			if (M.value) return t;
			let r = (e) => E.value.leadOrders.some((t) => t.id === e) ? "copy-lead-orders" : "copy-follow-orders";
			if (n("copy-leaders", e.leaderId ? e.leaderId + ":" + e.business : "", "查看带单员"), e.relation && n("copy-follow-accounts", e.relation, "查看本轮订阅"), e.account) for (let t of [!1, !0]) x.data?.accounts?.(t).some((t) => t.account === e.account) && n(t ? "asset-follow-subaccounts" : "asset-lead-subaccounts", e.account, "查看子账户");
			return e.sourceOrder && n("copy-lead-orders", e.sourceOrder, "带单订单号"), e.followOrder && n("copy-follow-orders", e.followOrder, "跟单订单号"), e.order && n(r(e.order), e.order, "入账依据"), O.value && E.value.executions.filter((t) => t.sourceOrder === e.id || t.followOrder === e.id).forEach((t) => {
				n("copy-executions", t.id, "执行记录"), t.followOrder && t.followOrder !== e.id && n("copy-follow-orders", t.followOrder, "跟单订单");
			}), w.value === "copy-settlements" && (E.value.followOrders.filter((t) => t.settlement === e.id).forEach((e) => n("copy-follow-orders", e.id, "本期订单")), E.value.ledger.filter((t) => t.settlement === e.id).forEach((e) => n("copy-share-ledger", e.id, e.entry)), E.value.losses.filter((t) => (t.events || "").split(",").includes(e.id)).forEach((e) => n("copy-exit-losses", e.id, "查看本笔待补亏损"))), e.settlement && n("copy-settlements", e.settlement, "查看结算单"), D.value && (e.events || "").split(",").forEach((e) => n("copy-settlements", e, "查看结算单")), t;
		}), kt = a(() => C(O.value ? "订单详情" : D.value ? M.value ? "待补亏损明细" : "用户待补亏损详情" : w.value === "copy-executions" ? "跟单执行详情" : w.value === "copy-settlements" ? "结算详情" : "子账户资金流水详情")), At = a(() => M.value && R.value ? xt.value.filter((e) => e.leaderId === R.value?.leaderId && e.ownerId === R.value.ownerId) : []), jt = a(() => {
			if (!D.value || M.value || !R.value) return [];
			let e = new Set((R.value.events || "").split(","));
			return E.value.settlements.filter((t) => t.ownerId === R.value?.ownerId && e.has(t.id)).flatMap((e) => {
				let t = [], n = (n, r) => {
					r > 0 && t.push({
						id: e.id + n,
						kind: n,
						amount: r.toFixed(2),
						basis: e.id,
						time: e.time
					});
				};
				return n("新增待补", -Number(e.net)), n("盈利抵扣", Number(e.recovery)), e.trigger === "退出最终核算" && n("终止结转", Number(e.remaining)), t;
			}).sort((e, t) => t.time.localeCompare(e.time));
		}), Mt = a(() => w.value === "copy-settlements" && R.value ? E.value.followOrders.filter((e) => e.ownerId === R.value?.ownerId && e.settlement === R.value?.id) : []);
		function Nt(e) {
			Q("users"), N.value = {
				...P.value,
				view: "users",
				leader: e.leaderId,
				ownerId: e.ownerId
			}, q(N.value);
		}
		let $ = p(!1);
		async function Pt() {
			let e = R.value, t = x.data?.inspectReceipt;
			if (!(!e || !t || $.value)) {
				$.value = !0;
				try {
					let n = await t(e);
					R.value === e && (V.value = n);
				} catch {
					R.value === e && (H.value = "查询失败");
				} finally {
					$.value = !1;
				}
			}
		}
		async function Ft() {
			let e = R.value, t = x.data?.reviewExecution;
			if (!(!e || !t || $.value || !V.value)) {
				if (!B.value.trim()) {
					H.value = "请填写核查说明";
					return;
				}
				$.value = !0;
				try {
					await t(e, V.value, B.value.trim()), R.value === e && (z.value = !1, B.value = "", V.value = "", H.value = "");
				} catch {
					R.value === e && (H.value = "保存失败");
				} finally {
					$.value = !1;
				}
			}
		}
		function It(e) {
			return /不足|异常/.test(e) ? "danger" : /待|核查中|持仓|预留/.test(e) ? "warning" : /到账|入账|已生成|中奖|已抵扣/.test(e) ? "success" : "info";
		}
		return (e, n) => k.value && !t.data?.orders ? (f(), o(g(Se), {
			key: 0,
			"aria-label": pt.value,
			data: [],
			columns: _t.value.filter((e) => t.host !== "merchant" || !["action", "actions"].includes(e.key)).map((e) => ({
				...e,
				sortable: !1
			})),
			"empty-text": g(S) === "en-US" ? "Not connected to the copy trading service" : "此功能尚未接入跟单服务"
		}, null, 8, [
			"aria-label",
			"columns",
			"empty-text"
		])) : (f(), c("section", Te, [(f(), o(g(b), {
			"keep-empty-header": "",
			key: w.value,
			class: "copy-full-list",
			"page-sizes": [
				20,
				50,
				100
			],
			"columns-configurable": !1,
			"fill-height": "",
			"aria-label": pt.value,
			columns: _t.value,
			data: St.value,
			total: K.value.length,
			"row-key": "id",
			"current-page": F.value,
			"onUpdate:currentPage": n[2] ||= (e) => F.value = e,
			"page-size": I.value,
			"onUpdate:pageSize": n[3] ||= (e) => I.value = e,
			filters: N.value,
			"onUpdate:filters": Ct,
			sort: L.value,
			"onUpdate:sort": n[4] ||= (e) => L.value = e,
			"query-fields": vt.value,
			"inline-query-field-keys": yt.value,
			"auto-refreshable": !1,
			onRefresh: n[5] ||= (e) => t.data?.refreshPage?.(k.value ? "asset-copy-ledger" : t.page),
			onQuery: q,
			onReset: q
		}, pe({
			"toolbar-actions": _(() => [k.value && t.data?.openRelated ? (f(), o(g(v), {
				key: 0,
				size: "sm",
				"icon-only": "",
				title: C("查看对应划转记录"),
				"aria-label": C("查看对应划转记录"),
				onClick: n[0] ||= (e) => t.data.openRelated("asset-transfers", "", {})
			}, {
				default: _(() => [d(g(y), {
					name: "arrow-left-right",
					size: 14
				})]),
				_: 1
			}, 8, ["title", "aria-label"])) : s("", !0), d(g(v), {
				size: "sm",
				"icon-only": "",
				"aria-label": C("导出"),
				title: C("导出"),
				onClick: Et
			}, {
				default: _(() => [d(g(y), {
					name: "download",
					size: 14
				})]),
				_: 1
			}, 8, ["aria-label", "title"])]),
			"cell-symbol": _(({ row: e }) => [l("span", De, [
				e.iconUrl ? (f(), c("img", {
					key: 0,
					alt: "",
					src: e.iconUrl
				}, null, 8, Oe)) : s("", !0),
				l("strong", null, h(String(e.symbol || "—").split("/")[0]), 1),
				String(e.symbol).includes("/") ? (f(), c("small", ke, "/" + h(String(e.symbol).split("/")[1]), 1)) : s("", !0)
			])]),
			"cell-ownerType": _(({ row: e }) => [d(g(Ce), {
				round: "",
				size: "sm",
				type: e.ownerType === "商户" ? "warning" : "primary"
			}, {
				default: _(() => [u(h(C(e.ownerType)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-product": _(({ row: e }) => [d(g(Ce), {
				round: "",
				size: "sm",
				type: e.product === "合约" ? "primary" : "default"
			}, {
				default: _(() => [u(h(C(e.product) || "—"), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-action": _(({ row: e }) => [d(g(v), {
				size: "sm",
				"icon-only": "",
				"aria-label": wt.value + " " + e.id,
				title: wt.value,
				onClick: (t) => Tt(e)
			}, {
				icon: _(() => [d(g(y), {
					name: O.value && t.data?.openRelated ? "external-link" : "eye",
					size: 15
				}, null, 8, ["name"])]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])]),
			"cell-id": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Tt(e)
			}, h(e.id), 9, Ae)]),
			"cell-uid": _(({ row: e }) => [w.value === "copy-follow-orders" ? (f(), c("button", {
				key: 0,
				class: "ops-link",
				onClick: (t) => Y("copy-follow-accounts", e.uid)
			}, h(e.uid), 9, je)) : t.data?.openUserProfile ? (f(), c("button", {
				key: 1,
				class: "ops-link",
				onClick: (n) => t.data.openUserProfile(e.uid)
			}, h(e.uid), 9, Me)) : D.value ? (f(), c("button", {
				key: 2,
				class: "ops-link",
				onClick: (t) => X(e)
			}, h(e.uid), 9, Ne)) : (f(), c("span", Pe, h(e.uid), 1))]),
			"cell-leaderUid": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => X(e)
			}, h(e.leaderUid), 9, Fe)]),
			"cell-nickname": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => M.value ? X(e) : Y("copy-leaders", e.leaderId + ":" + e.business)
			}, h(e.nickname), 9, Ie)]),
			"cell-status": _(({ row: e }) => [d(g(Ce), {
				round: "",
				size: "sm",
				type: It(e.status)
			}, {
				default: _(() => [u(h(C(e.status)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			"cell-account": _(({ row: e }) => [e.accountRole === "跟单子账户" || e.accountRole === "带单子账户" ? (f(), c("button", {
				key: 0,
				class: "ops-link",
				onClick: (t) => Y(e.accountRole === "跟单子账户" ? "asset-follow-subaccounts" : "asset-lead-subaccounts", e.account)
			}, h(e.account), 9, Le)) : (f(), c("span", Re, h(e.account || "—"), 1))]),
			"cell-relatedId": _(({ row: e }) => [e.order ? (f(), c("button", {
				key: 0,
				class: "ops-link",
				onClick: (n) => t.data?.openRelated ? t.data.openRelated("trade-order", e.order, e) : Y(E.value.leadOrders.some((t) => t.ownerId === e.ownerId && t.id === e.order) ? "copy-lead-orders" : "copy-follow-orders", e.order)
			}, h(e.order), 9, ze)) : e.settlement ? (f(), c("button", {
				key: 1,
				class: "ops-link",
				onClick: (t) => Y("copy-settlements", e.settlement)
			}, h(e.settlement), 9, Be)) : (f(), c("span", Ve, h(e.relatedId || "—"), 1))]),
			"cell-sourceOrder": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Z(e, e.sourceOrder)
			}, h(e.sourceOrder), 9, He)]),
			"cell-followOrder": _(({ row: e }) => [e.followOrder ? (f(), c("button", {
				key: 0,
				class: "ops-link",
				onClick: (t) => Z(e, e.followOrder)
			}, h(e.followOrder), 9, Ue)) : (f(), c("span", We, h(C(e.status === "已跳过" || e.evidence === "交易方确认未成交" ? "未生成订单" : "待原请求确认")), 1))]),
			"cell-relation": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Y("copy-follow-accounts", e.relation)
			}, h(e.relation), 9, Ge)]),
			"cell-unresolved": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Y("copy-executions", e.id)
			}, h(e.unresolved), 9, Ke)]),
			"cell-performance": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Y("copy-executions", e.id)
			}, h(C(e.performance)), 9, qe)]),
			"cell-counts": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Y("copy-executions", e.id)
			}, h(e.counts), 9, Je)]),
			"cell-currentUsers": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => Nt(e)
			}, h(e.currentUsers), 9, Ye)]),
			"cell-remaining": _(({ row: e }) => [l("button", {
				class: "ops-link",
				onClick: (t) => M.value ? Nt(e) : X(e)
			}, h(e.remaining), 9, Xe)]),
			_: 2
		}, [m(gt.value, (e) => ({
			name: `header-${e}`,
			fn: _(({ column: t }) => [u(h(t.title), 1), d(g(we), { content: ht[e][+(g(S) === "en-US")] }, {
				default: _(({ triggerAttrs: t }) => [l("span", he(t, {
					class: "ops-hint",
					"aria-label": U(e),
					onClick: n[1] ||= be(() => {}, ["stop"])
				}), [d(g(y), {
					name: "circle-help",
					size: 12
				})], 16, Ee)]),
				_: 2
			}, 1032, ["content"])])
		}))]), 1032, [
			"aria-label",
			"columns",
			"data",
			"total",
			"current-page",
			"page-size",
			"filters",
			"sort",
			"query-fields",
			"inline-query-field-keys"
		])), d(g(xe), {
			"model-value": !!R.value,
			title: kt.value,
			size: "min(720px, 96vw)",
			"onUpdate:modelValue": n[9] ||= (e) => {
				e || J();
			}
		}, {
			default: _(() => [R.value ? (f(), c("article", Ze, [
				M.value ? s("", !0) : (f(), c("p", Qe, h(R.value.id), 1)),
				(f(!0), c(i, null, m(Dt.value, (e) => (f(), c("section", { key: e.name }, [l("h3", null, h(C(e.name)), 1), l("dl", null, [(f(!0), c(i, null, m(e.keys, (e) => (f(), c(i, { key: e }, [l("dt", null, h(U(e)), 1), l("dd", null, h(C(R.value[e])), 1)], 64))), 128))])]))), 128)),
				D.value && !M.value ? (f(), c("section", $e, [l("h3", null, h(C("变动明细")), 1), d(g(b), {
					"keep-empty-header": "",
					columns: g(ee)([
						[
							"kind",
							"变动类型",
							"Movement"
						],
						[
							"amount",
							"金额(U)",
							"Amount (U)"
						],
						[
							"basis",
							"依据",
							"Basis"
						],
						[
							"time",
							"时间",
							"Time",
							145
						]
					], g(S) === "en-US"),
					data: jt.value,
					"row-key": "id",
					"columns-configurable": !1,
					"show-pagination": !1,
					refreshable: !1
				}, {
					"cell-basis": _(({ row: e }) => [l("button", {
						class: "ops-link",
						onClick: (t) => Y("copy-settlements", e.basis)
					}, h(e.basis), 9, et)]),
					_: 1
				}, 8, ["columns", "data"])])) : s("", !0),
				M.value ? (f(), c("section", tt, [
					l("p", null, h(C("业务范围")) + "　" + h(C(String(P.value.business || "全部业务"))), 1),
					Array.isArray(bt.value) ? (f(), c("p", nt, h(C("统计期间")) + "　" + h(bt.value.filter(Boolean).join(" – ")), 1)) : s("", !0),
					l("h3", null, h(C("用户待补明细")), 1),
					d(g(b), {
						"keep-empty-header": "",
						columns: g(ee)([
							[
								"uid",
								"用户UID",
								"User UID"
							],
							[
								"product",
								"业务／玩法",
								"Product"
							],
							[
								"added",
								"期间新增(U)",
								"New loss (U)"
							],
							[
								"recovered",
								"期间抵扣(U)",
								"Recovered (U)"
							],
							[
								"remaining",
								"当前待补(U)",
								"Outstanding (U)"
							]
						], g(S) === "en-US"),
						data: At.value,
						"row-key": "id",
						"columns-configurable": !1,
						"show-pagination": !1,
						refreshable: !1
					}, null, 8, ["columns", "data"])
				])) : s("", !0),
				w.value === "copy-settlements" ? (f(), c("section", rt, [l("h3", null, h(C("计算依据")), 1), d(g(b), {
					"keep-empty-header": "",
					columns: g(ee)([
						[
							"id",
							"本期订单号",
							"Order ID"
						],
						[
							"end",
							"结束时间",
							"End time"
						],
						[
							"pnl",
							"净盈亏(U)",
							"Net P&L (U)"
						]
					], g(S) === "en-US"),
					data: Mt.value,
					"row-key": "id",
					"columns-configurable": !1,
					"show-pagination": !1,
					refreshable: !1
				}, {
					"cell-id": _(({ row: e }) => [l("button", {
						class: "ops-link",
						onClick: (t) => Z(e, e.id)
					}, h(e.id), 9, it)]),
					_: 1
				}, 8, ["columns", "data"])])) : s("", !0),
				w.value === "copy-settlements" && Number(R.value.due) > 0 ? (f(), c("p", at, h(C("分润全部归带单员。")), 1)) : s("", !0),
				D.value && R.value.phase === "已退出" ? (f(), c("p", ot, h(C("正式退出后，本轮剩余亏损终止结转。")), 1)) : s("", !0),
				t.data?.inspectReceipt && t.data.reviewExecution && w.value === "copy-executions" && ["核查中", "待核查"].includes(R.value.status) ? (f(), c("div", st, [z.value ? (f(), c(i, { key: 1 }, [
					d(g(v), { onClick: Pt }, {
						default: _(() => [u(h(C("核对原请求")), 1)]),
						_: 1
					}),
					V.value ? (f(), c("p", ct, h(C(V.value)), 1)) : s("", !0),
					l("label", null, [u(h(C("核查说明")), 1), ye(l("textarea", {
						"onUpdate:modelValue": n[7] ||= (e) => B.value = e,
						maxlength: "300",
						rows: "2"
					}, null, 512), [[_e, B.value]])]),
					H.value ? (f(), c("p", lt, h(C(H.value)), 1)) : s("", !0),
					d(g(v), {
						variant: "primary",
						disabled: !V.value || $.value,
						onClick: Ft
					}, {
						default: _(() => [u(h(C("保存核查记录")), 1)]),
						_: 1
					}, 8, ["disabled"])
				], 64)) : (f(), o(g(v), {
					key: 0,
					onClick: n[6] ||= (e) => z.value = !0
				}, {
					default: _(() => [u(h(C("核查执行结果")), 1)]),
					_: 1
				}))])) : s("", !0),
				Ot.value.length ? (f(), c("section", ut, [l("h3", null, h(C("关联记录")), 1), l("ul", null, [(f(!0), c(i, null, m(Ot.value, (e) => (f(), c("li", { key: e.key }, [l("button", {
					class: "ops-link",
					onClick: (t) => Y(e.page, e.ref)
				}, h(C(e.text)) + " · " + h(e.ref), 9, dt)]))), 128))])])) : s("", !0),
				M.value ? (f(), o(g(v), {
					key: 8,
					onClick: n[8] ||= (e) => Nt(R.value)
				}, {
					default: _(() => [u(h(C("查看用户明细")), 1)]),
					_: 1
				})) : s("", !0)
			])) : s("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])]));
	}
}), [["__scopeId", "data-v-2d6b9af8"]]);
//#endregion
export { x as default };

//# sourceMappingURL=OperationsPreview-B7rfF-qZ.js.map