import { Ca as e, Ur as t, Xr as n } from "./src-CAKEb7YK.js";
import { i as r, u as i } from "./Loading-DsPriS-4.js";
import { t as a } from "./management-Np0g7pLX.js";
import { Fragment as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createTextVNode as f, createVNode as p, defineComponent as m, openBlock as h, ref as g, renderList as _, toDisplayString as v, unref as y, vModelCheckbox as b, vModelSelect as x, vModelText as S, watch as C, withCtx as w, withDirectives as T, withModifiers as E } from "vue";
//#region src/components/copy-workspace/QualificationForm.vue?vue&type=script&setup=true&lang.ts
var D = ["disabled"], O = ["value"], k = { key: 0 }, A = ["disabled"], j = ["disabled"], M = {
	key: 1,
	class: "management-error",
	role: "alert"
}, N = ["disabled"], P = /*#__PURE__*/ r(/* @__PURE__ */ m({
	__name: "QualificationForm",
	props: {
		row: {},
		platform: { type: Boolean },
		save: { type: Function }
	},
	emits: ["saved"],
	setup(e, { emit: t }) {
		let n = e, r = t, { locale: c } = i(), p = (e, t) => c.value === "en-US" ? t : e, { busy: m, failed: C, submit: w } = a(), P = g(""), F = g(!1), I = s(() => {
			let e = [], { platformCancelId: t, merchantCancelId: r } = n.row;
			return typeof t != "string" || typeof r != "string" || typeof n.row.qualificationVersion != "string" ? e : ((n.platform ? t : r) || e.push({
				id: "",
				title: p("取消带单资格", "Cancel qualification")
			}), n.platform && t && e.push({
				id: t,
				title: p("恢复平台取消的资格", "Restore platform cancellation")
			}), r && e.push({
				id: r,
				title: p("恢复归属方取消的资格", "Restore owner cancellation")
			}), e);
		}), L = g(I.value[0]?.id);
		async function R() {
			!P.value.trim() || L.value === void 0 || await w(n.save, "copy-leaders", {
				projectId: n.row.id,
				expectedVersion: n.row.qualificationVersion,
				kind: L.value ? "RESTORE" : "CANCEL",
				cancelId: L.value,
				reason: P.value.trim(),
				allowReapply: !L.value && F.value
			}) && r("saved");
		}
		return (e, t) => I.value.length ? (h(), u("form", {
			key: 0,
			class: "qualification-form",
			onSubmit: E(R, ["prevent"])
		}, [
			d("label", null, [f(v(p("资格操作", "Qualification action")) + " ", 1), T(d("select", {
				"onUpdate:modelValue": t[0] ||= (e) => L.value = e,
				disabled: y(m)
			}, [(h(!0), u(o, null, _(I.value, (e) => (h(), u("option", {
				key: e.id,
				value: e.id
			}, v(e.title), 9, O))), 128))], 8, D), [[x, L.value]])]),
			d("p", null, v(L.value ? p("只恢复所选取消记录。带单与原订阅均需另行开启。", "Only this cancellation is lifted. Lead and copy trading remain paused.") : p("取消后停止新增跟随，存量订单继续结算。", "Cancellation stops new copies. Existing orders still settle.")), 1),
			L.value ? l("", !0) : (h(), u("label", k, [T(d("input", {
				type: "checkbox",
				"onUpdate:modelValue": t[1] ||= (e) => F.value = e,
				disabled: y(m)
			}, null, 8, A), [[b, F.value]]), f(v(p("允许重新申请", "Allow reapplication")), 1)])),
			d("label", null, [f(v(p("操作原因", "Reason")), 1), T(d("textarea", {
				name: "reason",
				"onUpdate:modelValue": t[2] ||= (e) => P.value = e,
				disabled: y(m),
				required: "",
				maxlength: "500"
			}, null, 8, j), [[S, P.value]])]),
			y(C) ? (h(), u("p", M, v(p("操作未确认。请刷新核对或用原内容重试。", "Action unconfirmed. Refresh or retry without changes.")), 1)) : l("", !0),
			d("button", {
				class: "qualification-submit",
				type: "submit",
				disabled: y(m) || !P.value.trim()
			}, v(L.value ? p("确认恢复", "Confirm restoration") : p("确认取消资格", "Confirm cancellation")), 9, N)
		], 32)) : l("", !0);
	}
}), [["__scopeId", "data-v-c1357a9b"]]), F = {
	outcome: ["已入账结果", "Posted result"],
	returned: ["实际返还 (U)", "Returned (U)"],
	net: ["净盈亏 (U)", "Net P&L (U)"],
	bookedAt: ["入账时间", "Booked"],
	projectId: ["项目编号", "Project"],
	uid: ["用户 ID", "User ID"],
	leaderUid: ["带单员 ID", "Leader ID"],
	executionUid: ["执行账号 ID", "Execution ID"],
	business: ["业务", "Business"],
	status: ["状态", "Status"],
	ownerName: ["归属名称", "Owner"],
	ownerType: ["归属类型", "Owner type"],
	ownerId: ["归属 ID", "Owner ID"],
	grade: ["带单等级", "Grade"],
	locked: ["等级锁定", "Grade locked"],
	occupied: ["合计占位", "Total occupied"],
	reserved: ["入金预占", "Joining"],
	held: ["实际占位", "Held"],
	gridCell: ["网格区间", "Grid range"],
	active: ["跟随中", "Active"],
	subscriptionId: ["订阅编号", "Subscription"],
	allowReapply: ["允许重新申请", "Reapplication allowed"],
	cancelId: ["原取消记录", "Cancellation ID"],
	authority: ["操作方", "Authority"],
	initial: ["首次投入 (U)", "Initial (U)"],
	capitalBase: ["本金基数 (U)", "Capital base (U)"],
	cumulative: ["累计已结算盈亏 (U)", "Settled P&L (U)"],
	confirmedShare: ["已确认分润 (U)", "Confirmed share (U)"],
	remaining: ["本轮待补亏损 (U)", "Subscription loss (U)"],
	play: ["玩法", "Game"],
	seq: ["来源序号", "Sequence"],
	sourceOrder: ["带单订单 ID", "Lead order ID"],
	targetOrder: ["跟单订单 ID", "Copy order ID"],
	round: ["原场次", "Source round"],
	targetRound: ["跟随场次", "Copy round"],
	latency: ["受理间隔 (ms)", "Delay (ms)"],
	accepted: ["跟单受理", "Accepted"],
	skipped: ["已跳过", "Skipped"],
	pending: ["待确认", "Pending"],
	reason: ["执行原因", "Reason"],
	kind: ["结算类型", "Bill type"],
	rate: ["分润比例", "Share rate"]
}, I = {
	WIN: ["中奖", "Win"],
	LOSE: ["未中奖", "Loss"],
	DRAW: ["平局", "Draw"],
	CANCELED: ["已取消", "Canceled"],
	CONTRACT: ["合约", "Futures"],
	PREDICTION: ["预测", "Prediction"],
	UP_DOWN: ["涨跌", "Up/down"],
	GRID: ["网格", "Grid"],
	DORMANT: ["待恢复", "Awaiting resumption"],
	HIGH_LOW: ["自选", "High/low"],
	白标: ["白标", "White label"],
	商户: ["商户", "Merchant"],
	ENABLED: ["已开启", "Enabled"],
	DISABLED: ["未开启", "Disabled"],
	DISQUALIFIED: ["已取消资格", "Disqualified"],
	CANCEL: ["取消资格", "Cancel"],
	RESTORE: ["恢复资格", "Restore"],
	QUALIFICATION_PAUSED: ["资格变更暂停", "Qualification paused"],
	ACTIVE: ["跟随中", "Active"],
	PAUSED: ["已暂停", "Paused"],
	RISK_PAUSED: ["风控暂停", "Risk pause"],
	SHARE_RESERVE_INSUFFICIENT: ["分润预留不足", "Insufficient reserve"],
	JOINING: ["加入中", "Joining"],
	EXITING: ["退出中", "Exiting"],
	CLOSED: ["已结束", "Closed"],
	JOIN_REJECTED: ["加入失败", "Join failed"],
	ACCEPTED: ["已受理", "Accepted"],
	SKIPPED: ["已跳过", "Skipped"],
	PENDING: ["待处理", "Pending"],
	PLANNING: ["计算中", "Planning"],
	SUBMITTING: ["提交中", "Submitting"],
	UNKNOWN: ["待核实", "Unconfirmed"],
	REJECTED: ["已拒绝", "Rejected"],
	PAID: ["已支付", "Paid"],
	WAITING_FUNDS: ["等待资金", "Awaiting funds"],
	DAILY: ["日结", "Daily"],
	EXIT: ["退出结算", "Exit"],
	platform_admin: ["平台", "Platform"],
	merchant_admin: ["商户", "Merchant"],
	PLATFORM: ["平台", "Platform"],
	MERCHANT: ["商户", "Merchant"],
	BRONZE: ["青铜", "Bronze"],
	SILVER: ["白银", "Silver"],
	GOLD: ["黄金", "Gold"],
	PLATINUM: ["铂金", "Platinum"],
	BLACK_GOLD: ["黑金", "Black gold"],
	LEGEND: ["传奇", "Legend"]
}, L = "id uid leaderUid business status capitalBase cumulative remaining confirmedShare initial executionUid projectId time", R = "id uid leaderUid play status amount outcome net returned targetOrder sourceOrder gridCell round targetRound latency time bookedAt executionUid projectId subscriptionId business", z = {
	fields: L,
	sortable: "time uid capitalBase cumulative",
	states: "ACTIVE DORMANT QUALIFICATION_PAUSED PAUSED RISK_PAUSED SHARE_RESERVE_INSUFFICIENT JOINING EXITING CLOSED JOIN_REJECTED",
	id: ["订阅编号", "Subscription"],
	time: ["最近结算截止", "Last cutoff"]
}, B = {
	fields: R,
	sortable: "time uid amount latency",
	id: ["执行编号", "Execution"],
	time: ["带单受理时间", "Lead accepted"]
}, V = {
	"copy-leaders": {
		fields: "id uid business status grade locked executionUid occupied reserved held active time",
		sortable: "time uid occupied active",
		states: "ENABLED DISABLED DISQUALIFIED",
		id: F.projectId,
		time: ["申请时间", "Applied"]
	},
	"copy-leader-changes": {
		fields: "id uid business status authority projectId reason allowReapply cancelId time",
		sortable: "time uid",
		states: "CANCEL RESTORE",
		id: ["变更编号", "Change"],
		time: ["生效时间", "Effective"]
	},
	"copy-follow-accounts": z,
	"copy-exit-losses": {
		...z,
		fields: "id uid leaderUid business status remaining cumulative time projectId executionUid",
		sortable: "time uid remaining"
	},
	"copy-lead-orders": {
		fields: "id uid play status accepted skipped pending sourceOrder gridCell round seq time executionUid projectId business",
		sortable: "time seq accepted skipped",
		id: ["受理事件 ID", "Event ID"],
		time: B.time
	},
	"copy-executions": {
		...B,
		fields: R.replace("status", "status reason"),
		states: "ACCEPTED SKIPPED PLANNING PENDING SUBMITTING UNKNOWN REJECTED"
	},
	"copy-follow-orders": B,
	"copy-settlements": {
		fields: "id uid leaderUid business kind status amount rate cumulative remaining time subscriptionId projectId",
		sortable: "time uid amount cumulative",
		states: "PAID WAITING_FUNDS PENDING",
		id: ["账单编号", "Bill"],
		time: ["结算截止", "Cutoff"]
	}
}, H = /* @__PURE__ */ new Set([
	"returned",
	"net",
	"initial",
	"capitalBase",
	"cumulative",
	"confirmedShare",
	"remaining",
	"amount",
	"rate"
]), U = {
	EXPIRED: "已过跟随截止时间",
	BUSINESS_DISABLED: "该归属已关闭跟单",
	TARGET_EXPIRED: "目标已过期",
	BELOW_UNIT: "低于最小单位",
	INACTIVE_OR_BEFORE_BOUNDARY: "未处于可跟随状态或早于跟随起点",
	OVERALL_STOP_LOSS: "已触发整体止损",
	INSUFFICIENT_BALANCE: "余额不足",
	INSUFFICIENT_AVAILABLE_BALANCE: "可用余额不足",
	INVALID_SOURCE_ROUND: "原场次无效",
	PREDICTION_ROUND_MISMATCH: "场次不匹配"
}, W = /* @__PURE__ */ new Set([
	"outcome",
	"business",
	"status",
	"ownerType",
	"grade",
	"kind",
	"play",
	"authority"
]);
function G(e, t, n) {
	let r = V[e], i = +!!n, a = {
		...F,
		id: r.id,
		time: r.time,
		amount: e === "copy-settlements" ? ["应付分润 (U)", "Share due (U)"] : ["跟单金额 (U)", "Copy amount (U)"]
	};
	function o(e, t) {
		if (t == null || t === "") return "—";
		let r = String(t);
		return e === "locked" || e === "allowReapply" ? t ? n ? "Yes" : "是" : n ? "No" : "否" : W.has(e) ? I[r]?.[i] ?? r : e === "reason" && !n ? U[r] || r : H.has(e) ? (r.includes(".") ? r.replace(/0+$/, "").replace(/\.$/, "") : r) + (e === "rate" ? "%" : "") : r;
	}
	let s = r.fields.split(" ");
	t && (s.splice(s.indexOf("status") + 1, 0, "ownerName"), s.push("ownerType", "ownerId"));
	let c = s.map((e) => ({
		key: e,
		title: a[e][i],
		sortable: r.sortable.split(" ").includes(e),
		align: H.has(e) ? "right" : "left",
		width: e === "id" ? 210 : [
			"round",
			"time",
			"targetRound",
			"sourceOrder",
			"targetOrder",
			"subscriptionId",
			"projectId",
			"reason",
			"bookedAt"
		].includes(e) ? 198 : H.has(e) ? 176 : e === "status" || e === "ownerName" ? 158 : 128,
		formatter: (t) => o(e, t)
	})), l = [], u = (e, t, n) => l.push({
		key: e,
		type: "select",
		label: a[e][i],
		placeholder: a[e][i],
		clearable: !0,
		width: n,
		options: t.split(" ").map((t) => ({
			label: o(e, t),
			value: t
		}))
	}), d = (e, t, n, r) => l.push({
		key: e,
		type: "keyword",
		label: t,
		placeholder: t,
		clearable: !0,
		maxlength: n,
		width: r
	});
	return [
		"copy-executions",
		"copy-follow-orders",
		"copy-lead-orders"
	].includes(e) || u("business", "CONTRACT PREDICTION", 128), d("userId", F.uid[i], 64, 125), r.states && u("status", r.states, 162), d("keyword", n ? "Record / project / user ID" : "记录编号 / 项目 / 用户 ID", 160, 214), t && (u("ownerType", "白标 商户", 145), d("ownerName", F.ownerName[i], 128, 148)), {
		columns: c,
		fields: l,
		format: o
	};
}
//#endregion
//#region src/components/copy-workspace/RecordsTable.vue?vue&type=script&setup=true&lang.ts
var K = ["title", "onClick"], q = {
	key: 0,
	class: "record-details"
}, J = /*#__PURE__*/ r(/* @__PURE__ */ m({
	__name: "RecordsTable",
	props: {
		host: {},
		page: {},
		reference: {},
		save: { type: Function },
		load: { type: Function }
	},
	setup(r) {
		let a = r, { locale: m } = i(), b = s(() => m.value === "en-US"), x = s(() => b.value ? a.page.en : a.page.name), S = s(() => G(a.page.id, a.host === "platform", b.value)), T = g(a.reference ? { keyword: a.reference } : {}), E = g({ ...T.value }), D = g({
			key: "",
			order: null
		}), O = g(1), k = g(20), A = g([]), j = g(0), M = g(!1), N = g(!1), F = g(0), I = g(!1), L = g();
		function R(e) {
			O.value = 1, T.value = { ...e }, E.value = { ...e };
		}
		function z() {
			D.value = {
				key: "",
				order: null
			}, R({});
		}
		C([D, k], () => {
			O.value = 1;
		}), C([
			() => a.load,
			O,
			k,
			E,
			D,
			F
		], async ([e, t, n, r, i], o, s) => {
			let c = !0;
			s(() => {
				c = !1;
			}), M.value = !0, N.value = !1, L.value = void 0, A.value = [];
			try {
				let o = await e({
					view: a.page.id,
					page: t,
					size: n,
					filters: { ...r },
					sort: { ...i }
				});
				if (!c) return;
				if (!Array.isArray(o.rows) || !Number.isSafeInteger(o.total) || o.total < 0) throw Error("Invalid records");
				I.value = o.canWrite === !0, j.value = o.total;
				let s = Math.max(1, Math.ceil(o.total / n));
				t > s ? O.value = s : A.value = o.rows;
			} catch {
				c && (N.value = !0, j.value = 0);
			} finally {
				c && (M.value = !1);
			}
		}, { immediate: !0 });
		function B(e) {
			return [
				"ACCEPTED",
				"PAID",
				"ENABLED",
				"ACTIVE",
				"RESTORE"
			].includes(String(e)) ? "success" : [
				"DISQUALIFIED",
				"CANCEL",
				"JOIN_REJECTED",
				"REJECTED"
			].includes(String(e)) ? "danger" : [
				"DISABLED",
				"CLOSED",
				"SKIPPED"
			].includes(String(e)) ? "default" : "warning";
		}
		return (i, a) => (h(), u(o, null, [p(y(t), {
			"keep-empty-header": "",
			class: "copy-full-list",
			"fill-height": "",
			"aria-label": x.value,
			columns: S.value.columns,
			data: A.value,
			total: j.value,
			loading: M.value,
			error: N.value ? b.value ? "Failed to load records" : "记录加载失败" : void 0,
			sort: D.value,
			"onUpdate:sort": a[0] ||= (e) => D.value = e,
			"current-page": O.value,
			"onUpdate:currentPage": a[1] ||= (e) => O.value = e,
			"page-size": k.value,
			"onUpdate:pageSize": a[2] ||= (e) => k.value = e,
			filters: T.value,
			"onUpdate:filters": a[3] ||= (e) => T.value = e,
			"query-fields": S.value.fields,
			"inline-query-field-keys": S.value.fields.map((e) => e.key),
			"auto-refreshable": !1,
			"columns-configurable": !1,
			onQuery: R,
			onReset: z,
			onRefresh: a[4] ||= (e) => F.value++,
			onRetry: a[5] ||= (e) => F.value++
		}, {
			"cell-id": w(({ row: e }) => [d("button", {
				class: "record-link",
				title: String(e.id),
				onClick: (t) => L.value = e
			}, v(e.id), 9, K)]),
			"cell-status": w(({ row: t }) => [p(y(e), {
				size: "sm",
				type: B(t.status)
			}, {
				default: w(() => [f(v(S.value.format("status", t.status)), 1)]),
				_: 2
			}, 1032, ["type"])]),
			_: 1
		}, 8, [
			"aria-label",
			"columns",
			"data",
			"total",
			"loading",
			"error",
			"sort",
			"current-page",
			"page-size",
			"filters",
			"query-fields",
			"inline-query-field-keys"
		]), p(y(n), {
			"model-value": !!L.value,
			title: x.value,
			size: "min(560px,96vw)",
			"onUpdate:modelValue": a[7] ||= (e) => {
				e || (L.value = void 0);
			}
		}, {
			default: w(() => [L.value ? (h(), u("dl", q, [(h(!0), u(o, null, _(S.value.columns, (e) => (h(), u(o, { key: e.key }, [d("dt", null, v(e.title), 1), d("dd", null, v(S.value.format(e.key, L.value[e.key])), 1)], 64))), 128))])) : l("", !0), L.value && I.value && r.save && r.page.id === "copy-leaders" ? (h(), c(P, {
				key: String(L.value.id),
				row: L.value,
				platform: r.host === "platform",
				save: r.save,
				onSaved: a[6] ||= (e) => F.value++
			}, null, 8, [
				"row",
				"platform",
				"save"
			])) : l("", !0)]),
			_: 1
		}, 8, ["model-value", "title"])], 64));
	}
}), [["__scopeId", "data-v-4c36f66b"]]);
//#endregion
export { J as default };

//# sourceMappingURL=RecordsTable-BlC-MK0e.js.map