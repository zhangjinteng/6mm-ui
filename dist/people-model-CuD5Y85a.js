import { i as e, r as t } from "./session-book-dragbaeW.js";
import { inject as n, provide as r, reactive as i } from "vue";
//#region src/components/copy-workspace/settings-model.ts
function a(e, t, n, r, i, a = 1, o) {
	return {
		key: e,
		label: t,
		initial: String(n),
		kind: "number",
		min: r,
		max: i,
		step: a,
		hint: o
	};
}
function o(e, t, n = !0, r) {
	return {
		key: e,
		label: t,
		initial: n ? "开启" : "关闭",
		kind: "switch",
		hint: r
	};
}
function s(e, t, n, r = n[0]) {
	return {
		key: e,
		label: t,
		options: n,
		initial: r,
		kind: "choice"
	};
}
var c = {
	"copy-rules": "业务设置",
	"copy-application-settings": "申请设置",
	"copy-grade-settings": "带单员等级",
	"copy-display": "带单标签",
	"copy-products": "币种配置",
	"copy-frontend-settings": "前端配置演示"
}, l = {
	"copy-trial-settings": "copy-rules",
	"copy-business-settings": "copy-rules",
	"copy-levels": "copy-grade-settings",
	"copy-tags": "copy-display",
	"copy-coins": "copy-products"
};
function u(e, t) {
	return Object.hasOwn(c, t) && (e === "platform" || [
		"copy-application-settings",
		"copy-grade-settings",
		"copy-products"
	].includes(t));
}
function d() {
	let e = i({});
	return {
		loadSettings(t, n) {
			return {
				...Object.fromEntries(n.map((e) => [e.key, e.initial])),
				...e[t]
			};
		},
		saveSettings(t, n) {
			e[t] = { ...n };
		}
	};
}
var f = Symbol("copy-preview-settings");
function p() {
	let e = d();
	return r(f, e), e;
}
function m() {
	return n(f, d, !0);
}
function h(e, t) {
	for (let n of e) {
		if (n.when && t[n.when[0]] !== n.when[1] || n.kind !== "number") continue;
		let e = t[n.key], r = Number(e);
		if (!e?.trim() || !Number.isFinite(r) || r < n.min || r > n.max) return `${n.label}须在 ${n.min} 至 ${n.max} 之间`;
		let i = r / (n.step || 1);
		if (Math.abs(i - Math.round(i)) > 1e-6) return `${n.label}的最小调整单位为 ${n.step || 1}`;
	}
	return "";
}
var g = [
	{
		title: "业务总控",
		fields: [o("enabled", "跟单总开关", !0, "关闭后暂停真实和模拟的新开仓、加仓与下注，已有交易、退出和结算继续处理。")]
	},
	{
		title: "真实跟单限制",
		fields: [a("maxFollowing", "每位用户最多同时执行的带单员数", 5, 1, 100, 1, "同一所属范围内按带单员去重，调低上限只限制新增。"), a("insufficientDays", "连续资金不足（天）", 7, 1, 365, 1, "达到期限且无未完成交易或划转，可释放名额并转为待恢复。")]
	},
	{
		title: "模拟跟单设置",
		fields: [
			o("trialEnabled", "允许新建模拟项目"),
			a("trialBudget", "每个项目的初始模拟资金（U）", 1e4, 100, 1e6),
			a("maxTrials", "每位用户同时模拟项目数", 5, 1, 100)
		]
	}
], _ = [
	["预测资金与分润", "涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。"],
	["每日分润结算", "每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。"],
	["智能比例", "跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。"],
	["退出与名额", "用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。"]
];
function v() {
	return [
		{
			title: "申请与审核（共用）",
			fields: [o("accept", "接受申请", !0, "同时控制合约、预测的新申请。"), o("manual", "人工审核", !1, "关闭时条件达标自动通过，开启后转人工审核。")]
		},
		...["合约", "预测"].map((e) => ({
			title: e + "申请条件",
			fields: [
				o(e + "daysOn", "检查注册天数"),
				{
					...a(e + "days", "注册天数至少（天）", 30, 0, 3650),
					when: [e + "daysOn", "开启"]
				},
				o(e + "tradesOn", "检查累计已结束交易笔数"),
				{
					...a(e + "trades", "累计已结束交易至少（笔）", 20, 0, 1e5, 1, e === "合约" ? "仅统计已结束实盘仓位。" : "合并统计三个预测玩法已结算的真实订单。"),
					when: [e + "tradesOn", "开启"]
				}
			]
		})),
		{
			title: "重新申请（共用）",
			fields: [a("reapply", "被拒后再次申请间隔（天）", 7, 0, 365)]
		}
	];
}
var y = [
	"青铜",
	"白银",
	"黄金",
	"铂金",
	"黑金",
	"传奇"
], b = [
	0,
	100,
	1e3,
	5e3,
	1e4,
	5e4
], x = [
	0,
	100,
	300,
	500,
	800,
	1e3
], S = [
	10,
	11,
	12,
	14,
	15,
	20
], C = [a("downgrade", "连续不达标天数", 3, 1, 30), a("inactive", "连续未带单天数", 30, 0, 365, 1, "填写 0 表示关闭自动取消资格。")];
function w(e) {
	let t = [];
	return y.forEach((n, r) => {
		let i = (e === "合约" ? [
			100,
			3e4,
			5e4,
			1e5,
			5e5,
			1e6
		] : [
			100,
			3e3,
			5e3,
			1e4,
			5e4,
			1e5
		])[r];
		t.push(a("start" + r, `第${r + 1}档起点（U）`, b[r], 0, 1e8, .01), a("seats" + r, `第${r + 1}档基础名额`, x[r], 0, 1e5), a("volume" + r, n + "近7天" + (e === "合约" ? "成交额" : "已结算下注额") + "（U）", i, .01, 1e10, .01), a("equity" + r, n + "跟单用户总权益（U）", [
			0,
			0,
			500,
			5e3,
			5e4,
			5e5
		][r], 0, 1e9, .01), a("count" + r, n + "跟单人数", [
			0,
			0,
			50,
			100,
			300,
			500
		][r], 0, 1e6), a("extra" + r, n + "额外名额", [
			0,
			100,
			250,
			250,
			500,
			500
		][r], 0, 1e5), a("cap" + r, n + "分润上限（%）", S[r], 0, 20, .1));
	}), t;
}
function T(e) {
	for (let t = 0; t < y.length; t++) {
		if (+e["equity" + t] == 0 != (+e["count" + t] == 0)) return `${y[t]}权益与人数需同时填写或均为 0`;
		if (t) {
			if (["start", "seats"].some((n) => +e[n + t] <= +e[n + (t - 1)])) return "资金起点和基础名额须逐档增加";
			if ([
				"volume",
				"equity",
				"count",
				"extra",
				"cap"
			].some((n) => +e[n + t] < +e[n + (t - 1)])) return "高等级的条件、名额及上限不能低于前一等级";
		}
	}
	return "";
}
//#endregion
//#region src/components/copy-workspace/people-model.ts
var E = [
	{
		ownerId: "WL1001",
		ownerType: "白标",
		ownerName: "AlphaEx"
	},
	{
		ownerId: "MER6001",
		ownerType: "商户",
		ownerName: "Alpha Embed"
	},
	{
		ownerId: "WL1002",
		ownerType: "白标",
		ownerName: "NovaTrade"
	}
], D = [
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
], O = {
	platform: "总后台",
	merchant: "商户后台",
	"white-label": "白标后台"
};
function k(e, t) {
	return e === "platform" || t === (e === "white-label" ? "WL1001" : "MER6001");
}
function A(e) {
	return e.restrictions.length ? "已取消" : "正常";
}
function j(e, t, n, r, i, a, o, s) {
	let { key: c, uid: l, nickname: u, business: d, ownerId: f, ownerType: p, ownerName: m } = t, h = e.changes.filter((e) => e.leaderKey === c).length + 1;
	e.changes.unshift({
		id: "CHG" + t.account.slice(4) + "-" + String(h).padStart(3, "0"),
		leaderId: t.id,
		leaderKey: c,
		uid: l,
		nickname: u,
		business: d,
		ownerId: f,
		ownerType: p,
		ownerName: m,
		action: n,
		before: r,
		after: i,
		reason: a,
		operator: o,
		time: s,
		method: o === "系统" ? "自动" : "人工"
	});
}
function M(n = "platform", r = t(n)) {
	let i = {
		leaders: [],
		relations: [],
		trials: [],
		changes: []
	};
	return D.forEach((t, a) => {
		let o = E[a % E.length];
		if (!k(n, o.ownerId)) return;
		let s = "LDR" + (1001 + a), c = String(93611001 + a);
		for (let [n, l] of ["合约", "预测"].entries()) {
			let u = s + ":" + l, d = a * 2 + n, f = "2026-10-" + String(10 + a) + " 09:00", p = "LEAD" + (7001 + d), m = e(r, p), h = r.leadOrders.filter((e) => e.account === p && e.end), g = h.filter((e) => Number(e.pnl) > 0).length, _ = {
				...o,
				id: s,
				uid: c,
				nickname: t,
				business: l,
				key: u,
				executionUid: String(93631001 + a),
				account: p,
				grade: y[d % y.length],
				locked: d % 7 == 4,
				service: d % 9 == 7 ? "已暂停" : "带单中",
				needsConsent: !1,
				restrictions: [],
				roi: (100 * Number(m.pnl) / Number(m.budget)).toFixed(2) + "%",
				pnl: m.pnl,
				equity: m.equity,
				drawdown: (2400 / Number(m.budget)).toFixed(2) + "%",
				winRate: (100 * g / h.length).toFixed(1) + "%",
				applied: f,
				lastOrder: r.leadOrders.find((e) => e.account === p)?.time ?? ""
			};
			i.leaders.push(_), j(i, _, "获得资格", "未开通", "正常", "带单申请审核通过", "系统", f), d % 8 == 5 && (_.restrictions.push({
				host: "platform",
				allowReapply: !1,
				reason: "资格复核中",
				at: "2026-11-30 10:30"
			}), _.service = "已暂停", _.needsConsent = !0, j(i, _, "取消资格", "正常", "总后台取消", "资格复核中", "总后台", "2026-11-30 10:30"));
			for (let c = 0; c < 2; c++) {
				let f = a * 4 + n * 2 + c, p = "COPY" + (8001 + f), m = e(r, p), h = c === 1 && a % 2 == 0 ? "2026-11-26 10:05" : "", g = {
					...o,
					id: "REL" + (2001 + f),
					uid: String(93621001 + f),
					executionUid: String(93641001 + f),
					nickname: t,
					follower: [
						"星河",
						"白露",
						"听海",
						"木舟"
					][f % 4] + String(f + 1).padStart(2, "0"),
					leaderId: s,
					leaderKey: u,
					business: l,
					product: l === "合约" ? "合约" : [
						"涨跌预测",
						"自选预测",
						"预测网格"
					][f % 3],
					account: p,
					status: h ? "已退出" : _.restrictions.length || f % 8 == 4 ? "已暂停" : "跟单中",
					...m,
					started: "2026-11-10 08:30",
					ended: h
				};
				if (i.relations.push(g), c === 0) {
					let e = 32 - f;
					i.trials.push({
						...o,
						leaderId: s,
						leaderKey: u,
						uid: g.uid,
						nickname: t,
						business: l,
						product: g.product,
						id: "TRY" + (4001 + d),
						account: "SIM" + (9001 + d),
						budget: "1000.00",
						pnl: e.toFixed(2),
						equity: (1e3 + e).toFixed(2),
						roi: (e / 10).toFixed(2) + "%",
						counts: "8 / 2 / 0",
						status: d % 3 == 2 ? "已结束" : "模拟中",
						started: g.started,
						ended: d % 3 == 2 ? "2026-11-27 13:00" : ""
					});
				}
			}
		}
	}), i.changes.sort((e, t) => t.time.localeCompare(e.time)), i;
}
var N = Symbol("copy-preview-people");
function P(e, t) {
	let n;
	r(N, () => n ??= i(M(e(), t())));
}
function F() {
	let e = n(N, void 0);
	return e ? e() : i(M());
}
function I(e, t) {
	if (!k(t, e.ownerId)) return [];
	let n = e.restrictions.find((e) => e.host === t), r = n ? ["恢复资格"] : ["取消资格"];
	return n && !n.allowReapply && r.push("解除申请限制"), t === "platform" && r.push("调整等级", e.locked ? "解除锁定" : "锁定等级"), !e.restrictions.length && !e.needsConsent && r.push(e.service === "带单中" ? "暂停带单" : "开启带单"), r;
}
function L(e, t, n, r, i, a = {}) {
	let o = e.leaders.find((e) => e.key === n);
	if (!o || !I(o, t).includes(r)) return "当前身份或业务状态不允许此操作";
	if (!i.trim()) return "请填写操作原因";
	let s = (/* @__PURE__ */ new Date()).toLocaleString("sv-SE").slice(0, 19), c = o.restrictions.find((e) => e.host === t), l, u;
	switch (r) {
		case "取消资格":
			l = A(o), o.restrictions.push({
				host: t,
				allowReapply: a.allowReapply ?? !0,
				reason: i.trim(),
				at: s
			}), o.service = "已暂停", o.needsConsent = !0;
			for (let t of e.relations) t.leaderKey === n && t.status === "跟单中" && (t.status = "已暂停");
			u = O[t] + "取消";
			break;
		case "恢复资格":
			l = O[t] + "取消", o.restrictions = o.restrictions.filter((e) => e.host !== t), u = A(o);
			break;
		case "解除申请限制":
			if (!c) return "当前没有可解除的申请限制";
			l = "禁止重新申请", c.allowReapply = !0, u = "允许重新申请";
			break;
		case "调整等级":
			if (!a.grade || !y.includes(a.grade) || a.grade === o.grade) return "请选择不同的目标等级";
			l = o.grade, o.grade = a.grade, u = o.grade;
			break;
		case "锁定等级":
		case "解除锁定":
			l = o.locked ? "已锁定" : "自动评定", o.locked = r === "锁定等级", u = o.locked ? "已锁定" : "自动评定";
			break;
		default: l = o.service, o.service = r === "暂停带单" ? "已暂停" : "带单中", u = o.service;
	}
	return j(e, o, r, l, u, i.trim(), O[t], s), "";
}
function R(e) {
	let t = (e) => (e / 100).toFixed(2), n = Math.round(Number(e.budget) * 100), r = Math.round(Number(e.pnl) * 100), i = [{
		id: "SF-" + e.id + "-00",
		account: e.account,
		order: "—",
		entry: "初始模拟资金",
		amount: e.budget,
		before: "0.00",
		after: e.budget,
		time: e.started
	}];
	return {
		flows: i,
		orders: Array.from({ length: 10 }, (a, o) => {
			let s = String(o + 1).padStart(2, "0"), c = "SO-" + e.id + "-" + s, l = "2026-11-" + (11 + o) + " 14:00", u = o < 8, d = o === 7 ? r - 7 * Math.trunc(r / 8) : Math.trunc(r / 8);
			return u && (i.unshift({
				id: "SF-" + e.id + "-" + s,
				account: e.account,
				order: c,
				entry: "模拟交易净盈亏",
				amount: t(d),
				before: t(n),
				after: t(n + d),
				time: l
			}), n += d), {
				id: c,
				time: l,
				product: e.product,
				status: u ? "模拟成交" : "已跳过",
				pnl: u ? t(d) : "—",
				reason: u ? "—" : "超出模拟单笔限额"
			};
		}).reverse()
	};
}
function z(e, t, n) {
	let r = new Date(Date.UTC(2026, 10, 30 - n + 1)).toISOString().slice(0, 10), i = e.leadOrders.filter((e) => e.account === t.account), a = i.filter((e) => e.end && e.end >= r), o = i.reduce((e, t) => e + Number(t.floating || 0), 0), s = a.reduce((e, t) => e + Number(t.pnl), 0) + o, c = a.filter((e) => Number(e.pnl) > 0).length, l = a.filter((e) => Number(e.pnl) < 0).length, u = e.ledger.filter((e) => e.account === t.account).filter((e) => e.entry === "项目资金转入" || e.time < r).reduce((e, t) => e + Number(t.amount), 0), d = /* @__PURE__ */ new Map();
	for (let e of a) {
		let t = e.end.slice(0, 10);
		d.set(t, (d.get(t) || 0) + Number(e.pnl));
	}
	d.set("2026-11-30", (d.get("2026-11-30") || 0) + o);
	let f = u, p = u, m = 0;
	for (let e of [...d.keys()].sort()) f += d.get(e) || 0, p = Math.max(p, f), p > 0 && (m = Math.max(m, 100 * (p - f) / p));
	let h = e.followOrders.filter((e) => e.leaderId === t.id && e.business === t.business).reduce((e, t) => e + Number(t.floating || 0) + (t.end >= r ? Number(t.pnl) : 0), 0);
	return {
		periodPnl: s.toFixed(2),
		followPnl: h.toFixed(2),
		roi: u ? (s * 100 / u).toFixed(2) + "%" : "—",
		winRate: a.length ? (100 * c / a.length).toFixed(2) + "%" : "—",
		winsLosses: c + " / " + l,
		drawdown: m.toFixed(2) + "%"
	};
}
function B(e, t) {
	let n = e.filter((e) => e.leaderKey === t.key && e.status !== "已退出"), r = n.filter((e) => e.status === "跟单中");
	return {
		occupied: new Set(n.map((e) => e.uid)).size,
		executing: new Set(r.map((e) => e.uid)).size,
		managed: (Number(t.equity) + n.reduce((e, t) => e + Number(t.equity), 0)).toFixed(2)
	};
}
function V(e, t, n) {
	let r = 0;
	for (let n = 0; n < y.length; n++) Number(e.equity) >= Number(t["start" + n]) && (r = Number(t["seats" + n]));
	let i = y.indexOf(e.grade), a = Math.min(Number(n["rate" + i] ?? 10), Number(t["cap" + i]));
	return {
		cap: r + Number(t["extra" + i]),
		shareRate: a + "%"
	};
}
//#endregion
export { c as C, h as D, m as E, u as S, o as T, C as _, z as a, y as b, P as c, F as d, l as f, _ as g, s as h, k as i, A as l, g as m, I as n, B as o, v as p, L as r, V as s, O as t, R as u, T as v, p as w, a as x, w as y };

//# sourceMappingURL=people-model-CuD5Y85a.js.map