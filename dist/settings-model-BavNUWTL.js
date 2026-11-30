//#region src/components/copy-workspace/settings-model.ts
function e(e, t, n, r, i, a = 1, o) {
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
var t = {
	"copy-rules": "业务设置",
	"copy-application-settings": "申请设置",
	"copy-grade-settings": "带单员等级",
	"copy-display": "带单标签",
	"copy-products": "币种配置",
	"copy-frontend-settings": "前端配置演示"
}, n = {
	"copy-trial-settings": "copy-rules",
	"copy-business-settings": "copy-rules",
	"copy-levels": "copy-grade-settings",
	"copy-tags": "copy-display",
	"copy-coins": "copy-products"
};
function r(e, n) {
	return Object.hasOwn(t, n) && (e === "platform" || [
		"copy-application-settings",
		"copy-grade-settings",
		"copy-products"
	].includes(n));
}
function i(e, t) {
	for (let n of e) {
		if (n.when && t[n.when[0]] !== n.when[1] || n.kind !== "number") continue;
		let e = t[n.key], r = Number(e);
		if (!e?.trim() || !Number.isFinite(r) || r < n.min || r > n.max) return `${n.label}须在 ${n.min} 至 ${n.max} 之间`;
		let i = r / (n.step || 1);
		if (Math.abs(i - Math.round(i)) > 1e-6) return `${n.label}的最小调整单位为 ${n.step || 1}`;
	}
	return "";
}
var a = [
	["预测资金与分润", "涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。"],
	["每日分润结算", "每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。"],
	["智能比例", "跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。"],
	["退出与名额", "用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。"]
], o = [
	"青铜",
	"白银",
	"黄金",
	"铂金",
	"黑金",
	"传奇"
];
function s(e) {
	for (let t = 0; t < o.length; t++) {
		if (+e["equity" + t] == 0 != (+e["count" + t] == 0)) return `${o[t]}权益与人数需同时填写或均为 0`;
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
export { e as a, i as c, o as i, a as n, r as o, s as r, t as s, n as t };

//# sourceMappingURL=settings-model-BavNUWTL.js.map