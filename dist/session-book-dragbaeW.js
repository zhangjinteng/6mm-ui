import { computed as e, inject as t, provide as n, reactive as r } from "vue";
//#region src/components/copy-workspace/operations-data.ts
var i = {
	"copy-lead-orders": "leadOrders",
	"copy-follow-orders": "followOrders",
	"copy-executions": "executions",
	"copy-settlements": "settlements",
	"copy-exit-losses": "losses",
	"copy-share-ledger": "ledger"
}, a = [
	"北辰",
	"海盐",
	"林舟",
	"青禾",
	"南星",
	"小满",
	"阿远",
	"山月",
	"云帆",
	"冬青",
	"临川",
	"秋池"
], o = [
	[
		"WL1001",
		"白标",
		"AlphaEx"
	],
	[
		"MER6001",
		"商户",
		"Alpha Embed"
	],
	[
		"WL1002",
		"白标",
		"NovaTrade"
	]
], s = [
	"涨跌预测",
	"自选预测",
	"预测网格"
], c = (e) => e.toFixed(2), l = (e, t = "09:30:00") => `2026-11-${e} ${t}`;
function u(e, t) {
	let [n, r, i] = o[e % o.length], s = String(93611001 + e), c = t ? "预测" : "合约";
	return {
		id: "",
		time: "",
		status: "",
		ownerId: n,
		ownerType: r,
		ownerName: i,
		leaderUid: s,
		uid: s,
		leaderId: `LDR${1001 + e}`,
		nickname: a[e],
		business: c,
		product: c,
		account: `LEAD${7001 + e * 2 + t}`,
		symbol: t ? "BTC/USDT" : "ETH/USDT"
	};
}
function d(e, t) {
	return {
		...e,
		uid: String(93621001 + t),
		relation: `REL${2001 + t}`,
		account: `COPY${8001 + t}`
	};
}
function f(e, t, n, r, i, a = !1, o) {
	let u = e.business === "合约", d = u ? "合约" : s[r % s.length], f = o ?? (!u && i !== null && i < 0 ? -i : a ? 100 : 50), p = i === null ? u ? "持仓中" : "待开奖" : u ? "已平仓" : i > 0 ? "已中奖" : "未中奖", m = l(n, `${i === null ? "18" : "10"}:${String(10 + r).padStart(2, "0")}:${a ? "00" : "01"}`), h = i === null ? "" : l(n, `11:${String(10 + r).padStart(2, "0")}:00`);
	return {
		...e,
		product: d,
		id: t,
		time: m,
		end: h,
		status: p,
		phase: h ? "已结束" : "进行中",
		amount: c(f),
		plan: c(f),
		volume: c(f * (u ? 5 : 1)),
		fee: u ? "0.15" : "0.00",
		pnl: i === null ? "" : c(i),
		floating: !h && u ? "3.50" : "",
		direction: u ? "做多" : d === "预测网格" ? "目标格子" : "看涨",
		position: u ? `POS-${t}` : "",
		fill: u ? `FILL-${t}` : "",
		leverage: u ? "5×" : "",
		quantity: u ? c(f * 5 / 2500) : "",
		price: u ? "2500.00" : "",
		round: d === "涨跌预测" ? `BTC-${n}-10${10 + r}` : "",
		period: d === "自选预测" ? "60s" : "",
		estimatedOdds: d === "涨跌预测" ? "1.80" : "",
		grid: d === "预测网格" ? "BTC 92,000–92,100 · 10:00–12:00" : "",
		odds: u || d === "涨跌预测" && i === null ? "" : i !== null && i > 0 ? c(1 + i / f) : "1.80",
		contractVersion: "V3",
		role: a ? "带单" : "跟单"
	};
}
function p(e, t, n) {
	let r = u(t, n), i = `${String(t + 1).padStart(2, "0")}${n}`, a = n ? 3 : 1, s = Math.floor(t / o.length) % 4, p = s === 3 ? 10 : 40, m = [d(r, t * 4 + n * 2), d(r, t * 4 + n * 2 + 1)];
	function h(a, o, l, u) {
		let d = `${i}-${String(a + 10)}`, h = f(r, `LO-${d}`, o, a, l, !0), g = [];
		for (let { f: r, result: i, pnl: c } of u) {
			let l = m[r], u = `EX-${d}-${r}`, _ = {
				...l,
				id: u,
				time: h.time,
				status: i,
				product: h.product,
				sourceOrder: h.id,
				followOrder: "",
				signal: `SIG-${d}`,
				request: `REQ-${d}-${r}`,
				plan: "50.00",
				reason: i === "已生成订单" ? "已收到业务订单回执" : i === "已跳过" ? "可执行资金不足" : "请求超时，等待原请求回执"
			};
			if (i === "已生成订单") {
				let i = a === 3 && s === 2 ? 300 + 10 * (t * 4 + n * 2 + r) + p - 20 - .5 : void 0, m = f(l, `FO-${d}-${r}`, o, a, c ?? null, !1, i);
				Object.assign(m, {
					sourceOrder: h.id,
					execution: u,
					performance: "正常执行",
					plannedActual: `${m.plan} / ${m.amount}`
				}), g.push(m), e.followOrders.push(m), _.followOrder = m.id, _.plan = m.plan;
			}
			e.executions.push(_);
		}
		let _ = (e) => c(g.reduce((t, n) => t + Number(n[e] || 0), 0));
		return Object.assign(h, {
			counts: `${g.length} / ${u.length}`,
			unresolved: String(u.filter((e) => e.result === "待核查").length),
			copyVolume: _("volume"),
			copyFee: _("fee"),
			copyPnl: g.some((e) => e.pnl !== "") ? _("pnl") : "",
			copyFloating: g.some((e) => e.floating !== "") ? _("floating") : ""
		}), e.leadOrders.push(h), g;
	}
	let g = h(6, 12, -24, [{
		f: 0,
		result: "已生成订单",
		pnl: -20
	}])[0], _ = [[], []];
	for (let e = 0; e < a; e++) {
		let t = n ? (p === 10 ? [
			4,
			3,
			3
		] : [
			30,
			6,
			4
		])[e] : p, [r] = h(e, 20, n ? t * 2 : 24 + e, [{
			f: 0,
			result: "已生成订单",
			pnl: t
		}]), [i] = h(e + 9, 20, n ? -10 : -30, [{
			f: 1,
			result: "已生成订单",
			pnl: n ? -5 : -15
		}]);
		_[0].push(r), _[1].push(i);
	}
	h(3, 20, null, [{
		f: 0,
		result: "已生成订单",
		pnl: null
	}]), h(4, 20, null, [{
		f: 0,
		result: "待核查"
	}]), h(5, 29, null, [{
		f: 0,
		result: "已跳过"
	}]);
	let v = /* @__PURE__ */ new Map();
	function y(t, n, r, i, a, o = {}) {
		let s = v.get(t.account) ?? 0, l = s + a;
		v.set(t.account, l), e.ledger.push({
			...t,
			id: n,
			time: r,
			entry: i,
			status: "已入账",
			amount: c(a),
			before: c(s),
			after: c(l),
			settlement: "",
			transfer: `TX-${n}`,
			...o
		});
	}
	for (let e of [r, ...m]) y(e, `FL-${e.account}-IN`, l(10), "项目资金转入", e === r ? 1e3 : 300 + 10 * (Number(e.relation.slice(3)) - 2001));
	let b = [...e.leadOrders, ...e.followOrders].filter((e) => e.leaderId === r.leaderId && e.business === r.business && e.end);
	for (let e of b.sort((e, t) => e.end.localeCompare(t.end))) y(e, `FL-${e.id}`, e.end, "交易净盈亏入账", Number(e.pnl), { order: e.id });
	function x(t, n, a, o, u, d) {
		let f = m[t], p = `ST-${i}-${n}`, h = o.reduce((e, t) => e + Number(t.pnl), 0), g = Math.min(u, Math.max(h, 0)), _ = Math.max(h - u, 0), b = Math.max(u - h, 0), x = _ * .1, S = x ? s === 1 ? "已预留待发放" : s === 2 ? "预留不足" : "已到账" : "无需分润", C = S === "已到账", w = l(a, "00:00:00"), T = {
			...f,
			id: p,
			time: w,
			status: S,
			trigger: d,
			periodStart: l(a - 1, "00:00:00"),
			net: c(h),
			recovery: c(g),
			opening: c(u),
			remaining: c(b),
			billable: c(_),
			rate: "10%",
			due: c(x),
			reserved: c(C || S === "已预留待发放" ? x : 0),
			actual: c(C ? x : 0),
			rateBasis: d === "退出最终核算" ? "退出核算时锁定" : "北京时间零点比例",
			reason: S === "预留不足" ? "项目闲置资金不足，暂停新增，旧交易继续收尾" : S === "已预留待发放" ? "已确认分润并足额预留，等待发放" : "",
			basis: o.map((e) => e.id).join(" · ")
		};
		if (o.forEach((e) => e.settlement = p), e.settlements.push(T), C) {
			let t = `TX-${i}-${n}`, o = l(a, "00:02:00");
			y(f, `FL-${i}-${n}-D`, o, "用户分润扣款", -x, {
				settlement: p,
				transfer: t
			});
			let s = {
				...f,
				uid: r.leaderUid,
				account: `SHARE-${r.leaderId}`
			}, c = e.ledger.filter((e) => e.account === s.account).at(-1);
			c && v.set(s.account, Number(c.after)), y(s, `FL-${i}-${n}-C`, o, "带单员分润入账", x, {
				settlement: p,
				transfer: t
			});
		}
		return T;
	}
	let S = t % 2 == 0, C = x(0, "A", 13, [g], 0, "每日核算"), w = x(0, "B", 21, _[0], 20, "每日核算"), T = x(1, "C", 21, _[1], 0, "每日核算"), E = S ? x(1, "D", 26, [], 15, "退出最终核算") : void 0;
	E && Object.assign(E, {
		time: l(26, "10:04:00"),
		periodStart: l(26, "00:00:00")
	}), E && y(m[1], `FL-${i}-OUT`, l(26, "10:05:00"), "退出返款", -(v.get(m[1].account) ?? 0), { settlement: E.id });
	let D = (t, n, r, a, o, s, u) => {
		e.losses.push({
			...m[t],
			id: `LS-${i}-${t}`,
			time: l(n, "00:00:00"),
			status: o ? "已终止结转" : s ? "待抵扣" : "已抵扣",
			phase: o ? "已退出" : "跟随中",
			added: c(r),
			recovered: c(a),
			terminated: c(o),
			remaining: c(s),
			events: u.join(","),
			settlement: t ? (E ?? T).id : w.id
		});
	};
	D(0, 21, 20, Number(w.recovery), 0, Number(w.remaining), [C.id, w.id]), D(1, S ? 26 : 21, 15, 0, S ? 15 : 0, S ? 0 : 15, E ? [T.id, E.id] : [T.id]);
}
function m(e) {
	let t = {
		leadOrders: [],
		followOrders: [],
		executions: [],
		settlements: [],
		losses: [],
		ledger: []
	};
	for (let n = 0; n < a.length; n++) e !== "platform" && o[n % 3][0] !== (e === "white-label" ? "WL1001" : "MER6001") || (p(t, n, 0), p(t, n, 1));
	return Object.values(t).forEach((e) => e.sort((e, t) => t.time.localeCompare(e.time) || e.id.localeCompare(t.id))), t;
}
function h(e, t) {
	let n = (e, t) => String(e ?? "").toLowerCase().includes(t);
	return e.filter((e) => Object.entries(t).every(([t, r]) => {
		if (r == null || r === "") return !0;
		let i = String(r).trim().toLowerCase();
		return t === "keyword" ? [
			"id",
			"uid",
			"leaderUid",
			"nickname",
			"leaderId",
			"relation",
			"account",
			"sourceOrder",
			"followOrder",
			"execution",
			"settlement",
			"transfer",
			"symbol",
			"basis"
		].some((t) => n(e[t], i)) : t === "leader" ? [
			"nickname",
			"leaderId",
			"leaderUid"
		].some((t) => n(e[t], i)) : t === "date" && Array.isArray(r) ? (!r[0] || e.time.slice(0, 10) >= r[0]) && (!r[1] || e.time.slice(0, 10) <= r[1]) : t === "account" ? n(e.account, i) : e[t] === r;
	}));
}
function g(e, t) {
	let n = (t.startsWith("LEAD") ? e.leadOrders : e.followOrders).filter((e) => e.account === t), r = e.ledger.filter((e) => e.account === t), i = r.filter((e) => e.entry === "项目资金转入"), a = e.settlements.filter((e) => e.account === t && e.status === "已预留待发放"), o = (e, t) => e.reduce((e, n) => e + Number(n[t] || 0), 0);
	return {
		budget: c(o(i, "amount")),
		pnl: c(o(n, "pnl")),
		fee: c(o(n, "fee")),
		equity: c(o(r, "amount") + o(n, "floating")),
		reserve: c(o(a, "reserved"))
	};
}
//#endregion
//#region src/components/copy-workspace/session-book.ts
var _ = Symbol("copy-preview-book");
function v(t) {
	return e(() => r(m(t())));
}
function y(e) {
	let t = v(e);
	return n(_, t), t;
}
function b(e) {
	return t(_, () => v(e), !0);
}
//#endregion
export { i as a, g as i, b as n, h as o, m as r, y as t };

//# sourceMappingURL=session-book-dragbaeW.js.map