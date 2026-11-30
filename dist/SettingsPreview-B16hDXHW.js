import { yr as e } from "./src-DrRnm031.js";
import { a as t, i as n, u as r } from "./Loading-CnGgDnDT.js";
import { d as i, f as a, i as o, o as s, t as c } from "./Table-CQmTL228.js";
import { n as l } from "./session-book-dragbaeW.js";
import { C as u, D as ee, E as te, S as ne, T as d, _ as re, b as ie, d as ae, f as oe, g as se, h as f, l as ce, m as le, p as ue, v as de, x as p, y as fe } from "./people-model-CuD5Y85a.js";
import { Fragment as m, computed as h, createBlock as g, createCommentVNode as _, createElementBlock as v, createElementVNode as y, createSlots as pe, createTextVNode as b, createVNode as x, defineComponent as S, onDeactivated as me, openBlock as C, ref as w, renderList as T, toDisplayString as E, unref as D, vModelCheckbox as he, vModelSelect as ge, watch as _e, withCtx as O, withDirectives as ve } from "vue";
//#region src/components/copy-workspace/settings-locale.ts
var k = {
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
	保存当前配置: "Save settings",
	已取消未保存的修改: "Changes discarded.",
	已保存当前预览配置: "Preview settings saved.",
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
}, ye = {
	"近7天成交额（U）": "7D volume (U)",
	"近7天已结算下注额（U）": "7D settled stake (U)",
	"跟单用户总权益（U）": "follower equity (U)",
	跟单人数: "followers",
	额外名额: "bonus seats",
	"分润上限（%）": "rate ceiling (%)",
	"实际分润比例（%）": "actual rate (%)"
};
function A(e) {
	if (k[e]) return k[e];
	if (e.includes(" · ")) return e.split(" · ").map(A).join(" · ");
	if (e.includes(" / ")) return e.split(" / ").map(A).join(" / ");
	if (e.startsWith("推荐")) return "Recommended " + A(e.slice(2)).toLowerCase();
	if (e.startsWith("开放 ")) return "Enable " + A(e.slice(3));
	let t = e.match(/^(青铜|白银|黄金|铂金|黑金|传奇)(.+)$/);
	if (t && ye[t[2]]) return k[t[1]] + " " + ye[t[2]];
	let n = e.match(/^(.*)须在 (.*) 至 (.*) 之间$/);
	if (n) return A(n[1]) + " must be between " + n[2] + " and " + n[3] + ".";
	let r = e.match(/^(.*)的最小调整单位为 (.*)$/);
	if (r) return A(r[1]) + " must use increments of " + r[2] + ".";
	let i = e.match(/^第(\d+)档(起点（U）|基础名额)$/);
	return i ? "Tier " + i[1] + " " + (i[2].startsWith("起点") ? "starting equity (U)" : "base seats") : e.replace(/^资金档位 (\d+)$/, "Funding tier $1").replace(/^取得资格 (\d+) 天$/, "Qualified for $1 days").replace(/^有效订单 (\d+) 笔$/, "$1 qualifying orders").replace("每周净盈利，每周已结束交易至少", "Positive net profit each week, with at least ").replace(/笔$/, " trades").replace("最大回撤不超过10%，收益率为正，", "Drawdown ≤10%, positive return, ").replace("收益率至少20%，", "Return ≥20%, ").replace("胜率至少60%，", "Win rate ≥60%, ").replace("净盈亏为正，", "Positive net P&L, ").replace("已结束交易至少30 trades", "at least 30 closed trades").replace("已结算订单至少200笔，至少7天有实际交易", "at least 200 settled orders across 7 or more trading days").replace(/^(青铜|白银|黄金|铂金|黑金|传奇)权益与人数需同时填写或均为 0$/, (e, t) => k[t] + " equity and follower count must both be supplied or both be zero.");
}
//#endregion
//#region src/components/copy-workspace/settings-catalog.ts
var j = [
	"涨跌预测",
	"自选预测",
	"预测网格"
], M = [
	"BTC/USDT",
	"ETH/USDT",
	"SOL/USDT",
	"BNB/USDT",
	"XRP/USDT",
	"LTC/USDT"
];
function be(e) {
	return e === "platform" ? M : M.slice(0, e === "white-label" ? 4 : 2);
}
var N = [
	"30秒",
	"1分钟",
	"3分钟",
	"5分钟"
];
function P(e) {
	return e === j[0] || e === j[1];
}
function F(e) {
	return [
		d("on", "允许新增跟单"),
		...e === "合约" ? [
			p("minLeverage", "最低跟单杠杆（倍）", 1, 1, 5),
			p("maxLeverage", "最高跟单杠杆（倍）", 5, 1, 5),
			p("minOrder", "单笔最小保证金（U）", 1, 1, 1e3, .01),
			p("maxOrder", "单笔保证金上限（U）", 1e3, 1, 1e3, .01),
			p("symbolCap", "单合约保证金上限（U）", 5e3, 1, 5e3, .01),
			p("dailyCap", "每日开仓保证金上限（U）", 1e4, 1, 1e4, .01),
			p("slippage", "默认开仓滑点（%）", .5, .01, .5, .01)
		] : [
			p("minOrder", "单笔最小下注（U）", 5, 5, 100, .01),
			p("maxOrder", "单笔下注上限（U）", 100, 5, 100, .01),
			p("symbolCap", "单币种未开奖上限（U）", 500, 5, 500, .01),
			p("dailyCap", "每日下注上限（U）", 1e3, 5, 1e3, .01),
			p("dailyLoss", "每日亏损上限（U）", 100, 1, 100, .01),
			...e === j[0] ? [p("roundCap", "单场下注上限（U）", 2e3, 5, 2e3, .01)] : []
		],
		...P(e) ? N.map((e) => d("period" + e, "开放 " + e)) : []
	];
}
function I(e, t, n) {
	return [
		e,
		"coin",
		t,
		n
	].join("/");
}
function xe(e, t, n, r) {
	let i = F(n);
	if (t === "platform") return i;
	let a = e(I("platform", n, r), i);
	return i.map((e) => {
		let t = a[e.key];
		return e.kind === "switch" ? {
			...e,
			initial: t,
			locked: t === "关闭"
		} : {
			...e,
			initial: t,
			...e.key.startsWith("min") ? { min: +t } : { max: +t }
		};
	});
}
function L(e, t, n, r) {
	let i = xe(e, t, n, r), a = e(I(t, n, r), i);
	for (let e of i) e.locked && (a[e.key] = e.initial), e.kind === "number" && (a[e.key] = String(Math.min(e.max, Math.max(e.min, +a[e.key]))));
	return a;
}
function Se(e, t) {
	return +e.minOrder > +e.maxOrder ? "单笔最小金额不能超过单笔上限" : t === "合约" && +e.minLeverage > +e.maxLeverage ? "最低杠杆不能超过最高杠杆" : ["symbolCap", "dailyCap"].some((t) => +e[t] < +e.minOrder) ? "累计限额不能低于单笔最小金额" : P(t) && e.on === "开启" && !N.some((t) => e["period" + t] === "开启") ? "请至少开放一个原玩法周期" : "";
}
function Ce(e) {
	let t = e === "预测", n = t ? "已结算订单至少200笔，至少7天有实际交易" : "已结束交易至少30笔";
	return [
		[
			e + "带单",
			"基础标签",
			"当前",
			"具备本业务有效带单资格"
		],
		[
			"新晋带单",
			"基础标签",
			"当前",
			"取得本业务资格不足30天"
		],
		[
			"入驻满30天",
			"基础标签",
			"当前",
			"取得本业务资格已满30天"
		],
		[
			"首笔完成",
			"交易标签",
			"累计",
			"本业务已结束有效交易至少1笔"
		],
		[
			"近期交易",
			"交易标签",
			"近7天",
			"已结束有效交易至少1笔"
		],
		[
			"活跃带单",
			"交易标签",
			"近7天",
			t ? "已结算订单至少100笔，至少3天有实际交易" : "已结束交易至少20笔"
		],
		[
			"持续盈利",
			"交易标签",
			"最近3个完整自然周",
			"每周净盈利，每周已结束交易至少" + (t ? "30" : "5") + "笔"
		],
		[
			"高收益表现",
			"交易标签",
			"近30天",
			"收益率至少20%，" + n
		],
		[
			"低回撤表现",
			"交易标签",
			"近30天",
			"最大回撤不超过10%，收益率为正，" + n
		],
		[
			t ? "盈利表现" : "高胜率表现",
			"交易标签",
			"近30天",
			(t ? "" : "胜率至少60%，") + "净盈亏为正，" + n
		],
		[
			"跟单获利",
			"交易标签",
			"近30天",
			"跟单用户合计已实现净盈利至少1,000 U，实际执行用户至少10人"
		],
		[
			"人气带单",
			"交易标签",
			"当前",
			"实际执行跟单用户至少50人，按 UID 去重"
		]
	].map(([e, t, n, r], i) => ({
		name: e,
		kind: t,
		period: n,
		rule: r,
		index: i
	}));
}
var we = (e) => [d("on", "标签状态"), p("priority", "展示顺序", e, 0, 999)], R = [
	"智能比例",
	"按比例跟单",
	"固定金额"
];
function Te(e) {
	let t = e === "合约" ? "权益" : "总资产", n = [
		f("mode", "跟单方式", R),
		p("ratio", "跟单倍数", 1, .01, 100, .01),
		p("fixed", "每笔固定金额（U）", 20, 1, 1e3, .01),
		p("loss", "整体止损比例（%）", 20, 1, 100, .1)
	];
	return [
		{
			title: "带单员配置",
			hint: "设置新订阅的接收条件与推荐参数。",
			fields: [
				p("minimum", "最低跟单金额（U）", 100, 1, 5e4, .01),
				d("force", "强制同步推荐参数", !1),
				...n.map((e) => ({
					...e,
					key: "rec_" + e.key,
					label: "推荐" + e.label
				}))
			]
		},
		{
			title: "跟单用户配置",
			hint: "根据资金方式、投入和交易前资产试算下一笔跟单。",
			fields: [
				f("fund", "资金方式", ["真实跟单", "模拟跟单"]),
				p("budget", "投入金额（U）", 500, 1, 5e4, .01),
				...e === "预测" ? [f("game", "预测玩法", j)] : [],
				...n
			]
		},
		{
			title: "单笔试算",
			fields: [
				p("signal", "带单员本笔金额（U）", 100, .01, 1e8, .01),
				p("leaderAssets", "带单员交易前" + t + "（U）", 1e4, .01, 1e10, .01),
				p("leaderReserve", "带单员应付分润预留（U）", 0, 0, 1e10, .01),
				p("userAssets", "用户交易前" + t + "（U）", 500, .01, 1e10, .01),
				p("userReserve", "用户应付分润预留（U）", 0, 0, 1e10, .01)
			]
		}
	];
}
function Ee(e) {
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
var De = {
	key: 0,
	role: "status"
}, Oe = {
	key: 1,
	class: "settings"
}, ke = { class: "settings-heading" }, Ae = { key: 0 }, je = { key: 1 }, Me = { key: 2 }, Ne = { key: 3 }, Pe = { key: 4 }, Fe = { key: 5 }, Ie = {
	key: 0,
	class: "settings-actions"
}, Le = {
	key: 0,
	role: "status",
	class: "notice"
}, Re = {
	key: 1,
	role: "alert",
	class: "error"
}, ze = {
	key: 2,
	class: "settings-toolbar"
}, Be = ["aria-label"], Ve = ["value"], He = ["aria-label"], Ue = ["value"], We = {
	key: 3,
	class: "settings-panels"
}, Ge = { class: "settings-fields" }, Ke = [
	"value",
	"disabled",
	"onChange"
], qe = ["value"], Je = {
	key: 1,
	class: "toggle"
}, Ye = ["onUpdate:modelValue", "aria-label"], Xe = { key: 3 }, Ze = { class: "amount" }, Qe = { key: 1 }, $e = {
	key: 0,
	class: "settings-editor"
}, et = { key: 0 }, tt = {
	key: 1,
	role: "alert",
	class: "error"
}, nt = {
	key: 3,
	class: "settings-fields"
}, rt = {
	key: 0,
	class: "toggle"
}, it = [
	"onUpdate:modelValue",
	"disabled",
	"aria-label"
], at = { key: 2 }, ot = {
	key: 4,
	class: "periods"
}, st = /*#__PURE__*/ n(/* @__PURE__ */ S({
	__name: "SettingsPreview",
	props: {
		host: {},
		page: {},
		authorized: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["navigate"],
	setup(n, { emit: d }) {
		let { locale: f } = r(), S = (e) => f.value === "en-US" ? A(e) : e, k = n, ye = d, M = ae(), { loadSettings: F, saveSettings: R } = te(), st = l(() => k.host), z = h(() => oe[k.page] ?? k.page), ct = h(() => k.authorized && ne(k.host, z.value)), B = w("合约"), V = w("全部玩法"), H = w(""), U = w("全部状态"), W = w(""), G = w(""), lt = h(() => ["copy-display", "copy-products"].includes(z.value)), ut = h(() => lt.value || ["copy-grade-settings", "copy-frontend-settings"].includes(z.value)), dt = h(() => z.value === "copy-rules" ? le : z.value === "copy-application-settings" ? ue() : z.value === "copy-frontend-settings" ? Te(B.value) : []), ft = h(() => dt.value.flatMap((e) => e.fields)), pt = h(() => [
			k.host,
			z.value,
			z.value === "copy-frontend-settings" ? B.value : "共用"
		].join("/")), K = w({}), mt = w({}), ht = h(() => Object.keys(K.value).some((e) => K.value[e] !== mt.value[e]));
		function gt() {
			K.value = F(pt.value, ft.value), mt.value = { ...K.value }, G.value = "";
		}
		function _t(e) {
			if (z.value === "copy-frontend-settings") {
				if (e.key === "budget" && K.value.fund === "模拟跟单") return F("platform/copy-rules/共用", le.flatMap((e) => e.fields)).trialBudget;
				if (K.value.force === "开启" && [
					"mode",
					"ratio",
					"fixed",
					"loss"
				].includes(e.key)) return K.value["rec_" + e.key];
			}
			return K.value[e.key];
		}
		function vt(e) {
			if (e.when && K.value[e.when[0]] !== e.when[1]) return !0;
			if (z.value !== "copy-frontend-settings") return !1;
			if (e.key === "budget") return K.value.fund === "模拟跟单";
			if (K.value.force === "开启" && [
				"mode",
				"ratio",
				"fixed",
				"loss"
			].includes(e.key)) return !0;
			let t = K.value[e.key.startsWith("rec_") ? "rec_mode" : "mode"];
			return e.key.endsWith("ratio") ? t !== "按比例跟单" : e.key.endsWith("fixed") && t !== "固定金额";
		}
		function yt() {
			if (!ct.value) return;
			let e = { ...K.value };
			G.value = ee(ft.value.filter((e) => !vt(e)), e), !G.value && z.value === "copy-frontend-settings" && (e.fund === "真实跟单" && +e.budget < +e.minimum && (G.value = "投入金额不能低于带单员设置的最低跟单金额"), e.fund === "模拟跟单" && F("platform/copy-rules/共用", le.flatMap((e) => e.fields)).trialEnabled === "关闭" && (G.value = "模拟跟单设置已关闭新建项目")), !G.value && (R(pt.value, e), mt.value = { ...e }, W.value = "已保存当前预览配置");
		}
		let bt = h(() => "platform/grade/" + B.value), xt = h(() => fe(B.value)), q = h(() => F(bt.value, xt.value)), J = h(() => F("platform/grade/common", re)), St = h(() => k.host + "/grade-rates/" + B.value), Ct = h(() => ie.map((e, t) => {
			let n = Number(q.value["cap" + t]);
			return p("rate" + t, e + "实际分润比例（%）", Math.min(10, n), 0, n, .1);
		})), wt = h(() => F(St.value, Ct.value)), Tt = h(() => ie.map((e, t) => ({
			id: t,
			start: q.value["start" + t],
			seats: q.value["seats" + t]
		}))), Et = h(() => ie.map((e, t) => {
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
			]) n[e] = q.value[e + t];
			return n.rate = Math.min(+wt.value["rate" + t], +q.value["cap" + t]), n;
		})), Y = (e) => e.map(([e, t]) => ({
			key: e,
			title: S(t)
		})), Dt = h(() => Y([
			["start", "资金档位起点（U）"],
			["seats", "基础跟单名额"],
			...k.host === "platform" ? [["action", "操作"]] : []
		])), Ot = h(() => Y([
			["name", "等级"],
			["volume", B.value === "合约" ? "7天成交额（U）" : "7天已结算下注额（U）"],
			["equity", "用户总权益（U）"],
			["count", "或跟单人数"],
			["extra", "额外名额"],
			["cap", "平台分润上限（%）"],
			["rate", "所属实际比例（%）"],
			["action", "操作"]
		])), kt = (e) => "platform/tag/" + B.value + "/" + e, At = h(() => Ce(B.value).map((e) => {
			let t = F(kt(e.index), we(e.index)), n = M.leaders.filter((e) => e.business === B.value && ce(e) === "正常").flatMap((n) => {
				let r = st.value.leadOrders.filter((e) => e.leaderId === n.id && e.business === B.value && e.pnl !== ""), i = r.filter((e) => e.time.slice(0, 10) >= "2026-11-24"), a = Math.floor((Date.UTC(2026, 10, 30) - Date.parse(n.applied.slice(0, 10) + "T00:00:00Z")) / 864e5), o = r.filter((e) => e.end >= "2026-11-01"), s = B.value === "预测", c = (e) => new Set(e.map((e) => e.end.slice(0, 10))).size, l = (e) => e.reduce((e, t) => e + Number(t.pnl), 0), u = o.length >= (s ? 200 : 30) && (!s || c(o) >= 7), ee = [
					9,
					16,
					23
				].every((e) => {
					let t = r.filter((t) => Number(t.end.slice(8, 10)) >= e && Number(t.end.slice(8, 10)) < e + 7 && t.end.startsWith("2026-11"));
					return t.length >= (s ? 30 : 5) && l(t) > 0;
				}), te = st.value.followOrders.filter((e) => e.leaderId === n.id && e.business === B.value && e.end >= "2026-11-01"), ne = new Set(M.relations.filter((e) => e.leaderKey === n.key && e.status === "跟单中").map((e) => e.uid)).size;
				if (![
					!0,
					a < 30,
					a >= 30,
					r.length >= 1,
					i.length >= 1,
					i.length >= (s ? 100 : 20) && (!s || c(i) >= 3),
					ee,
					u && parseFloat(n.roi) >= 20,
					u && parseFloat(n.drawdown) <= 10 && parseFloat(n.roi) > 0,
					u && l(o) > 0 && (s || parseFloat(n.winRate) >= 60),
					l(te) >= 1e3 && new Set(te.map((e) => e.uid)).size >= 10,
					ne >= 50
				][e.index] || t.on !== "开启") return [];
				let d = e.index === 0 ? "资格正常" : e.index < 3 ? `取得资格 ${a} 天` : e.index < 6 ? `有效订单 ${e.index === 3 ? r.length : i.length} 笔` : e.rule;
				return [{
					id: n.key,
					uid: n.uid,
					nickname: n.nickname,
					owner: n.ownerName,
					evidence: d
				}];
			});
			return {
				...e,
				on: t.on,
				priority: t.priority,
				matched: n
			};
		}).filter((e) => (e.name.includes(H.value.trim()) || S(e.name).toLowerCase().includes(H.value.trim().toLowerCase())) && (U.value === "全部状态" || e.on === U.value)).sort((e, t) => e.priority - +t.priority)), jt = h(() => (B.value === "合约" ? ["合约"] : V.value === "全部玩法" ? j : [V.value]).flatMap((e) => be(k.host).map((t) => {
			let n = L(F, k.host, e, t);
			return {
				id: e + t,
				product: e,
				symbol: t,
				...n,
				on: n.on,
				periodText: P(e) ? N.filter((e) => n["period" + e] === "开启").join(" / ") : e === "合约" ? "永续合约" : "原玩法时间窗"
			};
		})).filter((e) => e.symbol.toUpperCase().includes(H.value.trim().toUpperCase()) && (U.value === "全部状态" || e.on === U.value))), Mt = h(() => Y([
			["symbol", "币种"],
			["product", "玩法"],
			["periodText", "开放周期"],
			...B.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", B.value === "合约" ? "单笔保证金上限（U）" : "单笔下注上限（U）"],
			["symbolCap", B.value === "合约" ? "单合约保证金上限（U）" : "单币种未开奖上限（U）"],
			["on", "跟单状态"],
			["action", "操作"]
		])), Nt = h(() => Y([
			["name", "标签名称"],
			["kind", "类型"],
			["period", "统计周期"],
			["rule", "固定判定条件"],
			["priority", "排序"],
			["on", "状态"],
			["matched", "达标人数"],
			["action", "操作"]
		])), X = w(), Z = w({}), Q = w("");
		function $(e, t) {
			ct.value && (Z.value = t ? { ...t } : F(e.scope, e.fields), Q.value = "", X.value = e, W.value = "");
		}
		function Pt(e, t = !1) {
			if (t && (e === 0 || k.host !== "platform")) return;
			let n = k.host === "platform", r = t ? ["start", "seats"] : [
				"volume",
				"equity",
				"count",
				"extra",
				"cap"
			], i = n ? xt.value.filter((t) => r.some((n) => t.key === n + e)) : [];
			t || i.push(Ct.value[e]), $({
				kind: n ? "grade" : "rate",
				title: B.value + " · " + (t ? "资金档位 " + (e + 1) : ie[e]),
				scope: bt.value,
				fields: i,
				index: e,
				hint: t ? "最低资金档固定为零，后续档位依次增加。" : "实际比例按业务等级使用，不能超过平台分润上限。"
			}, {
				...q.value,
				...wt.value,
				["rate" + e]: String(Et.value[e].rate)
			});
		}
		function Ft(e, t) {
			$({
				kind: "coin",
				title: t + " · " + e,
				scope: I(k.host, e, t),
				fields: xe(F, k.host, e, t),
				product: e,
				symbol: t,
				hint: "跟单参数只能收紧原产品及上级已开放的范围。已有仓位、开奖与结算继续处理。"
			}, L(F, k.host, e, t));
		}
		function It(e) {
			let { product: t, symbol: n } = X.value, r = L(F, k.host, t, n), i = [p("minOrder", "周期单笔最小额（U）", +r.minOrder, +r.minOrder, +r.maxOrder, .01), p("maxOrder", "周期单笔最大额（U）", +r.maxOrder, +r.minOrder, +r.maxOrder, .01)];
			if (t === j[0] && i.push(p("odds", "最低赔率（含本金）", 1.5, 1.01, 100, .01)), k.host !== "platform") {
				let r = F(I("platform", t, n) + "/" + e, i);
				i = i.map((e) => ({
					...e,
					min: e.key === "minOrder" || e.key === "odds" ? Math.max(e.min, +r[e.key]) : e.min,
					max: e.key === "maxOrder" ? Math.min(e.max, +r[e.key]) : e.max,
					initial: String(Math.min(e.max, Math.max(e.min, +r[e.key])))
				}));
			}
			$({
				kind: "period",
				title: n + " · " + t + " · " + e,
				scope: I(k.host, t, n) + "/" + e,
				fields: i,
				product: t,
				symbol: n,
				hint: "周期参数只影响本币种、本玩法的该周期。"
			});
		}
		function Lt() {
			let e = X.value;
			if (!e || !ct.value || e.kind === "matched") return;
			let t = { ...Z.value }, n = e.fields;
			e.kind === "grade" && (n = n.map((n) => n.key === "rate" + e.index ? {
				...n,
				max: +t["cap" + e.index]
			} : n)), Q.value = ee(n, t), !Q.value && (e.kind === "grade" && (Q.value = de(t)), e.kind === "coin" && (Q.value = Se(t, e.product)), e.kind === "period" && +t.minOrder > +t.maxOrder && (Q.value = "周期单笔最小额不能超过最大额"), !Q.value && (e.kind === "grade" || e.kind === "rate" ? (e.kind === "grade" && k.host === "platform" && R(e.scope, Object.fromEntries(xt.value.map((e) => [e.key, t[e.key]]))), e.fields.some((t) => t.key === "rate" + e.index) && R(St.value, {
				...wt.value,
				["rate" + e.index]: t["rate" + e.index]
			})) : R(e.scope, Object.fromEntries(n.map((e) => [e.key, e.locked ? e.initial : t[e.key]]))), X.value = void 0, W.value = "已保存当前预览配置"));
		}
		function Rt(e, t = !1) {
			let n = At.value.find((t) => t.index === e);
			!n || k.host !== "platform" || $({
				kind: t ? "matched" : "tag",
				title: n.name + (t ? " · 达标带单员" : " · 标签配置"),
				scope: kt(e),
				fields: we(e),
				index: e,
				hint: n.rule
			});
		}
		let zt = h(() => At.value.find((e) => e.index === X.value?.index)?.matched ?? []);
		_e(() => [k.host, z.value], () => {
			B.value = "合约", V.value = "全部玩法", H.value = "", U.value = "全部状态";
		}), _e([
			pt,
			B,
			() => k.authorized
		], () => {
			gt(), W.value = "", X.value = void 0;
		}, { immediate: !0 }), me(() => {
			X.value = void 0;
		});
		let Bt = (e) => e.target.value;
		return (r, l) => ct.value ? (C(), v("section", Oe, [
			y("header", ke, [y("div", null, [
				y("h2", null, E(S(D(u)[z.value])), 1),
				z.value === "copy-rules" ? (C(), v("p", Ae, E(S("管理全平台跟单开关、真实执行名额及模拟项目。")), 1)) : _("", !0),
				z.value === "copy-application-settings" ? (C(), v("p", je, E(S("申请入口和审核方式共用，合约、预测分别检查准入条件。")), 1)) : _("", !0),
				z.value === "copy-grade-settings" ? (C(), v("p", Me, E(S(n.host === "platform" ? "按业务制定资金档位、等级条件及分润上限。" : "查看平台等级规则，在授权上限内配置本级实际分润比例。")), 1)) : _("", !0),
				z.value === "copy-products" ? (C(), v("p", Ne, E(S(n.host === "platform" ? "设置原产品已开放币种的跟单限制。" : "仅展示当前主体已获授权的币种，参数受平台范围约束。")), 1)) : _("", !0),
				z.value === "copy-display" ? (C(), v("p", Pe, E(S("按业务管理固定标签的启用状态、展示顺序，查看达标带单员。")), 1)) : _("", !0),
				z.value === "copy-frontend-settings" ? (C(), v("p", Fe, E(S("模拟带单员推荐参数与用户跟单设置，使用交易前资产试算单笔金额。")), 1)) : _("", !0)
			]), dt.value.length ? (C(), v("div", Ie, [x(D(i), {
				disabled: !ht.value,
				onClick: l[0] ||= (e) => {
					gt(), W.value = "已取消未保存的修改";
				}
			}, {
				default: O(() => [b(E(S("取消修改")), 1)]),
				_: 1
			}, 8, ["disabled"]), x(D(i), {
				variant: "primary",
				disabled: !ht.value,
				onClick: yt
			}, {
				default: O(() => [b(E(S("保存当前配置")), 1)]),
				_: 1
			}, 8, ["disabled"])])) : _("", !0)]),
			W.value ? (C(), v("p", Le, E(S(W.value)), 1)) : _("", !0),
			G.value ? (C(), v("p", Re, E(S(G.value)), 1)) : _("", !0),
			ut.value ? (C(), v("div", ze, [x(D(s), {
				"aria-label": S("业务"),
				options: ["合约", "预测"].map((e) => ({
					value: e,
					label: S(e)
				})),
				"model-value": B.value,
				"onUpdate:modelValue": l[1] ||= (e) => B.value = e === "预测" ? "预测" : "合约"
			}, null, 8, [
				"aria-label",
				"options",
				"model-value"
			]), lt.value ? (C(), v(m, { key: 0 }, [
				z.value === "copy-products" && B.value === "预测" ? ve((C(), v("select", {
					key: 0,
					"onUpdate:modelValue": l[2] ||= (e) => V.value = e,
					"aria-label": S("预测玩法")
				}, [(C(!0), v(m, null, T(["全部玩法", ...D(j)], (e) => (C(), v("option", {
					key: e,
					value: e
				}, E(S(e)), 9, Ve))), 128))], 8, Be)), [[ge, V.value]]) : _("", !0),
				x(D(t), {
					modelValue: H.value,
					"onUpdate:modelValue": l[3] ||= (e) => H.value = e,
					type: "search",
					"aria-label": S(z.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
					placeholder: S(z.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
					clearable: ""
				}, null, 8, [
					"modelValue",
					"aria-label",
					"placeholder"
				]),
				ve(y("select", {
					"onUpdate:modelValue": l[4] ||= (e) => U.value = e,
					"aria-label": S("筛选状态")
				}, [(C(), v(m, null, T([
					"全部状态",
					"开启",
					"关闭"
				], (e) => y("option", {
					key: e,
					value: e
				}, E(S(e)), 9, Ue)), 64))], 8, He), [[ge, U.value]]),
				H.value || U.value !== "全部状态" || V.value !== "全部玩法" ? (C(), g(D(i), {
					key: 1,
					onClick: l[5] ||= (e) => {
						H.value = "", U.value = "全部状态", V.value = "全部玩法";
					}
				}, {
					default: O(() => [b(E(S("重置筛选")), 1)]),
					_: 1
				})) : _("", !0)
			], 64)) : _("", !0)])) : _("", !0),
			dt.value.length ? (C(), v("div", We, [
				(C(!0), v(m, null, T(dt.value, (n) => (C(), g(D(e), {
					key: n.title,
					title: S(n.title),
					subtitle: n.hint && S(n.hint)
				}, {
					default: O(() => [y("div", Ge, [(C(!0), v(m, null, T(n.fields, (e) => (C(), v("label", {
						key: e.key,
						class: "settings-field"
					}, [
						y("span", null, E(S(e.label)), 1),
						e.kind === "choice" ? (C(), v("select", {
							key: 0,
							value: _t(e),
							disabled: vt(e),
							onChange: (t) => K.value[e.key] = Bt(t)
						}, [(C(!0), v(m, null, T(e.options, (e) => (C(), v("option", {
							key: e,
							value: e
						}, E(S(e)), 9, qe))), 128))], 40, Ke)) : e.kind === "switch" ? (C(), v("span", Je, [ve(y("input", {
							"onUpdate:modelValue": (t) => K.value[e.key] = t,
							type: "checkbox",
							role: "switch",
							"true-value": "开启",
							"false-value": "关闭",
							"aria-label": S(e.label)
						}, null, 8, Ye), [[he, K.value[e.key]]]), b(E(S(K.value[e.key])), 1)])) : (C(), g(D(t), {
							key: 2,
							type: "number",
							"model-value": _t(e),
							disabled: vt(e),
							min: e.min,
							max: e.max,
							step: e.step,
							"aria-label": S(n.title) + " " + S(e.label),
							"onUpdate:modelValue": (t) => K.value[e.key] = t
						}, null, 8, [
							"model-value",
							"disabled",
							"min",
							"max",
							"step",
							"aria-label",
							"onUpdate:modelValue"
						])),
						e.hint ? (C(), v("small", Xe, E(S(e.hint)), 1)) : _("", !0)
					]))), 128))])]),
					_: 2
				}, 1032, ["title", "subtitle"]))), 128)),
				z.value === "copy-rules" ? (C(), g(D(e), {
					key: 0,
					title: S("固定规则说明")
				}, {
					default: O(() => [(C(!0), v(m, null, T(D(se), ([e, t]) => (C(), v("details", { key: e }, [y("summary", null, E(S(e)), 1), y("p", null, E(S(t)), 1)]))), 128))]),
					_: 1
				}, 8, ["title"])) : _("", !0),
				z.value === "copy-frontend-settings" ? (C(), g(D(e), {
					key: 1,
					title: S("本笔跟单试算")
				}, {
					default: O(() => [
						y("strong", Ze, E(S(D(Ee)(K.value))), 1),
						y("p", null, E(S(D(se)[2][1])), 1),
						y("small", null, E(S("整体止损触发后暂停新增，保留本轮订阅与累计盈亏。")), 1)
					]),
					_: 1
				}, 8, ["title"])) : _("", !0)
			])) : z.value === "copy-grade-settings" ? (C(), v(m, { key: 4 }, [
				x(D(e), { title: S("降级与资格规则") }, {
					extra: O(() => [n.host === "platform" ? (C(), g(D(i), {
						key: 0,
						size: "sm",
						onClick: l[6] ||= (e) => $({
							kind: "common",
							title: "降级与资格规则",
							scope: "platform/grade/common",
							fields: D(re)
						})
					}, {
						default: O(() => [b(E(S("编辑规则")), 1)]),
						_: 1
					})) : _("", !0)]),
					default: O(() => [y("p", null, [D(f) === "en-US" ? (C(), v(m, { key: 0 }, [b("Downgrade after " + E(J.value.downgrade) + " consecutive days below criteria. " + E(+J.value.inactive ? "Disqualify after " + J.value.inactive + " inactive days." : "Automatic disqualification for inactivity is disabled."), 1)], 64)) : (C(), v(m, { key: 1 }, [
						l[9] ||= b("连续 ", -1),
						y("b", null, E(J.value.downgrade), 1),
						b(" 天不达标时降级。" + E(+J.value.inactive ? "连续 " + J.value.inactive + " 天未带单时取消资格。" : "未带单不自动取消资格。"), 1)
					], 64))])]),
					_: 1
				}, 8, ["title"]),
				x(D(e), {
					title: S("资金对应基础名额"),
					subtitle: S("总名额等于资金档基础名额加本业务等级额外名额。")
				}, {
					default: O(() => [x(D(c), {
						columns: Dt.value,
						data: Tt.value
					}, {
						"cell-action": O(({ row: e }) => [+e.id > 0 ? (C(), g(D(i), {
							key: 0,
							size: "sm",
							variant: "text",
							onClick: (t) => Pt(+e.id, !0)
						}, {
							default: O(() => [b(E(S("编辑档位")), 1)]),
							_: 1
						}, 8, ["onClick"])) : (C(), v("span", Qe, E(S("固定")), 1))]),
						_: 1
					}, 8, ["columns", "data"])]),
					_: 1
				}, 8, ["title", "subtitle"]),
				x(D(e), {
					title: S("等级条件与额外奖励"),
					subtitle: S("近7天交易额须达标，用户总权益与跟单人数满足一项即可。")
				}, {
					default: O(() => [x(D(c), {
						columns: Ot.value,
						data: Et.value
					}, {
						"cell-name": O(({ value: e }) => [b(E(S(String(e))), 1)]),
						"cell-action": O(({ row: e }) => [x(D(i), {
							size: "sm",
							variant: "text",
							onClick: (t) => Pt(+e.id)
						}, {
							default: O(() => [b(E(S(n.host === "platform" ? "编辑等级" : "编辑实际比例")), 1)]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, ["columns", "data"])]),
					_: 1
				}, 8, ["title", "subtitle"])
			], 64)) : z.value === "copy-products" ? (C(), g(D(c), {
				key: 5,
				columns: Mt.value,
				data: jt.value,
				"empty-text": S("没有符合筛选条件的币种")
			}, pe({
				"cell-on": O(({ value: e }) => [x(D(a), { type: e === "开启" ? "success" : "default" }, {
					default: O(() => [b(E(S(String(e))), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-action": O(({ row: e }) => [x(D(i), {
					size: "sm",
					variant: "text",
					onClick: (t) => Ft(e.product, e.symbol)
				}, {
					default: O(() => [b(E(S("配置")), 1)]),
					_: 1
				}, 8, ["onClick"])]),
				_: 2
			}, [T(["product", "periodText"], (e) => ({
				name: `cell-${e}`,
				fn: O(({ value: e }) => [b(E(S(String(e))), 1)])
			}))]), 1032, [
				"columns",
				"data",
				"empty-text"
			])) : z.value === "copy-display" ? (C(), g(D(c), {
				key: 6,
				columns: Nt.value,
				data: At.value,
				"row-key": "name",
				"empty-text": S("没有符合筛选条件的标签")
			}, pe({
				"cell-on": O(({ value: e }) => [x(D(a), { type: e === "开启" ? "success" : "default" }, {
					default: O(() => [b(E(S(String(e))), 1)]),
					_: 2
				}, 1032, ["type"])]),
				"cell-matched": O(({ row: e }) => [x(D(i), {
					size: "sm",
					variant: "text",
					onClick: (t) => Rt(e.index, !0)
				}, {
					default: O(() => [b(E(e.matched.length) + E(D(f) === "en-US" ? "" : " 人"), 1)]),
					_: 2
				}, 1032, ["onClick"])]),
				"cell-action": O(({ row: e }) => [x(D(i), {
					size: "sm",
					variant: "text",
					onClick: (t) => Rt(e.index)
				}, {
					default: O(() => [b(E(S("编辑")), 1)]),
					_: 1
				}, 8, ["onClick"])]),
				_: 2
			}, [T([
				"name",
				"kind",
				"period",
				"rule"
			], (e) => ({
				name: `cell-${e}`,
				fn: O(({ value: e }) => [b(E(S(String(e))), 1)])
			}))]), 1032, [
				"columns",
				"data",
				"empty-text"
			])) : _("", !0),
			x(D(o), {
				"model-value": !!X.value,
				title: X.value && S(X.value.title),
				size: "min(560px, 96vw)",
				"onUpdate:modelValue": l[8] ||= (e) => !e && (X.value = void 0)
			}, {
				footer: O(() => [x(D(i), { onClick: l[7] ||= (e) => X.value = void 0 }, {
					default: O(() => [b(E(X.value?.kind === "matched" ? D(f) === "en-US" ? "Close" : "关闭" : S("取消")), 1)]),
					_: 1
				}), X.value?.kind === "matched" ? _("", !0) : (C(), g(D(i), {
					key: 0,
					variant: "primary",
					onClick: Lt
				}, {
					default: O(() => [b(E(S("保存")), 1)]),
					_: 1
				}))]),
				default: O(() => [X.value ? (C(), v("div", $e, [
					X.value.hint ? (C(), v("p", et, E(S(X.value.hint)), 1)) : _("", !0),
					Q.value ? (C(), v("p", tt, E(S(Q.value)), 1)) : _("", !0),
					X.value.kind === "matched" ? (C(), g(D(c), {
						key: 2,
						columns: Y([
							["uid", "UID"],
							["nickname", "带单员"],
							["owner", "归属"],
							["evidence", "达标依据"],
							["action", "操作"]
						]),
						data: zt.value,
						"empty-text": S("当前没有达标带单员")
					}, {
						"cell-evidence": O(({ value: e }) => [b(E(S(String(e))), 1)]),
						"cell-action": O(({ row: e }) => [x(D(i), {
							variant: "text",
							size: "sm",
							onClick: (t) => {
								X.value = void 0, ye("navigate", "copy-leaders", e.id);
							}
						}, {
							default: O(() => [b(E(S("查看")), 1)]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])) : (C(), v("div", nt, [(C(!0), v(m, null, T(X.value.fields, (e) => (C(), v("label", {
						key: e.key,
						class: "settings-field"
					}, [
						y("span", null, E(S(e.label)), 1),
						e.kind === "switch" ? (C(), v("span", rt, [ve(y("input", {
							"onUpdate:modelValue": (t) => Z.value[e.key] = t,
							type: "checkbox",
							role: "switch",
							"true-value": "开启",
							"false-value": "关闭",
							disabled: e.locked,
							"aria-label": S(e.label)
						}, null, 8, it), [[he, Z.value[e.key]]]), b(E(S(Z.value[e.key])), 1)])) : (C(), g(D(t), {
							key: 1,
							modelValue: Z.value[e.key],
							"onUpdate:modelValue": (t) => Z.value[e.key] = t,
							type: "number",
							min: e.min,
							max: e.max,
							step: e.step,
							"aria-label": S(e.label)
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"min",
							"max",
							"step",
							"aria-label"
						])),
						e.kind === "number" ? (C(), v("small", at, E(S("允许范围")) + " " + E(e.min) + " – " + E(e.max), 1)) : _("", !0)
					]))), 128))])),
					X.value.kind === "coin" && D(P)(X.value.product) ? (C(), v("section", ot, [
						y("h3", null, E(S("逐周期参数")), 1),
						y("p", null, E(S("使用已保存的币种范围配置周期。")), 1),
						(C(!0), v(m, null, T(D(N).filter((e) => D(L)(D(F), n.host, X.value.product, X.value.symbol)["period" + e] === "开启"), (e) => (C(), g(D(i), {
							key: e,
							size: "sm",
							disabled: X.value.fields.some((e) => Z.value[e.key] !== D(L)(D(F), n.host, X.value.product, X.value.symbol)[e.key]),
							onClick: (t) => It(e)
						}, {
							default: O(() => [b(E(S(e)), 1)]),
							_: 2
						}, 1032, ["disabled", "onClick"]))), 128))
					])) : _("", !0)
				])) : _("", !0)]),
				_: 1
			}, 8, ["model-value", "title"])
		])) : (C(), v("p", De, E(S("当前身份没有此配置页的访问权限。")), 1));
	}
}), [["__scopeId", "data-v-b6d79550"]]);
//#endregion
export { st as default };

//# sourceMappingURL=SettingsPreview-B16hDXHW.js.map