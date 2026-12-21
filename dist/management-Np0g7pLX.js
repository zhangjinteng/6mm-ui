import { ref as e } from "vue";
//#region src/components/copy-workspace/management.ts
function t() {
	let t = e(!1), n = e(!1), r = "", i = "";
	async function a(e, a, o) {
		if (t.value) return !1;
		t.value = !0, n.value = !1;
		try {
			let t = JSON.stringify([a, o]);
			r !== t && (i = Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join(""), r = t);
			let n = await e(a, {
				...o,
				requestId: i
			});
			if (!n?.reference || !["updated", "replayed"].includes(n.outcome)) throw Error("Unknown command receipt");
			return r = "", !0;
		} catch {
			return n.value = !0, !1;
		} finally {
			t.value = !1;
		}
	}
	return {
		busy: t,
		failed: n,
		submit: a
	};
}
var n = {
	business: ["业务设置", "Business settings"],
	application: ["申请条件", "Application requirements"],
	funding: ["首次入金", "Initial funding"],
	limits: ["平台等级规则", "Platform grade limits"],
	capacity: ["预测跟随名额", "Prediction follower capacity"],
	Start: ["权益起点 (USDT)", "Minimum equity (USDT)"],
	Base: ["基础名额", "Base seats"],
	Bonus: ["奖励名额", "Bonus seats"],
	policy: ["等级配置", "Grade settings"],
	Enabled: ["开放跟单（该归属全部业务）", "Allow copy trading for all products of this owner"],
	MaxLeaders: ["每人最多跟随人数（跨业务）", "Max leaders per user across products"],
	InsufficientDays: ["连续资金不足天数", "Consecutive days of insufficient funds"],
	InactiveDays: ["连续未带单天数", "Consecutive inactive days"],
	MerchantCanConfigure: ["允许归属方配置", "Allow owner configuration"],
	MinReapplyDays: ["最短再申请间隔（天）", "Min reapplication delay (days)"],
	MaxReapplyDays: ["最长再申请间隔（天）", "Max reapplication delay (days)"],
	ReapplyDays: ["再申请间隔（天）", "Reapplication delay (days)"],
	LeadMinimum: ["带单最低入金 (USDT)", "Min lead deposit (USDT)"],
	FollowMinimum: ["跟单最低入金 (USDT)", "Min copy deposit (USDT)"],
	ManualReview: ["人工审核", "Manual review"],
	WindowDays: ["统计天数", "Period (days)"],
	MinRegistrationDays: ["最少注册天数", "Min registration days"],
	MinTradingDays: ["最少交易天数", "Min trading days"],
	MinClosedOrders: ["最少已结订单", "Min closed orders"],
	MaxDrawdown: ["最大回撤 (%)", "Max drawdown (%)"],
	DowngradeDays: ["连续未达标降级天数", "Days below grade before downgrade"],
	cap: ["分润上限 (%)", "Share cap (%)"],
	seats: ["名额上限", "Seat limit"],
	Rate: ["实际分润 (%)", "Profit share (%)"],
	MaxSeats: ["跟随名额", "Seats"],
	Unit: ["最小单位", "Unit"],
	Minimum: ["最低金额 (USDT)", "Minimum (USDT)"],
	SettledStake: ["7 天已结算下注额 (USDT)", "7-day settled stake (USDT)"],
	Equity: ["跟随总权益 (USDT)", "Follower equity (USDT)"],
	Followers: ["跟随人数", "Followers"],
	BRONZE: ["青铜", "Bronze"],
	SILVER: ["白银", "Silver"],
	GOLD: ["黄金", "Gold"],
	PLATINUM: ["铂金", "Platinum"],
	BLACK_GOLD: ["黑金", "Black gold"],
	LEGEND: ["传奇", "Legend"],
	DIAMOND: ["钻石", "Diamond"],
	MASTER: ["大师", "Master"],
	PREDICTION: ["预测", "Prediction"],
	CONTRACT: ["合约", "Futures"],
	商户: ["商户", "Merchant"],
	白标: ["白标", "White label"]
};
function r(e, t) {
	let [r, i] = e.split(".");
	if (i && (r === "Start" || r === "Base")) return (t ? "Tier " + i : "第 " + i + " 档") + " · " + n[r][+!!t];
	let a = (e) => n[e]?.[+!!t] || e;
	return (i ? a(i) + " · " : "") + a(r);
}
//#endregion
export { r as n, t };

//# sourceMappingURL=management-Np0g7pLX.js.map