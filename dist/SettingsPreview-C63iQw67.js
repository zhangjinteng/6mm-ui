import { aa as e, wi as t, yr as n } from "./src-RILchNJr.js";
import { a as r, i, u as a } from "./Loading-DsPriS-4.js";
import { g as o, i as ee, o as te, s as ne, t as s } from "./Table-DtyEP2hl.js";
import { a as c, c as re, i as l, n as ie, o as ae, r as oe, s as se, t as ce } from "./settings-model-BavNUWTL.js";
import { Fragment as u, computed as d, createBlock as f, createCommentVNode as p, createElementBlock as m, createElementVNode as h, createSlots as le, createTextVNode as g, createVNode as _, defineComponent as ue, onDeactivated as de, openBlock as v, ref as y, renderList as b, toDisplayString as x, unref as S, watch as fe, withCtx as C } from "vue";
//#region src/components/copy-workspace/settings-locale.ts
var w = {
	业务: "Business",
	筛选状态: "Filter by status",
	业务设置: "Business settings",
	申请设置: "Application settings",
	带单员等级: "Lead trader grades",
	带单标签: "Lead trader tags",
	币种配置: "Trading symbols",
	前端配置演示: "Player configuration preview",
	"管理全平台跟单开关、真实执行名额及模拟项目。": "Manage the platform switch, live seats and simulated projects.",
	"申请入口和审核方式共用，合约、预测分别检查准入条件。": "Applications share a review process. Futures and prediction use separate eligibility criteria.",
	"按业务制定资金档位、等级条件及分润上限。": "Set funding tiers, grade criteria and profit-sharing ceilings for each business.",
	"查看平台等级规则，在授权上限内配置本级实际分润比例。": "Review platform grades and set rates for your own account within its permitted ceilings.",
	"设置原产品已开放币种的跟单限制。": "Configure copy limits for instruments available in the underlying product.",
	"仅展示当前主体已获授权的币种，参数受平台范围约束。": "This list contains instruments authorized for this account. Platform limits apply.",
	"按业务管理固定标签的启用状态、展示顺序，查看达标带单员。": "Manage visibility and order of predefined tags and view qualifying lead traders.",
	"模拟带单员推荐参数与用户跟单设置，使用交易前资产试算单笔金额。": "Try lead trader recommendations and follower preferences using pre-trade balances.",
	"当前身份没有此配置页的访问权限。": "This account cannot access this settings page.",
	取消修改: "Discard changes",
	保存配置: "Save settings",
	已取消未保存的修改: "Changes discarded.",
	保存成功: "Saved.",
	保存失败: "Save failed.",
	全部玩法: "All games",
	全部状态: "All statuses",
	搜索币种: "Search symbols",
	搜索标签名称: "Search tags",
	重置筛选: "Reset filters",
	业务总控: "Business control",
	真实跟单限制: "Live copy limits",
	模拟跟单设置: "Simulation settings",
	跟单总开关: "Enable copy trading",
	"关闭后暂停真实和模拟的新开仓、加仓与下注，已有交易、退出和结算继续处理。": "Switching off pauses new positions, increases and bets in live and simulated copies. Existing trades, exits and settlement continue.",
	每位用户最多同时执行的带单员数: "Maximum active lead traders per user",
	"同一所属范围内按带单员去重，调低上限只限制新增。": "Count distinct lead traders within the same account scope. A lower limit applies to new copies.",
	"连续资金不足（天）": "Insufficient funding (consecutive days)",
	"达到期限且无未完成交易或划转，可释放名额并转为待恢复。": "Seats can be released after the period elapses and outstanding trades and transfers clear.",
	允许新建模拟项目: "Allow new simulations",
	"每个项目的初始模拟资金（U）": "Starting virtual balance per project (U)",
	每位用户同时模拟项目数: "Concurrent simulations per user",
	固定规则说明: "Fixed business rules",
	预测资金与分润: "Prediction funding and profit sharing",
	每日分润结算: "Daily profit sharing",
	智能比例: "Smart ratio",
	退出与名额: "Exits and seats",
	"涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。": "Direction, target and grid share one prediction subscription and balance. Posted net results are combined across those games. Futures has separate accounting.",
	"每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。": "At 00:00 server time, posted net profit first recovers losses. Only gains above the confirmed profit basis are shared. Open positions and unsettled bets enter a later batch when posted. The midnight grade and rate are locked, and the basis advances after full reservation and bill confirmation.",
	"跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。": "Copy amount = lead order amount × eligible follower equity ÷ eligible lead trader equity. Use pre-trade equity for futures and pre-trade total assets for prediction, after profit-sharing reserves.",
	"用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。": "Cancellation stops new orders. An occupied seat is released when exit completes. A subscription awaiting recovery exits without taking a seat. Overall stop loss pauses new orders and retains the subscription and loss basis.",
	"申请与审核（共用）": "Application and review (shared)",
	接受申请: "Accept applications",
	"同时控制合约、预测的新申请。": "Controls new applications for both businesses.",
	人工审核: "Manual review",
	"关闭时条件达标自动通过，开启后转人工审核。": "Eligible applicants are approved automatically unless manual review is enabled.",
	合约申请条件: "Futures eligibility",
	预测申请条件: "Prediction eligibility",
	检查注册天数: "Check account age",
	"注册天数至少（天）": "Minimum account age (days)",
	检查累计已结束交易笔数: "Check completed trades",
	"累计已结束交易至少（笔）": "Minimum completed trades",
	"仅统计已结束实盘仓位。": "Counts closed live positions.",
	"合并统计三个预测玩法已结算的真实订单。": "Counts settled live orders across the three prediction games.",
	"重新申请（共用）": "Reapplication (shared)",
	"被拒后再次申请间隔（天）": "Reapplication cooldown after rejection (days)",
	合约: "Futures",
	预测: "Prediction",
	涨跌预测: "Direction",
	自选预测: "Target",
	预测网格: "Grid",
	开启: "On",
	关闭: "Off",
	降级与资格规则: "Downgrades and qualification",
	连续不达标天数: "Consecutive days below criteria",
	连续未带单天数: "Inactive days",
	"填写 0 表示关闭自动取消资格。": "Set to zero to disable automatic disqualification.",
	资金对应基础名额: "Base seats by funding tier",
	"总名额等于资金档基础名额加本业务等级额外名额。": "Total seats equal base seats plus the grade bonus for this business.",
	等级条件与额外奖励: "Grade criteria and benefits",
	"近7天交易额须达标，用户总权益与跟单人数满足一项即可。": "The seven-day volume threshold is required. Meet either the follower equity or follower count threshold.",
	"资金档位起点（U）": "Starting equity (U)",
	基础跟单名额: "Base seats",
	等级: "Grade",
	"7天成交额（U）": "7D volume (U)",
	"7天已结算下注额（U）": "7D settled stake (U)",
	"用户总权益（U）": "Follower equity (U)",
	或跟单人数: "Or followers",
	额外名额: "Bonus seats",
	"平台分润上限（%）": "Platform ceiling (%)",
	"所属实际比例（%）": "Actual rate (%)",
	操作: "Actions",
	编辑规则: "Edit rules",
	编辑档位: "Edit tier",
	编辑等级: "Edit grade",
	编辑实际比例: "Edit rate",
	固定: "Fixed",
	青铜: "Bronze",
	白银: "Silver",
	黄金: "Gold",
	铂金: "Platinum",
	黑金: "Black Gold",
	传奇: "Legend",
	币种: "Symbol",
	玩法: "Product",
	开放周期: "Enabled periods",
	最高跟单杠杆: "Max leverage",
	跟单状态: "Copy status",
	允许新增跟单: "Allow new copies",
	配置: "Configure",
	取消: "Cancel",
	保存: "Save",
	关闭面板: "Close",
	允许范围: "Allowed range",
	永续合约: "Perpetual",
	原玩法时间窗: "Game window",
	"30秒": "30s",
	"1分钟": "1m",
	"3分钟": "3m",
	"5分钟": "5m",
	逐周期参数: "Period limits",
	"使用已保存的币种范围配置周期。": "Use saved instrument limits to set each period.",
	"跟单参数只能收紧原产品及上级已开放的范围。已有仓位、开奖与结算继续处理。": "Limits must stay within the underlying product and parent scope. Existing positions, results and settlement continue.",
	"周期参数只影响本币种、本玩法的该周期。": "Changes apply to this symbol, game and period.",
	"最低跟单杠杆（倍）": "Minimum leverage (×)",
	"最高跟单杠杆（倍）": "Maximum leverage (×)",
	"单笔最小保证金（U）": "Minimum order margin (U)",
	"单笔保证金上限（U）": "Maximum order margin (U)",
	"单合约保证金上限（U）": "Instrument margin cap (U)",
	"每日开仓保证金上限（U）": "Daily opening margin cap (U)",
	"默认开仓滑点（%）": "Opening slippage (%)",
	"单笔最小下注（U）": "Minimum stake (U)",
	"单笔下注上限（U）": "Maximum stake (U)",
	"单币种未开奖上限（U）": "Pending stake cap (U)",
	"每日下注上限（U）": "Daily stake cap (U)",
	"每日亏损上限（U）": "Daily loss limit (U)",
	"单场下注上限（U）": "Round stake cap (U)",
	"周期单笔最小额（U）": "Period minimum (U)",
	"周期单笔最大额（U）": "Period maximum (U)",
	"最低赔率（含本金）": "Minimum odds (including stake)",
	"最低资金档固定为零，后续档位依次增加。": "The first tier starts at zero. Later thresholds must increase.",
	"实际比例按业务等级使用，不能超过平台分润上限。": "Actual rates apply by business and grade, up to the platform ceiling.",
	标签名称: "Tag",
	类型: "Type",
	统计周期: "Window",
	固定判定条件: "Criteria",
	排序: "Priority",
	状态: "Status",
	达标人数: "Qualifiers",
	编辑: "Edit",
	标签状态: "Tag enabled",
	展示顺序: "Display priority",
	带单员: "Lead trader",
	归属: "Owner",
	达标依据: "Evidence",
	查看: "View",
	当前没有达标带单员: "No qualifying lead traders.",
	没有符合筛选条件的标签: "No matching tags.",
	没有符合筛选条件的币种: "No matching symbols.",
	基础标签: "Identity",
	交易标签: "Trading",
	当前: "Current",
	近7天: "Last 7 days",
	近30天: "Last 30 days",
	累计: "All time",
	最近3个完整自然周: "Last 3 complete weeks",
	合约带单: "Futures lead trader",
	预测带单: "Prediction lead trader",
	新晋带单: "New lead trader",
	入驻满30天: "30-day member",
	首笔完成: "First trade",
	近期交易: "Recently active",
	活跃带单: "Active lead trader",
	持续盈利: "Consistent profit",
	高收益表现: "High return",
	低回撤表现: "Low drawdown",
	高胜率表现: "High win rate",
	盈利表现: "Profitable",
	跟单获利: "Profitable followers",
	人气带单: "Popular lead trader",
	达标带单员: "Qualifying lead traders",
	标签配置: "Tag settings",
	带单员配置: "Lead trader configuration",
	"设置新订阅的接收条件与推荐参数。": "Set admission requirements and recommendations for new subscriptions.",
	跟单用户配置: "Follower configuration",
	"根据资金方式、投入和交易前资产试算下一笔跟单。": "Preview the next order using the funding mode, budget and pre-trade assets.",
	单笔试算: "Order inputs",
	"最低跟单金额（U）": "Minimum allocation (U)",
	强制同步推荐参数: "Enforce recommendations",
	资金方式: "Funding mode",
	真实跟单: "Live copy",
	模拟跟单: "Simulation",
	"投入金额（U）": "Allocation (U)",
	预测玩法: "Prediction game",
	跟单方式: "Sizing mode",
	按比例跟单: "Fixed multiple",
	固定金额: "Fixed amount",
	跟单倍数: "Copy multiple",
	"每笔固定金额（U）": "Fixed amount per order (U)",
	"整体止损比例（%）": "Overall stop loss (%)",
	"带单员本笔金额（U）": "Lead order amount (U)",
	"带单员交易前权益（U）": "Pre-trade lead equity (U)",
	"带单员交易前总资产（U）": "Pre-trade lead assets (U)",
	"带单员应付分润预留（U）": "Lead profit-sharing reserve (U)",
	"用户交易前权益（U）": "Pre-trade follower equity (U)",
	"用户交易前总资产（U）": "Pre-trade follower assets (U)",
	"用户应付分润预留（U）": "Follower profit-sharing reserve (U)",
	本笔跟单试算: "Estimated copy amount",
	"整体止损触发后暂停新增，保留本轮订阅与累计盈亏。": "Overall stop loss pauses new orders and retains the subscription and cumulative P&L.",
	投入金额不能低于带单员设置的最低跟单金额: "Allocation must meet the lead trader minimum.",
	模拟跟单设置已关闭新建项目: "New simulations are disabled.",
	"可计入资产不足，跳过本笔": "Insufficient eligible assets. Order skipped.",
	等待有效参数: "Waiting for valid parameters.",
	"本笔金额超过用户可用资产，跳过本笔": "Order exceeds the available assets and will be skipped.",
	单笔最小金额不能超过单笔上限: "The minimum amount exceeds the order cap.",
	最低杠杆不能超过最高杠杆: "Minimum leverage exceeds maximum leverage.",
	累计限额不能低于单笔最小金额: "Cumulative caps must cover the minimum order.",
	请至少开放一个原玩法周期: "Enable at least one available period.",
	周期单笔最小额不能超过最大额: "The period minimum exceeds its maximum.",
	资金起点和基础名额须逐档增加: "Funding thresholds and seats must increase at each tier.",
	"高等级的条件、名额及上限不能低于前一等级": "Higher grades must meet or exceed the previous grade criteria and benefits.",
	资格正常: "Active qualification",
	具备本业务有效带单资格: "Active qualification for this business",
	取得本业务资格不足30天: "Qualified for fewer than 30 days",
	取得本业务资格已满30天: "Qualified for at least 30 days",
	本业务已结束有效交易至少1笔: "At least one completed trade in this business",
	已结束有效交易至少1笔: "At least one completed trade",
	已结束交易至少20笔: "At least 20 completed trades",
	"已结算订单至少100笔，至少3天有实际交易": "At least 100 settled orders across 3 or more trading days",
	"跟单用户合计已实现净盈利至少1,000 U，实际执行用户至少10人": "At least 1,000 U in realized follower profit and 10 active followers",
	"实际执行跟单用户至少50人，按 UID 去重": "At least 50 distinct executing followers"
}, T = {
	"近7天成交额（U）": "7D volume (U)",
	"近7天已结算下注额（U）": "7D settled stake (U)",
	"跟单用户总权益（U）": "follower equity (U)",
	跟单人数: "followers",
	额外名额: "bonus seats",
	"分润上限（%）": "rate ceiling (%)",
	"实际分润比例（%）": "actual rate (%)"
};
function E(e) {
	if (w[e]) return w[e];
	if (e.includes(" · ")) return e.split(" · ").map(E).join(" · ");
	if (e.includes(" / ")) return e.split(" / ").map(E).join(" / ");
	if (e.startsWith("推荐")) return "Recommended " + E(e.slice(2)).toLowerCase();
	if (e.startsWith("开放 ")) return "Enable " + E(e.slice(3));
	let t = e.match(/^(青铜|白银|黄金|铂金|黑金|传奇)(.+)$/);
	if (t && T[t[2]]) return w[t[1]] + " " + T[t[2]];
	let n = e.match(/^(.*)须在 (.*) 至 (.*) 之间$/);
	if (n) return E(n[1]) + " must be between " + n[2] + " and " + n[3] + ".";
	let r = e.match(/^(.*)的最小调整单位为 (.*)$/);
	if (r) return E(r[1]) + " must use increments of " + r[2] + ".";
	let i = e.match(/^第(\d+)档(起点（U）|基础名额)$/);
	return i ? "Tier " + i[1] + " " + (i[2].startsWith("起点") ? "starting equity (U)" : "base seats") : e.replace(/^资金档位 (\d+)$/, "Funding tier $1").replace(/^取得资格 (\d+) 天$/, "Qualified for $1 days").replace(/^有效订单 (\d+) 笔$/, "$1 qualifying orders").replace("每周净盈利，每周已结束交易至少", "Positive net profit each week, with at least ").replace(/笔$/, " trades").replace("最大回撤不超过10%，收益率为正，", "Drawdown ≤10%, positive return, ").replace("收益率至少20%，", "Return ≥20%, ").replace("胜率至少60%，", "Win rate ≥60%, ").replace("净盈亏为正，", "Positive net P&L, ").replace("已结束交易至少30 trades", "at least 30 closed trades").replace("已结算订单至少200笔，至少7天有实际交易", "at least 200 settled orders across 7 or more trading days").replace(/^(青铜|白银|黄金|铂金|黑金|传奇)权益与人数需同时填写或均为 0$/, (e, t) => w[t] + " equity and follower count must both be supplied or both be zero.");
}
//#endregion
//#region src/components/copy-workspace/settings-catalog.ts
var D = [
	"涨跌预测",
	"自选预测",
	"预测网格"
], pe = [
	"30秒",
	"1分钟",
	"3分钟",
	"5分钟"
];
function O(e) {
	return e === D[0] || e === D[1];
}
function k(e, t, n) {
	return [
		e,
		"coin",
		t,
		n
	].join("/");
}
function me(e, t) {
	return +e.minOrder > +e.maxOrder ? "单笔最小金额不能超过单笔上限" : t === "合约" && +e.minLeverage > +e.maxLeverage ? "最低杠杆不能超过最高杠杆" : ["symbolCap", "dailyCap"].some((t) => +e[t] < +e.minOrder) ? "累计限额不能低于单笔最小金额" : O(t) && e.on === "开启" && !pe.some((t) => e["period" + t] === "开启") ? "请至少开放一个原玩法周期" : "";
}
function he(e) {
	let t = e.force === "开启" ? "rec_" : "", n = e[t + "mode"], r = e.leaderAssets - +e.leaderReserve, i = e.userAssets - +e.userReserve;
	if (i <= 0 || n === "智能比例" && r <= 0) return "可计入资产不足，跳过本笔";
	let a = +e.signal, o = n === "智能比例" ? a * i / r : n === "按比例跟单" ? a * +e[t + "ratio"] : +e[t + "fixed"];
	return !Number.isFinite(o) || o <= 0 ? "等待有效参数" : o > i ? "本笔金额超过用户可用资产，跳过本笔" : o.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}) + " U";
}
//#endregion
//#region src/components/copy-workspace/SettingsPreview.vue?vue&type=script&setup=true&lang.ts
var ge = {
	key: 0,
	role: "status"
}, _e = {
	key: 1,
	class: "mm-copy-settings"
}, ve = { class: "mm-copy-settings-heading" }, ye = { key: 0 }, be = { key: 1 }, xe = { key: 2 }, Se = { key: 3 }, Ce = { key: 4 }, we = { key: 5 }, Te = {
	key: 0,
	class: "mm-copy-settings-actions"
}, Ee = {
	key: 0,
	role: "status",
	class: "notice"
}, De = {
	key: 1,
	role: "alert",
	class: "error"
}, Oe = {
	key: 2,
	class: "mm-copy-settings-toolbar"
}, ke = {
	key: 3,
	class: "mm-copy-settings-panels"
}, Ae = { class: "mm-copy-settings-fields" }, je = { key: 3 }, Me = { class: "amount" }, Ne = { key: 1 }, Pe = {
	key: 0,
	class: "mm-copy-settings-editor"
}, Fe = { key: 0 }, Ie = {
	key: 1,
	role: "alert",
	class: "error"
}, Le = {
	key: 3,
	class: "mm-copy-settings-fields"
}, Re = { key: 2 }, ze = {
	key: 4,
	class: "periods"
}, A = /*#__PURE__*/ i(/* @__PURE__ */ ue({
	__name: "SettingsPreview",
	props: {
		host: {},
		data: {},
		page: {},
		authorized: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["navigate"],
	setup(i, { emit: ue }) {
		let { locale: w } = a(), T = (e) => w.value === "en-US" ? E(e) : e, A = i, Be = ue, j = d(() => A.data.settings), M = (e, t) => j.value.load(e, t), N = y(!1), P = d(() => ce[A.page] ?? A.page), F = d(() => A.authorized && ae(A.host, P.value)), I = y("合约"), L = y("全部玩法"), R = y(""), z = y("全部状态"), B = y(""), V = y(""), Ve = d(() => ["copy-display", "copy-products"].includes(P.value)), He = d(() => Ve.value || ["copy-grade-settings", "copy-frontend-settings"].includes(P.value)), H = d(() => P.value === "copy-rules" ? j.value.businessGroups : P.value === "copy-application-settings" ? j.value.applicationGroups : P.value === "copy-frontend-settings" ? j.value.frontendGroups(I.value) : []), Ue = d(() => H.value.flatMap((e) => e.fields)), U = d(() => [
			A.host,
			P.value,
			P.value === "copy-frontend-settings" ? I.value : "共用"
		].join("/")), W = y({});
		function We() {
			W.value = M(U.value, Ue.value), V.value = "";
		}
		function Ge(e) {
			if (P.value === "copy-frontend-settings") {
				if (e.key === "budget" && W.value.fund === "模拟跟单") return M("platform/copy-rules/共用", j.value.businessGroups.flatMap((e) => e.fields)).trialBudget;
				if (W.value.force === "开启" && [
					"mode",
					"ratio",
					"fixed",
					"loss"
				].includes(e.key)) return W.value["rec_" + e.key];
			}
			return W.value[e.key];
		}
		function G(e) {
			if (!j.value.save || e.when && W.value[e.when[0]] !== e.when[1]) return !0;
			if (P.value !== "copy-frontend-settings") return !1;
			if (e.key === "budget") return W.value.fund === "模拟跟单";
			if (W.value.force === "开启" && [
				"mode",
				"ratio",
				"fixed",
				"loss"
			].includes(e.key)) return !0;
			let t = W.value[e.key.startsWith("rec_") ? "rec_mode" : "mode"];
			return e.key.endsWith("ratio") ? t !== "按比例跟单" : e.key.endsWith("fixed") && t !== "固定金额";
		}
		async function Ke() {
			let e = j.value.save;
			if (!F.value || !e || N.value) return;
			let t = { ...W.value };
			if (V.value = re(Ue.value.filter((e) => !G(e)), t), !V.value && P.value === "copy-frontend-settings" && (t.fund === "真实跟单" && +t.budget < +t.minimum && (V.value = "投入金额不能低于带单员设置的最低跟单金额"), t.fund === "模拟跟单" && M("platform/copy-rules/共用", j.value.businessGroups.flatMap((e) => e.fields)).trialEnabled === "关闭" && (V.value = "模拟跟单设置已关闭新建项目")), V.value) return;
			let n = U.value;
			N.value = !0;
			try {
				await e({ [n]: t }), n === U.value && (B.value = "保存成功");
			} catch {
				n === U.value && (V.value = "保存失败");
			} finally {
				N.value = !1;
			}
		}
		let qe = d(() => "platform/grade/" + I.value), Je = d(() => j.value.gradeFields(I.value)), K = d(() => M(qe.value, Je.value)), q = d(() => M("platform/grade/common", j.value.gradeCommonFields)), Ye = d(() => A.host + "/grade-rates/" + I.value), Xe = d(() => l.map((e, t) => {
			let n = Number(K.value["cap" + t]);
			return c("rate" + t, e + "实际分润比例（%）", "", 0, n, .1);
		})), Ze = d(() => M(Ye.value, Xe.value)), Qe = d(() => l.map((e, t) => ({
			id: t,
			start: K.value["start" + t],
			seats: K.value["seats" + t]
		}))), $e = d(() => l.map((e, t) => {
			let n = {
				id: t,
				name: e
			};
			for (let e of [
				"volume",
				"equity",
				"count",
				"extra",
				"cap"
			]) n[e] = K.value[e + t];
			return n.rate = Math.min(+Ze.value["rate" + t], +K.value["cap" + t]), n;
		})), J = (e) => e.map(([e, t]) => ({
			key: e,
			title: T(t)
		})), et = d(() => J([
			["start", "资金档位起点（U）"],
			["seats", "基础跟单名额"],
			...A.host === "platform" ? [["action", "操作"]] : []
		])), tt = d(() => J([
			["name", "等级"],
			["volume", I.value === "合约" ? "7天成交额（U）" : "7天已结算下注额（U）"],
			["equity", "用户总权益（U）"],
			["count", "或跟单人数"],
			["extra", "额外名额"],
			["cap", "平台分润上限（%）"],
			["rate", "所属实际比例（%）"],
			["action", "操作"]
		])), nt = (e) => "platform/tag/" + I.value + "/" + e, rt = d(() => j.value.tags(I.value).map((e) => {
			let t = M(nt(e.index), j.value.tagFields(e.index)), n = j.value.matches(I.value, e);
			return {
				...e,
				on: t.on,
				priority: t.priority,
				matched: n
			};
		}).filter((e) => (e.name.includes(R.value.trim()) || T(e.name).toLowerCase().includes(R.value.trim().toLowerCase())) && (z.value === "全部状态" || e.on === z.value)).sort((e, t) => e.priority - +t.priority)), it = d(() => (I.value === "合约" ? ["合约"] : L.value === "全部玩法" ? D : [L.value]).flatMap((e) => j.value.symbols.map((t) => {
			let n = j.value.coinValues(e, t);
			return {
				id: e + t,
				product: e,
				symbol: t,
				...n,
				on: n.on,
				periodText: O(e) ? pe.filter((e) => n["period" + e] === "开启").join(" / ") : e === "合约" ? "永续合约" : "原玩法时间窗"
			};
		})).filter((e) => e.symbol.toUpperCase().includes(R.value.trim().toUpperCase()) && (z.value === "全部状态" || e.on === z.value))), at = d(() => J([
			["symbol", "币种"],
			["product", "玩法"],
			["periodText", "开放周期"],
			...I.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", I.value === "合约" ? "单笔保证金上限（U）" : "单笔下注上限（U）"],
			["symbolCap", I.value === "合约" ? "单合约保证金上限（U）" : "单币种未开奖上限（U）"],
			["on", "跟单状态"],
			["action", "操作"]
		])), ot = d(() => J([
			["name", "标签名称"],
			["kind", "类型"],
			["period", "统计周期"],
			["rule", "固定判定条件"],
			["priority", "排序"],
			["on", "状态"],
			["matched", "达标人数"],
			["action", "操作"]
		])), Y = y(), X = y({}), Z = y("");
		function Q(e, t) {
			!F.value || !j.value.save && e.kind !== "matched" || (X.value = t ? { ...t } : M(e.scope, e.fields), Z.value = "", Y.value = e, B.value = "");
		}
		function st(e, t = !1) {
			if (t && (e === 0 || A.host !== "platform")) return;
			let n = A.host === "platform", r = t ? ["start", "seats"] : [
				"volume",
				"equity",
				"count",
				"extra",
				"cap"
			], i = n ? Je.value.filter((t) => r.some((n) => t.key === n + e)) : [];
			t || i.push(Xe.value[e]), Q({
				kind: n ? "grade" : "rate",
				title: I.value + " · " + (t ? "资金档位 " + (e + 1) : l[e]),
				scope: qe.value,
				fields: i,
				index: e,
				hint: t ? "最低资金档固定为零，后续档位依次增加。" : "实际比例按业务等级使用，不能超过平台分润上限。"
			}, {
				...K.value,
				...Ze.value,
				["rate" + e]: String($e.value[e].rate)
			});
		}
		function ct(e, t) {
			Q({
				kind: "coin",
				title: t + " · " + e,
				scope: k(A.host, e, t),
				fields: j.value.coinFields(e, t),
				product: e,
				symbol: t,
				hint: "跟单参数只能收紧原产品及上级已开放的范围。已有仓位、开奖与结算继续处理。"
			}, j.value.coinValues(e, t));
		}
		function lt(e) {
			let { product: t, symbol: n } = Y.value, r = j.value.coinValues(t, n), i = [c("minOrder", "周期单笔最小额（U）", +r.minOrder, +r.minOrder, +r.maxOrder, .01), c("maxOrder", "周期单笔最大额（U）", +r.maxOrder, +r.minOrder, +r.maxOrder, .01)];
			if (t === D[0] && i.push(c("odds", "最低赔率（含本金）", "", 1.01, 100, .01)), A.host !== "platform") {
				let r = M(k("platform", t, n) + "/" + e, i);
				i = i.map((e) => ({
					...e,
					min: e.key === "minOrder" || e.key === "odds" ? Math.max(e.min, +r[e.key]) : e.min,
					max: e.key === "maxOrder" ? Math.min(e.max, +r[e.key]) : e.max,
					initial: String(Math.min(e.max, Math.max(e.min, +r[e.key])))
				}));
			}
			Q({
				kind: "period",
				title: n + " · " + t + " · " + e,
				scope: k(A.host, t, n) + "/" + e,
				fields: i,
				product: t,
				symbol: n,
				hint: "周期参数只影响本币种、本玩法的该周期。"
			});
		}
		async function ut() {
			let e = j.value.save, t = Y.value;
			if (!t || !e || N.value || !F.value || t.kind === "matched") return;
			let n = { ...X.value }, r = t.fields;
			if (t.kind === "grade" && (r = r.map((e) => e.key === "rate" + t.index ? {
				...e,
				max: +n["cap" + t.index]
			} : e)), Z.value = re(r, n), Z.value || (t.kind === "grade" && (Z.value = oe(n)), t.kind === "coin" && (Z.value = me(n, t.product)), t.kind === "period" && +n.minOrder > +n.maxOrder && (Z.value = "周期单笔最小额不能超过最大额"), Z.value)) return;
			let i = {};
			t.kind === "grade" || t.kind === "rate" ? (t.kind === "grade" && A.host === "platform" && (i[t.scope] = Object.fromEntries(Je.value.map((e) => [e.key, n[e.key]]))), t.fields.some((e) => e.key === "rate" + t.index) && (i[Ye.value] = {
				...Ze.value,
				["rate" + t.index]: n["rate" + t.index]
			})) : i[t.scope] = Object.fromEntries(r.map((e) => [e.key, e.locked ? e.initial : n[e.key]])), N.value = !0;
			try {
				await e(i), Y.value === t && (Y.value = void 0, B.value = "保存成功");
			} catch {
				Y.value === t && (Z.value = "保存失败");
			} finally {
				N.value = !1;
			}
		}
		function dt(e, t = !1) {
			let n = rt.value.find((t) => t.index === e);
			!n || A.host !== "platform" || Q({
				kind: t ? "matched" : "tag",
				title: n.name + (t ? " · 达标带单员" : " · 标签配置"),
				scope: nt(e),
				fields: j.value.tagFields(e),
				index: e,
				hint: n.rule
			});
		}
		let ft = d(() => rt.value.find((e) => e.index === Y.value?.index)?.matched ?? []);
		fe(() => [A.host, P.value], () => {
			I.value = "合约", L.value = "全部玩法", R.value = "", z.value = "全部状态";
		}), fe([
			U,
			I,
			j,
			() => A.authorized
		], () => {
			We(), B.value = "", Y.value = void 0;
		}, { immediate: !0 }), de(() => {
			Y.value = void 0;
		});
		function $(e = []) {
			return e.map((e) => ({
				value: e,
				label: T(e)
			}));
		}
		function pt(e) {
			return e?.trim() ? Number(e) : null;
		}
		return (a, c) => F.value ? (v(), m("section", _e, [
			h("header", ve, [h("div", null, [
				h("h2", null, x(T(S(se)[P.value])), 1),
				P.value === "copy-rules" ? (v(), m("p", ye, x(T("管理全平台跟单开关、真实执行名额及模拟项目。")), 1)) : p("", !0),
				P.value === "copy-application-settings" ? (v(), m("p", be, x(T("申请入口和审核方式共用，合约、预测分别检查准入条件。")), 1)) : p("", !0),
				P.value === "copy-grade-settings" ? (v(), m("p", xe, x(T(i.host === "platform" ? "按业务制定资金档位、等级条件及分润上限。" : "查看平台等级规则，在授权上限内配置本级实际分润比例。")), 1)) : p("", !0),
				P.value === "copy-products" ? (v(), m("p", Se, x(T(i.host === "platform" ? "设置原产品已开放币种的跟单限制。" : "仅展示当前主体已获授权的币种，参数受平台范围约束。")), 1)) : p("", !0),
				P.value === "copy-display" ? (v(), m("p", Ce, x(T("按业务管理固定标签的启用状态、展示顺序，查看达标带单员。")), 1)) : p("", !0),
				P.value === "copy-frontend-settings" ? (v(), m("p", we, x(T("模拟带单员推荐参数与用户跟单设置，使用交易前资产试算单笔金额。")), 1)) : p("", !0)
			]), H.value.length && j.value.save ? (v(), m("div", Te, [_(S(o), { onClick: c[0] ||= (e) => {
				We(), B.value = "已取消未保存的修改";
			} }, {
				default: C(() => [g(x(T("取消修改")), 1)]),
				_: 1
			}), _(S(o), {
				variant: "primary",
				disabled: N.value,
				onClick: Ke
			}, {
				default: C(() => [g(x(T("保存配置")), 1)]),
				_: 1
			}, 8, ["disabled"])])) : p("", !0)]),
			B.value ? (v(), m("p", Ee, x(T(B.value)), 1)) : p("", !0),
			V.value ? (v(), m("p", De, x(T(V.value)), 1)) : p("", !0),
			He.value ? (v(), m("div", Oe, [_(S(ne), {
				"aria-label": T("业务"),
				options: ["合约", "预测"].map((e) => ({
					value: e,
					label: T(e)
				})),
				"model-value": I.value,
				"onUpdate:modelValue": c[1] ||= (e) => I.value = e === "预测" ? "预测" : "合约"
			}, null, 8, [
				"aria-label",
				"options",
				"model-value"
			]), Ve.value ? (v(), m(u, { key: 0 }, [
				P.value === "copy-products" && I.value === "预测" ? (v(), f(S(te), {
					key: 0,
					"model-value": L.value,
					options: $(["全部玩法", ...S(D)]),
					"aria-label": T("预测玩法"),
					"onUpdate:modelValue": c[2] ||= (e) => L.value = String(e)
				}, null, 8, [
					"model-value",
					"options",
					"aria-label"
				])) : p("", !0),
				_(S(r), {
					modelValue: R.value,
					"onUpdate:modelValue": c[3] ||= (e) => R.value = e,
					type: "search",
					"aria-label": T(P.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
					placeholder: T(P.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
					clearable: ""
				}, null, 8, [
					"modelValue",
					"aria-label",
					"placeholder"
				]),
				_(S(te), {
					"model-value": z.value,
					options: $([
						"全部状态",
						"开启",
						"关闭"
					]),
					"aria-label": T("筛选状态"),
					"onUpdate:modelValue": c[4] ||= (e) => z.value = String(e)
				}, null, 8, [
					"model-value",
					"options",
					"aria-label"
				]),
				R.value || z.value !== "全部状态" || L.value !== "全部玩法" ? (v(), f(S(o), {
					key: 1,
					onClick: c[5] ||= (e) => {
						R.value = "", z.value = "全部状态", L.value = "全部玩法";
					}
				}, {
					default: C(() => [g(x(T("重置筛选")), 1)]),
					_: 1
				})) : p("", !0)
			], 64)) : p("", !0)])) : p("", !0),
			H.value.length ? (v(), m("div", ke, [
				(v(!0), m(u, null, b(H.value, (e) => (v(), f(S(n), {
					key: e.title,
					title: T(e.title),
					subtitle: e.hint && T(e.hint)
				}, {
					default: C(() => [h("div", Ae, [(v(!0), m(u, null, b(e.fields, (n) => (v(), m("div", {
						key: n.key,
						class: "mm-copy-settings-field"
					}, [
						h("span", null, x(T(n.label)), 1),
						n.kind === "choice" ? (v(), f(S(te), {
							key: 0,
							"model-value": Ge(n),
							options: $(n.options),
							disabled: G(n),
							"aria-label": T(e.title) + " " + T(n.label),
							"onUpdate:modelValue": (e) => W.value[n.key] = String(e)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						])) : n.kind === "switch" ? (v(), f(S(ne), {
							key: 1,
							"model-value": W.value[n.key],
							options: $(["开启", "关闭"]),
							disabled: G(n),
							"aria-label": T(e.title) + " " + T(n.label),
							"onUpdate:modelValue": (e) => W.value[n.key] = String(e)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						])) : (v(), f(S(t), {
							key: 2,
							"model-value": pt(Ge(n)),
							disabled: G(n),
							min: n.min,
							max: n.max,
							step: n.step,
							"aria-label": T(e.title) + " " + T(n.label),
							"onUpdate:modelValue": (e) => W.value[n.key] = String(e ?? "")
						}, null, 8, [
							"model-value",
							"disabled",
							"min",
							"max",
							"step",
							"aria-label",
							"onUpdate:modelValue"
						])),
						n.hint ? (v(), m("small", je, x(T(n.hint)), 1)) : p("", !0)
					]))), 128))])]),
					_: 2
				}, 1032, ["title", "subtitle"]))), 128)),
				P.value === "copy-rules" ? (v(), f(S(n), {
					key: 0,
					title: T("固定规则说明")
				}, {
					default: C(() => [(v(!0), m(u, null, b(S(ie), ([e, t]) => (v(), m("details", { key: e }, [h("summary", null, x(T(e)), 1), h("p", null, x(T(t)), 1)]))), 128))]),
					_: 1
				}, 8, ["title"])) : p("", !0),
				P.value === "copy-frontend-settings" ? (v(), f(S(n), {
					key: 1,
					title: T("本笔跟单试算")
				}, {
					default: C(() => [
						h("strong", Me, x(T(S(he)(W.value))), 1),
						h("p", null, x(T(S(ie)[2][1])), 1),
						h("small", null, x(T("整体止损触发后暂停新增，保留本轮订阅与累计盈亏。")), 1)
					]),
					_: 1
				}, 8, ["title"])) : p("", !0)
			])) : P.value === "copy-grade-settings" ? (v(), m(u, { key: 4 }, [
				_(S(n), { title: T("降级与资格规则") }, {
					extra: C(() => [i.host === "platform" && j.value.save ? (v(), f(S(o), {
						key: 0,
						size: "sm",
						onClick: c[6] ||= (e) => Q({
							kind: "common",
							title: "降级与资格规则",
							scope: "platform/grade/common",
							fields: j.value.gradeCommonFields
						})
					}, {
						default: C(() => [g(x(T("编辑规则")), 1)]),
						_: 1
					})) : p("", !0)]),
					default: C(() => [h("p", null, [S(w) === "en-US" ? (v(), m(u, { key: 0 }, [g("Downgrade after " + x(q.value.downgrade) + " consecutive days below criteria. " + x(+q.value.inactive ? "Disqualify after " + q.value.inactive + " inactive days." : "Automatic disqualification for inactivity is disabled."), 1)], 64)) : (v(), m(u, { key: 1 }, [
						c[9] ||= g("连续 ", -1),
						h("b", null, x(q.value.downgrade), 1),
						g(" 天不达标时降级。" + x(+q.value.inactive ? "连续 " + q.value.inactive + " 天未带单时取消资格。" : "未带单不自动取消资格。"), 1)
					], 64))])]),
					_: 1
				}, 8, ["title"]),
				_(S(n), {
					title: T("资金对应基础名额"),
					subtitle: T("总名额等于资金档基础名额加本业务等级额外名额。")
				}, {
					default: C(() => [_(S(s), {
						columns: et.value,
						data: Qe.value
					}, {
						"cell-action": C(({ row: e }) => [+e.id > 0 ? (v(), f(S(o), {
							key: 0,
							size: "sm",
							variant: "text",
							disabled: !j.value.save,
							onClick: (t) => st(+e.id, !0)
						}, {
							default: C(() => [g(x(T("编辑档位")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : (v(), m("span", Ne, x(T("固定")), 1))]),
						_: 1
					}, 8, ["columns", "data"])]),
					_: 1
				}, 8, ["title", "subtitle"]),
				_(S(n), {
					title: T("等级条件与额外奖励"),
					subtitle: T("近7天交易额须达标，用户总权益与跟单人数满足一项即可。")
				}, {
					default: C(() => [_(S(s), {
						columns: tt.value,
						data: $e.value
					}, {
						"cell-name": C(({ value: e }) => [g(x(T(String(e))), 1)]),
						"cell-action": C(({ row: e }) => [_(S(o), {
							size: "sm",
							variant: "text",
							disabled: !j.value.save,
							onClick: (t) => st(+e.id)
						}, {
							default: C(() => [g(x(T(i.host === "platform" ? "编辑等级" : "编辑实际比例")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])]),
						_: 1
					}, 8, ["columns", "data"])]),
					_: 1
				}, 8, ["title", "subtitle"])
			], 64)) : P.value === "copy-products" ? (v(), f(S(s), {
				key: 5,
				columns: at.value,
				data: it.value,
				"empty-text": T("没有符合筛选条件的币种")
			}, le({
				"cell-on": C(({ value: t }) => [_(S(e), { type: t === "开启" ? "success" : "default" }, {
					default: C(() => [g(x(T(String(t))), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-action": C(({ row: e }) => [_(S(o), {
					size: "sm",
					variant: "text",
					disabled: !j.value.save,
					onClick: (t) => ct(e.product, e.symbol)
				}, {
					default: C(() => [g(x(T("配置")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])]),
				_: 2
			}, [b(["product", "periodText"], (e) => ({
				name: `cell-${e}`,
				fn: C(({ value: e }) => [g(x(T(String(e))), 1)])
			}))]), 1032, [
				"columns",
				"data",
				"empty-text"
			])) : P.value === "copy-display" ? (v(), f(S(s), {
				key: 6,
				columns: ot.value,
				data: rt.value,
				"row-key": "name",
				"empty-text": T("没有符合筛选条件的标签")
			}, le({
				"cell-on": C(({ value: t }) => [_(S(e), { type: t === "开启" ? "success" : "default" }, {
					default: C(() => [g(x(T(String(t))), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-matched": C(({ row: e }) => [_(S(o), {
					size: "sm",
					variant: "text",
					onClick: (t) => dt(e.index, !0)
				}, {
					default: C(() => [g(x(e.matched.length) + x(S(w) === "en-US" ? "" : " 人"), 1)]),
					_: 2
				}, 1032, ["onClick"])]),
				"cell-action": C(({ row: e }) => [_(S(o), {
					size: "sm",
					variant: "text",
					onClick: (t) => dt(e.index)
				}, {
					default: C(() => [g(x(T("编辑")), 1)]),
					_: 1
				}, 8, ["onClick"])]),
				_: 2
			}, [b([
				"name",
				"kind",
				"period",
				"rule"
			], (e) => ({
				name: `cell-${e}`,
				fn: C(({ value: e }) => [g(x(T(String(e))), 1)])
			}))]), 1032, [
				"columns",
				"data",
				"empty-text"
			])) : p("", !0),
			_(S(ee), {
				"model-value": !!Y.value,
				title: Y.value && T(Y.value.title),
				size: "min(560px, 96vw)",
				"onUpdate:modelValue": c[8] ||= (e) => !e && (Y.value = void 0)
			}, {
				footer: C(() => [_(S(o), { onClick: c[7] ||= (e) => Y.value = void 0 }, {
					default: C(() => [g(x(Y.value?.kind === "matched" ? S(w) === "en-US" ? "Close" : "关闭" : T("取消")), 1)]),
					_: 1
				}), Y.value?.kind === "matched" ? p("", !0) : (v(), f(S(o), {
					key: 0,
					variant: "primary",
					disabled: N.value,
					onClick: ut
				}, {
					default: C(() => [g(x(T("保存")), 1)]),
					_: 1
				}, 8, ["disabled"]))]),
				default: C(() => [Y.value ? (v(), m("div", Pe, [
					Y.value.hint ? (v(), m("p", Fe, x(T(Y.value.hint)), 1)) : p("", !0),
					Z.value ? (v(), m("p", Ie, x(T(Z.value)), 1)) : p("", !0),
					Y.value.kind === "matched" ? (v(), f(S(s), {
						key: 2,
						columns: J([
							["uid", "UID"],
							["nickname", "带单员"],
							["owner", "归属"],
							["evidence", "达标依据"],
							["action", "操作"]
						]),
						data: ft.value,
						"empty-text": T("当前没有达标带单员")
					}, {
						"cell-evidence": C(({ value: e }) => [g(x(T(String(e))), 1)]),
						"cell-action": C(({ row: e }) => [_(S(o), {
							variant: "text",
							size: "sm",
							onClick: (t) => {
								Y.value = void 0, Be("navigate", "copy-leaders", e.id);
							}
						}, {
							default: C(() => [g(x(T("查看")), 1)]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])) : (v(), m("div", Le, [(v(!0), m(u, null, b(Y.value.fields, (e) => (v(), m("div", {
						key: e.key,
						class: "mm-copy-settings-field"
					}, [
						h("span", null, x(T(e.label)), 1),
						e.kind === "switch" ? (v(), f(S(ne), {
							key: 0,
							"model-value": X.value[e.key],
							options: $(["开启", "关闭"]),
							disabled: e.locked,
							"aria-label": T(e.label),
							"onUpdate:modelValue": (t) => X.value[e.key] = String(t)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label",
							"onUpdate:modelValue"
						])) : (v(), f(S(t), {
							key: 1,
							"model-value": pt(X.value[e.key]),
							"onUpdate:modelValue": (t) => X.value[e.key] = String(t ?? ""),
							min: e.min,
							max: Y.value.kind === "grade" && e.key === "rate" + Y.value.index ? pt(X.value["cap" + Y.value.index]) ?? e.max : e.max,
							step: e.step,
							"aria-label": T(e.label)
						}, null, 8, [
							"model-value",
							"onUpdate:modelValue",
							"min",
							"max",
							"step",
							"aria-label"
						])),
						e.kind === "number" ? (v(), m("small", Re, x(T("允许范围")) + " " + x(e.min) + " – " + x(e.max), 1)) : p("", !0)
					]))), 128))])),
					Y.value.kind === "coin" && S(O)(Y.value.product) ? (v(), m("section", ze, [
						h("h3", null, x(T("逐周期参数")), 1),
						h("p", null, x(T("使用已保存的币种范围配置周期。")), 1),
						(v(!0), m(u, null, b(S(pe).filter((e) => j.value.coinValues(Y.value.product, Y.value.symbol)["period" + e] === "开启"), (e) => (v(), f(S(o), {
							key: e,
							size: "sm",
							disabled: Y.value.fields.some((e) => X.value[e.key] !== j.value.coinValues(Y.value.product, Y.value.symbol)[e.key]),
							onClick: (t) => lt(e)
						}, {
							default: C(() => [g(x(T(e)), 1)]),
							_: 2
						}, 1032, ["disabled", "onClick"]))), 128))
					])) : p("", !0)
				])) : p("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		])) : (v(), m("p", ge, x(T("当前身份没有此配置页的访问权限。")), 1));
	}
}), [["__scopeId", "data-v-b22ec7ac"]]);
//#endregion
export { A as default };

//# sourceMappingURL=SettingsPreview-C63iQw67.js.map