import { i as e, u as t } from "./Loading-DsPriS-4.js";
import { a as n, c as r, i, l as a, n as o, o as s, r as c, s as l, t as u } from "./settings-model-DaBPAup8.js";
import { Fragment as d, computed as f, createBlock as p, createCommentVNode as m, createElementBlock as h, createElementVNode as g, createSlots as ee, createTextVNode as _, createVNode as v, defineComponent as y, mergeProps as b, normalizeClass as x, onDeactivated as S, openBlock as C, ref as w, renderList as T, toDisplayString as E, unref as D, watch as te, withCtx as O } from "vue";
import { MmButton as k, MmCheckbox as A, MmDialog as j, MmIcon as M, MmInputNumber as N, MmProTable as P, MmSegmented as F, MmSelect as I, MmTable as L, MmTag as R } from "@work-gpt/6mm-ui";
//#region src/components/copy-workspace/settings-locale.ts
var z = {
	低门槛标签: "First and recent trades",
	合约笔数: "Futures trades",
	预测笔数: "Prediction orders",
	统计时间: "Time windows",
	盈亏与回撤: "P&L and drawdown",
	人数与授予: "Recipients and eligibility",
	"带单资格按业务授予。资格生效未满30天显示新晋带单，满30天显示入驻满30天。": "Qualification is specific to each business. New lead traders receive the 30-day tag after 30 days.",
	"首笔完成要求累计有一笔有效交易，近期交易要求近七天至少一笔。两项都只统计已结束的实盘交易。": "First trade requires one closed live trade. Recent activity requires a closed live trade in the last seven days.",
	"同一仓位全部平仓后计一笔，加仓和分批平仓合并计算。": "A fully closed position counts as one trade, including its additions and partial closes.",
	"已开奖且已结算的有效订单逐笔计入，模拟、退款和无效订单排除。": "Each valid settled live order counts once. Simulated, refunded and void orders are excluded.",
	"交易按结束日期统计，自然周从周一到周日。交易天数按有交易的日期去重。": "Trades are assigned to their closing date. Weeks run Monday to Sunday. Each active trading date counts once.",
	"净值剔除出入金影响，合约权益含浮动盈亏。带单员最大回撤按每分钟有效净值计算。": "NAV excludes funding flows. Futures equity includes unrealized P&L. Leader drawdown uses valid minute samples.",
	"同一业务的用户按UID去重。每日按有效实盘数据评定，同时满足本标签的全部条件才授予。": "Users are counted by distinct UID within each business. Daily awards require all criteria to be met using eligible live trades.",
	"演示带单员与跟单用户的配置，资金和订单仅用于演示。": "Configure a lead trader and a follower using demonstration funds and orders.",
	带单状态: "Lead trading status",
	带单中: "Active",
	已暂停: "Paused",
	恢复带单: "Resume lead trading",
	暂停带单: "Pause lead trading",
	接收条件: "Admission criteria",
	"最低跟单金额(U)": "Minimum allocation (U)",
	"分润比例(%)": "Profit share (%)",
	推荐跟单参数: "Recommended copy settings",
	推荐风险参数: "Recommended risk limits",
	强制同步: "Enforce recommendations",
	跟单投入: "Allocation",
	请选择资金方式: "Choose a funding mode",
	"投入金额(U)": "Allocation (U)",
	跟随交易对: "Trading pairs",
	跟随币种: "Symbols",
	"跟随范围（选填）": "Symbols to copy (optional)",
	跟随带单员: "Follow lead trader",
	手动选择: "Select manually",
	"跟单方式（选填）": "Sizing mode (optional)",
	固定保证金: "Fixed margin",
	固定本金: "Fixed stake",
	"固定保证金(U)": "Fixed margin (U)",
	"固定本金(U)": "Fixed stake (U)",
	保证金模式: "Margin mode",
	杠杆方式: "Leverage mode",
	固定杠杆: "Fixed leverage",
	资金占用限制: "Capital limits",
	"单个交易对跟单仓位保证金上限(U)": "Position margin cap per pair (U)",
	"单日跟单本金上限(U)": "Daily allocation cap (U)",
	价格与亏损保护: "Price and loss protection",
	每笔跟单可接受滑点比例: "Slippage tolerance per copy",
	"整体止损比例(%)": "Overall stop loss (%)",
	仓位止盈止损: "Position take profit and stop loss",
	每笔止盈: "Take profit per order",
	每笔止损: "Stop loss per order",
	设置每笔止盈: "Enable take profit per order",
	设置每笔止损: "Enable stop loss per order",
	"止盈比例(%)": "Take profit (%)",
	"止损比例(%)": "Stop loss (%)",
	赔率与风险保护: "Odds and risk protection",
	"最低接受赔率（含本金）": "Minimum accepted odds (including stake)",
	"单个币种下注上限(U)": "Stake cap per symbol (U)",
	"总下注上限(U)": "Total stake cap (U)",
	"每日下注上限(U)": "Daily stake cap (U)",
	"每日亏损上限(U)": "Daily loss limit (U)",
	保存带单员配置: "Save lead trader settings",
	保存跟单用户配置: "Save follower settings",
	确认开始跟单: "Confirm and start copying",
	我的跟单: "My copies",
	仅跟随后续新信号: "Only new signals are copied",
	仅保存本页演示配置: "Saves this demonstration only",
	请选择跟随交易对: "Select at least one trading pair",
	归属类型: "Owner type",
	归属名称: "Owner name",
	显示排序: "Display priority",
	"仅影响合约的基础名额、等级条件与奖励": "These settings apply to futures seats, grade criteria and rewards.",
	"仅影响预测的基础名额、等级条件与奖励": "These settings apply to prediction seats, grade criteria and rewards.",
	"总名额＝本业务基础名额＋本业务等级额外名额。最低资金档名额为0。": "Total seats are the base seats plus the grade bonus. The lowest funding tier has zero seats.",
	"交易额必须达标；权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。": "Meet the trading volume threshold and either the equity or follower threshold. Set both to zero to waive that requirement. Simulated trades are excluded.",
	编辑标签: "Edit tag",
	全部跟单状态: "All copy statuses",
	全部标签状态: "All tag statuses",
	全部: "All",
	"关闭后不授予该标签，不影响交易和带单资格。": "Disabling stops new awards of this tag. Trading and qualification continue.",
	"数值越小越靠前，范围0至999。": "Lower numbers appear first. Enter 0 to 999.",
	"仅调整当前业务标签的排序和开关，判定条件固定": "Change the order and status for this business. Tag criteria are fixed.",
	允许跟单: "Allow copy trading",
	只设置该合约的新增限制: "Limits for new copies of this contract",
	"关闭后停止该合约新增跟单，已有仓位继续处理。": "Disabling stops new copies of this contract. Existing positions continue.",
	"最高跟单杠杆(倍)": "Maximum copy leverage (×)",
	"不能超过原合约及平台允许的杠杆。": "Contract and platform leverage limits apply.",
	"单笔保证金上限(U)": "Margin cap per order (U)",
	"每笔跟单最多使用的保证金，不是仓位价值。": "Maximum margin per copy order, excluding leverage.",
	"单合约保证金上限(U)": "Margin cap per contract (U)",
	不额外限制: "No additional limit",
	未额外限制: "No additional limit",
	"同一跟单账户、同一合约的多空保证金合计；留空不额外限制。": "Combined long and short margin for this contract in one copy account. Leave blank for no additional limit.",
	"仅影响新增交易，已有仓位继续处理。": "Applies to new trades. Existing positions continue.",
	"只设置当前游戏、当前币种的新增限制": "Limits for new copies of this game and symbol",
	沿用原格子的价格区间和时间窗: "Uses the original grid price range and time window",
	"关闭后停止该币种新增跟单，已有订单继续开奖。": "Disabling stops new copies for this symbol. Existing orders settle as usual.",
	"单笔下注上限(U)": "Maximum stake per order (U)",
	"每笔跟单最多下注多少，不能放宽原玩法限制。": "Maximum stake per copy. The original game limits apply.",
	"单币种未开奖金额上限(U)": "Pending stake cap per symbol (U)",
	"同一跟单账户、同一游戏、同一币种的未开奖本金与新下注合计。": "Pending principal plus the new stake in the same account, game and symbol.",
	可跟单周期: "Available periods",
	"只选择原玩法已有的周期，至少保留一个。": "Select at least one period available in the game.",
	"超限跳过本笔，不缩小金额；已有订单继续开奖。": "Orders exceeding limits are skipped in full. Existing orders settle as usual.",
	未开奖金额上限不能低于单笔下注上限: "Pending stake cap must cover the maximum stake per order.",
	合约带单规则: "Futures copy rules",
	涨跌预测带单规则: "Direction copy rules",
	自选预测带单规则: "Target copy rules",
	预测网格带单规则: "Grid copy rules",
	返回币种配置: "Back to instrument",
	说明: "Guide",
	标签判定说明: "Tag criteria",
	有未保存的修改: "Unsaved changes",
	没有未保存的修改: "No unsaved changes",
	重置修改: "Reset changes",
	保存当前配置: "Save current settings",
	"申请与审核、重新申请共用；合约和预测分别设置申请条件。": "Applications and reapplications share settings. Futures and prediction have separate eligibility criteria.",
	"降级与资格规则共用；合约、预测分别配置名额和等级条件。": "Qualification and downgrade rules are shared. Configure seats and grades by business.",
	"合约、预测分别配置名额和等级条件。": "Configure seats and grades separately for futures and prediction.",
	"管理总开关、真实跟单名额及模拟项目；修改后统一保存。": "Manage the business switch, live seats and simulation settings. Save changes together.",
	合约配置: "Futures settings",
	预测配置: "Prediction settings",
	总权益: "Total equity",
	"账户总权益区间（U）": "Total equity range (U)",
	申请与审核: "Applications and review",
	重新申请: "Reapplication",
	注册天数: "Registration age",
	累计已结束交易笔数: "Completed trades",
	至少: "At least",
	天: "days",
	笔: "trades",
	"勾选后检查该条件，未勾选不检查。": "Only checked criteria are evaluated.",
	更新时间: "Updated at",
	统计范围: "Window",
	标签开关: "Tag status",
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
	查看带单员: "View lead trader",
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
}, B = {
	"近7天成交额（U）": "7D volume (U)",
	"近7天已结算下注额（U）": "7D settled stake (U)",
	"跟单用户总权益（U）": "follower equity (U)",
	跟单人数: "followers",
	额外名额: "bonus seats",
	"分润上限（%）": "rate ceiling (%)",
	"实际分润比例（%）": "actual rate (%)"
};
function V(e) {
	if (z[e]) return z[e];
	if (e.includes(" · ")) return e.split(" · ").map(V).join(" · ");
	if (e.includes(" / ")) return e.split(" / ").map(V).join(" / ");
	if (e.startsWith("推荐")) return "Recommended " + V(e.slice(2)).toLowerCase();
	if (e.startsWith("开放 ")) return "Enable " + V(e.slice(3));
	let t = e.match(/^(青铜|白银|黄金|铂金|黑金|传奇)(.+)$/);
	if (t && B[t[2]]) return z[t[1]] + " " + B[t[2]];
	let n = e.match(/^(.*)须在 (.*) 至 (.*) 之间$/);
	if (n) return V(n[1]) + " must be between " + n[2] + " and " + n[3] + ".";
	let r = e.match(/^(.*)的最小调整单位为 (.*)$/);
	if (r) return V(r[1]) + " must use increments of " + r[2] + ".";
	let i = e.match(/^第(\d+)档(起点（U）|基础名额)$/);
	return i ? "Tier " + i[1] + " " + (i[2].startsWith("起点") ? "starting equity (U)" : "base seats") : e.replace(/^资金档位 (\d+)$/, "Funding tier $1").replace(/^取得资格 (\d+) 天$/, "Qualified for $1 days").replace(/^有效订单 (\d+) 笔$/, "$1 qualifying orders").replace("每周净盈利，每周已结束交易至少", "Positive net profit each week, with at least ").replace(/笔$/, " trades").replace("最大回撤不超过10%，收益率为正，", "Drawdown ≤10%, positive return, ").replace("收益率至少20%，", "Return ≥20%, ").replace("胜率至少60%，", "Win rate ≥60%, ").replace("净盈亏为正，", "Positive net P&L, ").replace("已结束交易至少30 trades", "at least 30 closed trades").replace("已结算订单至少200笔，至少7天有实际交易", "at least 200 settled orders across 7 or more trading days").replace(/^(青铜|白银|黄金|铂金|黑金|传奇)权益与人数需同时填写或均为 0$/, (e, t) => z[t] + " equity and follower count must both be supplied or both be zero.");
}
//#endregion
//#region src/components/copy-workspace/SettingSwitch.vue?vue&type=script&setup=true&lang.ts
var H = [
	"aria-label",
	"aria-checked",
	"disabled"
], ne = /*#__PURE__*/ e(/* @__PURE__ */ y({
	__name: "SettingSwitch",
	props: {
		value: {},
		label: {},
		disabled: { type: Boolean },
		t: { type: Function }
	},
	emits: ["change"],
	setup(e) {
		return (t, n) => (C(), h("button", {
			type: "button",
			class: "copy-switch",
			role: "switch",
			"aria-label": e.label,
			"aria-checked": e.value === "开启",
			disabled: e.disabled,
			onClick: n[0] ||= (n) => t.$emit("change", e.value === "开启" ? "关闭" : "开启")
		}, [n[1] ||= g("i", { "aria-hidden": "true" }, null, -1), _(E(e.t(e.value)), 1)], 8, H));
	}
}), [["__scopeId", "data-v-642956f0"]]), U = [
	"涨跌预测",
	"自选预测",
	"预测网格"
];
function re(e) {
	return e === U[0] || e === U[1];
}
function ie(e, t, n) {
	return [
		e,
		"coin",
		t,
		n
	].join("/");
}
var ae = [
	[
		"on",
		"允许跟单",
		"关闭后停止该合约新增跟单，已有仓位继续处理。"
	],
	[
		"maxLeverage",
		"最高跟单杠杆(倍)",
		"不能超过原合约及平台允许的杠杆。"
	],
	[
		"maxOrder",
		"单笔保证金上限(U)",
		"每笔跟单最多使用的保证金，不是仓位价值。"
	],
	[
		"symbolCap",
		"单合约保证金上限(U)",
		"同一跟单账户、同一合约的多空保证金合计；留空不额外限制。"
	]
], W = [
	[
		"on",
		"允许跟单",
		"关闭后停止该币种新增跟单，已有订单继续开奖。"
	],
	[
		"maxOrder",
		"单笔下注上限(U)",
		"每笔跟单最多下注多少，不能放宽原玩法限制。"
	],
	[
		"symbolCap",
		"单币种未开奖金额上限(U)",
		"同一跟单账户、同一游戏、同一币种的未开奖本金与新下注合计。"
	]
];
function oe(e, t) {
	return (e === "合约" ? ae : W).flatMap(([e, n, r]) => {
		let i = t.find((t) => t.key === e);
		return i ? [{
			...i,
			label: n,
			hint: r
		}] : [];
	});
}
function se(e, t, n = []) {
	if (t === "合约") {
		if (+e.minLeverage > +e.maxLeverage) return "最低杠杆不能超过最高杠杆";
		if (+e.minOrder > +e.maxOrder) return "单笔最小金额不能超过单笔上限";
		if (e.symbolCap && +e.symbolCap < +e.minOrder) return "累计限额不能低于单笔最小金额";
	} else {
		if (+e.symbolCap < +e.maxOrder) return "未开奖金额上限不能低于单笔下注上限";
		if (n.length && !n.some((t) => e[t.key] === "开启")) return "请至少开放一个原玩法周期";
	}
	return "";
}
//#endregion
//#region src/components/copy-workspace/PlayerSettings.vue?vue&type=script&setup=true&lang.ts
var ce = { class: "copy-player-config copy-config-form" }, le = { class: "copy-config-head" }, ue = {
	key: 1,
	role: "status"
}, G = { class: "copy-player-panels" }, K = {
	key: 0,
	class: "copy-config-section"
}, de = { class: "copy-config-grid" }, fe = {
	key: 0,
	class: "copy-config-field"
}, pe = { key: 3 }, me = {
	key: 2,
	class: "copy-player-summary"
}, he = { key: 0 }, ge = /* @__PURE__ */ y({
	__name: "PlayerSettings",
	props: {
		settings: {},
		t: { type: Function }
	},
	setup(e) {
		let t = e, n = w("合约"), r = w(U[0]), i = ["leader", "follower"], o = {
			leader: "带单员配置",
			follower: "跟单用户配置"
		}, s = f(() => n.value === "预测" ? r.value : "合约"), c = f(() => t.settings.frontendGroups(n.value, s.value)), l = (e) => [
			"platform/copy-frontend-settings",
			s.value,
			e
		].join("/"), u = w({
			leader: {},
			follower: {}
		}), ee = (e) => c.value.filter((t) => (t.panel ?? (t.title === o.leader ? "leader" : "follower")) === e), y = (e) => ee(e).flatMap((e) => e.fields), b = (e = []) => e.map((e) => ({
			value: e,
			label: t.t(e)
		})), x = w(""), S = w(!1), j = f(() => t.settings.symbolsFor?.(s.value) ?? t.settings.symbols), M = f(() => (u.value.follower.symbols || "").split(",").filter(Boolean)), P = f(() => t.settings.demo?.current(n.value, u.value.follower.fund)), L = f(() => t.settings.demo?.leaderActive(n.value)), R = f(() => t.settings.load("platform/copy-rules/共用", t.settings.businessGroups.flatMap((e) => e.fields)));
		function z() {
			for (let e of i) u.value[e] = t.settings.load(l(e), y(e));
			x.value = "";
		}
		te([s, () => t.settings], z, { immediate: !0 });
		let B = f(() => t.settings.load(l("leader"), y("leader")));
		function V(e, t) {
			let n = B.value;
			return e === "follower" && n.force === "开启" && n["rec_" + t.key] != null && n["rec_" + t.key] !== "";
		}
		function H(e, t) {
			return e === "follower" && t.key === "budget" && u.value.follower.fund === "模拟跟单" ? R.value.trialBudget : V(e, t) ? B.value["rec_" + t.key] : u.value[e][t.key] ?? "";
		}
		function re(e, t) {
			u.value.follower.symbols = (t ? [.../* @__PURE__ */ new Set([...M.value, e])] : M.value.filter((t) => t !== e)).join(",");
		}
		async function ie(e, r = !1) {
			if (!t.settings.save || S.value) return;
			let i = { ...u.value[e] }, o = y(e).filter((e) => !e.when || i[e.when[0]] === e.when[1]);
			for (let t of o) i[t.key] = H(e, t);
			if (x.value = e === "follower" && !i.fund ? "请选择资金方式" : a(o, i), e === "follower" && !x.value && (i.fund ? i.fund === "模拟跟单" && R.value.trialEnabled === "关闭" ? x.value = "模拟跟单设置已关闭新建项目" : i.fund === "真实跟单" && +i.budget < +t.settings.load(l("leader"), y("leader")).minimum ? x.value = "投入金额不能低于带单员设置的最低跟单金额" : i.range === "手动选择" && !M.value.length && (x.value = "请选择跟随交易对") : x.value = "请选择资金方式"), x.value) return;
			let c = n.value, d = s.value;
			S.value = !0;
			try {
				await t.settings.save({ [l(e)]: i }), r && await t.settings.demo?.start(c, d, i), d === s.value && (x.value = "保存成功");
			} catch {
				x.value = "保存失败";
			} finally {
				S.value = !1;
			}
		}
		return (t, a) => (C(), h("section", ce, [
			g("header", le, [g("div", null, [g("h2", null, [_(E(e.t("前端配置演示")), 1), n.value === "预测" ? (C(), h(d, { key: 0 }, [_(" · " + E(e.t(n.value)), 1)], 64)) : m("", !0)]), g("p", null, E(e.t("演示带单员与跟单用户的配置，资金和订单仅用于演示。")), 1)]), v(D(F), {
				"model-value": n.value,
				options: b(["合约", "预测"]),
				"aria-label": e.t("业务"),
				"onUpdate:modelValue": a[0] ||= (e) => n.value = e === "预测" ? "预测" : "合约"
			}, null, 8, [
				"model-value",
				"options",
				"aria-label"
			])]),
			n.value === "预测" ? (C(), p(D(F), {
				key: 0,
				"model-value": r.value,
				options: b(D(U)),
				"aria-label": e.t("预测玩法"),
				"onUpdate:modelValue": a[1] ||= (e) => r.value = String(e)
			}, null, 8, [
				"model-value",
				"options",
				"aria-label"
			])) : m("", !0),
			x.value ? (C(), h("p", ue, E(e.t(x.value)), 1)) : m("", !0),
			g("div", G, [(C(), h(d, null, T(i, (t) => g("section", {
				key: t,
				class: "copy-player-panel"
			}, [
				g("h3", null, E(e.t(o[t])), 1),
				t === "leader" && e.settings.demo ? (C(), h("div", K, [
					g("h4", null, E(e.t("带单状态")), 1),
					g("span", null, E(e.t(L.value ? "带单中" : "已暂停")), 1),
					v(D(k), {
						size: "sm",
						disabled: S.value,
						onClick: a[2] ||= (t) => e.settings.demo.setLeaderActive(n.value, !L.value)
					}, {
						default: O(() => [_(E(e.t(L.value ? "暂停带单" : "恢复带单")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : m("", !0),
				(C(!0), h(d, null, T(ee(t), (n) => (C(), h("div", {
					key: n.title,
					class: "copy-config-section"
				}, [g("h4", null, E(e.t(n.title)), 1), g("div", de, [(C(!0), h(d, null, T(n.fields, (n) => (C(), h(d, { key: n.key }, [!n.when || u.value[t][n.when[0]] === n.when[1] ? (C(), h("div", fe, [
					g("strong", null, E(e.t(n.label)), 1),
					n.kind === "switch" ? (C(), p(ne, {
						key: 0,
						label: e.t(n.label),
						value: H(t, n),
						disabled: S.value || V(t, n) || n.locked || !e.settings.save,
						t: e.t,
						onChange: (e) => u.value[t][n.key] = e
					}, null, 8, [
						"label",
						"value",
						"disabled",
						"t",
						"onChange"
					])) : n.kind === "choice" ? (C(), p(D(I), {
						key: 1,
						"aria-label": e.t(n.label),
						placeholder: n.key === "fund" ? e.t("请选择资金方式") : void 0,
						options: b(n.options),
						"model-value": H(t, n),
						disabled: S.value || V(t, n) || n.locked || !e.settings.save,
						"onUpdate:modelValue": (e) => u.value[t][n.key] = String(e)
					}, null, 8, [
						"aria-label",
						"placeholder",
						"options",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])) : (C(), p(D(N), {
						key: 2,
						"aria-label": e.t(n.label),
						controls: !1,
						min: n.min,
						max: n.max,
						step: n.step,
						"model-value": H(t, n) === "" ? null : Number(H(t, n)),
						disabled: S.value || V(t, n) || n.locked || !e.settings.save || n.key === "budget" && u.value.follower.fund === "模拟跟单",
						"onUpdate:modelValue": (e) => u.value[t][n.key] = String(e ?? "")
					}, null, 8, [
						"aria-label",
						"min",
						"max",
						"step",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					])),
					n.hint ? (C(), h("small", pe, E(e.t(n.hint)), 1)) : m("", !0),
					n.key === "range" && u.value.follower.range === "手动选择" ? (C(!0), h(d, { key: 4 }, T(j.value, (t) => (C(), p(D(A), {
						key: t,
						label: t,
						"model-value": M.value.includes(t),
						disabled: S.value || !e.settings.save,
						"onUpdate:modelValue": (e) => re(t, !!e)
					}, null, 8, [
						"label",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					]))), 128)) : m("", !0)
				])) : m("", !0)], 64))), 128))])]))), 128)),
				g("footer", null, [
					g("small", null, E(e.t("仅保存本页演示配置")), 1),
					v(D(k), {
						disabled: S.value || !e.settings.save,
						onClick: (e) => ie(t)
					}, {
						default: O(() => [_(E(e.t(t === "leader" ? "保存带单员配置" : "保存跟单用户配置")), 1)]),
						_: 2
					}, 1032, ["disabled", "onClick"]),
					t === "follower" && e.settings.demo ? (C(), p(D(k), {
						key: 0,
						variant: "primary",
						disabled: !L.value || !!P.value || S.value || R.value.enabled === "关闭" || !e.settings.save,
						onClick: (e) => ie(t, !0)
					}, {
						default: O(() => [_(E(e.t("确认开始跟单")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : m("", !0)
				])
			])), 64))]),
			e.settings.demo ? (C(), h("section", me, [
				g("h3", null, E(e.t("我的跟单")), 1),
				g("small", null, E(e.t("仅跟随后续新信号")), 1),
				P.value ? (C(), h("p", he, E(e.t(P.value.fund)) + " · " + E(P.value.budget) + " U · " + E(e.t(P.value.product)), 1)) : m("", !0)
			])) : m("", !0)
		]));
	}
}), _e = { class: "copy-config-form" }, q = { class: "copy-config-head" }, ve = {
	key: 0,
	class: "copy-config-actions"
}, ye = { "aria-live": "polite" }, be = {
	key: 0,
	role: "alert"
}, xe = {
	key: 1,
	role: "status"
}, Se = { class: "copy-config-body" }, Ce = {
	key: 0,
	class: "copy-config-section"
}, we = { class: "copy-config-grid" }, J = { class: "copy-grade-scope" }, Y = { class: "copy-config-section" }, Te = { class: "copy-config-section" }, X = "platform/grade/common", Ee = /* @__PURE__ */ y({
	__name: "GradeSettings",
	props: {
		host: {},
		settings: {},
		t: { type: Function }
	},
	setup(e) {
		let t = e, r = ["合约", "预测"], o = w("合约"), s = f(() => t.host === "platform"), l = w({}), u = w({}), y = (e) => "platform/grade/" + e, x = (e) => t.host + "/grade-rates/" + e, S = w(!1), A = w(""), j = w("");
		function M(e) {
			return i.map((t, r) => n("rate" + r, t + "实际分润比例（%）", "", 0, Number(e["cap" + r]), .1));
		}
		function P() {
			let e = {};
			s.value && (e[X] = t.settings.load(X, t.settings.gradeCommonFields));
			for (let n of r) {
				let r = t.settings.load(y(n), t.settings.gradeFields(n));
				e[y(n)] = r, e[x(n)] = t.settings.load(x(n), M(r));
			}
			l.value = e, u.value = Object.fromEntries(Object.entries(e).map(([e, t]) => [e, { ...t }])), j.value = "", A.value = "";
		}
		te(() => [t.settings, t.host], () => {
			o.value = "合约", P();
		}, { immediate: !0 });
		let I = f(() => Object.fromEntries(Object.entries(u.value).filter(([e, t]) => Object.keys(t).some((n) => t[n] !== l.value[e][n])))), R = f(() => Object.keys(I.value).length > 0), z = f(() => Object.fromEntries([...t.settings.gradeFields(o.value), ...M(u.value[y(o.value)])].map((e) => [e.key, e]))), B = i.map((e, t) => ({
			name: e,
			i: t
		})), V = [
			"volume",
			"equity",
			"count",
			"extra",
			"cap",
			"rate"
		], H = f(() => [
			"等级",
			o.value === "合约" ? "7天成交额（U）" : "7天已结算下注额（U）",
			"用户总权益（U）",
			"或跟单人数",
			"额外名额",
			"平台分润上限（%）",
			"所属实际比例（%）"
		].map((e, n) => ({
			key: ["name", ...V][n],
			title: t.t(e),
			width: n === 0 ? 88 : 145
		}))), ne = f(() => [
			"账户总权益区间（U）",
			"资金档位起点（U）",
			"基础跟单名额"
		].map((e, n) => ({
			key: [
				"range",
				"start",
				"seats"
			][n],
			title: t.t(e)
		})));
		function U(e, n, r = !1) {
			let i = u.value[e][n.key];
			return {
				modelValue: i?.trim() ? Number(i) : null,
				min: n.min,
				max: n.max,
				step: n.step,
				controls: !1,
				disabled: r || !!n.locked || !t.settings.save || S.value,
				"aria-label": t.t(n.label)
			};
		}
		async function re() {
			if (!(S.value || !t.settings.save || !R.value)) {
				j.value = "", A.value = "", I.value[X] && (j.value = a(t.settings.gradeCommonFields, u.value[X]));
				for (let e of r) {
					if (j.value || !(I.value[y(e)] || I.value[x(e)])) continue;
					let n = u.value[y(e)], r = I.value[y(e)] && (a(t.settings.gradeFields(e), n) || c(n)) || a(M(n), u.value[x(e)]);
					r && (o.value = e, j.value = r);
				}
				if (!j.value) {
					S.value = !0;
					try {
						let e = Object.fromEntries(Object.entries(I.value).map(([e, t]) => [e, { ...t }]));
						await t.settings.save(e), Object.assign(l.value, e), A.value = "保存成功";
					} catch {
						j.value = "保存失败";
					} finally {
						S.value = !1;
					}
				}
			}
		}
		return (t, n) => (C(), h("section", _e, [
			g("header", q, [g("div", null, [g("h2", null, E(e.t("带单员等级")), 1), g("p", null, E(e.t(s.value ? "降级与资格规则共用；合约、预测分别配置名额和等级条件。" : "合约、预测分别配置名额和等级条件。")), 1)]), e.settings.save ? (C(), h("div", ve, [
				g("small", ye, E(e.t(R.value ? "有未保存的修改" : "没有未保存的修改")), 1),
				v(D(k), {
					size: "sm",
					disabled: S.value,
					onClick: P
				}, {
					default: O(() => [_(E(e.t("重置修改")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				v(D(k), {
					size: "sm",
					variant: "primary",
					disabled: S.value,
					onClick: re
				}, {
					default: O(() => [_(E(e.t("保存当前配置")), 1)]),
					_: 1
				}, 8, ["disabled"])
			])) : m("", !0)]),
			j.value ? (C(), h("p", be, E(e.t(j.value)), 1)) : m("", !0),
			A.value ? (C(), h("p", xe, E(e.t(A.value)), 1)) : m("", !0),
			g("div", Se, [
				s.value ? (C(), h("section", Ce, [g("h3", null, E(e.t("降级与资格规则")), 1), g("div", we, [(C(!0), h(d, null, T(e.settings.gradeCommonFields, (t) => (C(), h("label", { key: t.key }, [_(E(e.t(t.label)), 1), v(D(N), b({ size: "sm" }, { ref_for: !0 }, U(X, t), { "onUpdate:modelValue": (e) => u.value[X][t.key] = String(e ?? "") }), null, 16, ["onUpdate:modelValue"])]))), 128))])])) : m("", !0),
				v(D(F), {
					"aria-label": e.t("业务"),
					"model-value": o.value,
					options: r.map((t) => ({
						value: t,
						label: e.t(t + "配置")
					})),
					"onUpdate:modelValue": n[0] ||= (e) => o.value = e === "预测" ? "预测" : "合约"
				}, null, 8, [
					"aria-label",
					"model-value",
					"options"
				]),
				g("p", J, E(e.t(o.value === "合约" ? "仅影响合约的基础名额、等级条件与奖励" : "仅影响预测的基础名额、等级条件与奖励")), 1),
				g("section", Y, [
					g("h3", null, E(e.t("资金对应基础名额")), 1),
					v(D(L), {
						columns: ne.value,
						data: D(B),
						"row-key": "i"
					}, ee({
						"cell-range": O(({ row: t }) => [t.i === D(B).length - 1 ? (C(), h(d, { key: 0 }, [_(E(e.t("总权益")) + " ≥ " + E(u.value[y(o.value)]["start" + t.i]), 1)], 64)) : (C(), h(d, { key: 1 }, [_(E(u.value[y(o.value)]["start" + t.i]) + " ≤ " + E(e.t("总权益")), 1), t.i + 1 < D(B).length ? (C(), h(d, { key: 0 }, [_(" < " + E(u.value[y(o.value)]["start" + (t.i + 1)]), 1)], 64)) : m("", !0)], 64))]),
						_: 2
					}, [T(["start", "seats"], (e) => ({
						name: `cell-${e}`,
						fn: O(({ row: t }) => [z.value[e + t.i] ? (C(), p(D(N), b({
							key: 0,
							size: "sm"
						}, U(y(o.value), z.value[e + t.i], !s.value || t.i === 0), { "onUpdate:modelValue": (n) => u.value[y(o.value)][e + t.i] = String(n ?? "") }), null, 16, ["onUpdate:modelValue"])) : m("", !0)])
					}))]), 1032, ["columns", "data"]),
					g("small", null, E(e.t("总名额＝本业务基础名额＋本业务等级额外名额。最低资金档名额为0。")), 1)
				]),
				g("section", Te, [
					g("h3", null, E(e.t("等级条件与额外奖励")), 1),
					v(D(L), {
						columns: H.value,
						data: D(B),
						"row-key": "i"
					}, ee({
						"cell-name": O(({ row: t }) => [_(E(e.t(t.name)), 1)]),
						_: 2
					}, [T(V, (e) => ({
						name: `cell-${e}`,
						fn: O(({ row: t }) => [z.value[e + t.i] ? (C(), p(D(N), b({
							key: 0,
							size: "sm"
						}, U(e === "rate" ? x(o.value) : y(o.value), z.value[e + t.i], !s.value && e !== "rate"), { "onUpdate:modelValue": (n) => u.value[e === "rate" ? x(o.value) : y(o.value)][e + t.i] = String(n ?? "") }), null, 16, ["onUpdate:modelValue"])) : m("", !0)])
					}))]), 1032, ["columns", "data"]),
					g("small", null, E(e.t("交易额必须达标；权益与人数满足一项即可，两项都填0表示不要求。模拟数据不计入评定。")), 1)
				])
			])
		]));
	}
}), De = {
	key: 0,
	role: "status"
}, Oe = {
	key: 0,
	class: "copy-config-head"
}, ke = { key: 0 }, Ae = { key: 1 }, je = {
	key: 0,
	class: "copy-config-actions"
}, Me = { "aria-live": "polite" }, Ne = {
	key: 1,
	role: "status",
	class: "notice"
}, Pe = {
	key: 2,
	role: "alert",
	class: "error"
}, Fe = {
	key: 3,
	class: "copy-config-body"
}, Ie = { key: 0 }, Le = { class: "copy-config-grid" }, Re = { key: 0 }, ze = { key: 3 }, Be = { key: 1 }, Ve = {
	key: 0,
	class: "copy-config-section"
}, He = { class: "copy-pair" }, Ue = ["src"], We = { key: 1 }, Ge = { class: "copy-tag-help" }, Ke = {
	key: 0,
	class: "mm-copy-settings-editor"
}, qe = { key: 0 }, Je = {
	key: 1,
	role: "alert",
	class: "error"
}, Ye = {
	key: 3,
	class: "mm-copy-settings-fields"
}, Xe = { key: 3 }, Ze = { key: 4 }, Qe = {
	key: 0,
	class: "copy-coin-periods"
}, $e = {
	key: 0,
	class: "copy-coin-footer"
}, et = {
	key: 1,
	class: "copy-coin-footer"
}, tt = /* @__PURE__ */ y({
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
	setup(e, { emit: n }) {
		let { locale: i } = t(), c = (e) => i.value === "en-US" ? V(e) : e, y = e, b = n, F = f(() => y.data.settings), z = (e, t) => F.value.load(e, t), B = w(!1), H = f(() => u[y.page] ?? y.page), ae = f(() => y.authorized && s(y.host, H.value)), W = w("合约"), ce = w("全部玩法"), le = w(""), ue = w("全部状态"), G = w(""), K = w(""), de = f(() => ["copy-display", "copy-products"].includes(H.value)), fe = f(() => H.value === "copy-frontend-settings"), pe = w({}), me = f(() => Object.keys(Y.value).some((e) => Y.value[e] !== pe.value[e])), he = w(!1), _e = w({}), q = w(1), ve = w(20), ye = f(() => [
			{
				key: "business",
				type: "segmented",
				label: c("业务"),
				width: 108,
				defaultValue: "合约",
				options: bt(["合约", "预测"])
			},
			...H.value === "copy-products" && W.value === "预测" ? [{
				key: "game",
				type: "select",
				label: c("预测玩法"),
				width: 128,
				clearable: !1,
				defaultValue: "全部玩法",
				options: bt(["全部玩法", ...U])
			}] : [],
			{
				key: "keyword",
				type: "keyword",
				label: c(H.value === "copy-products" ? "搜索币种" : "搜索标签名称"),
				width: 165
			},
			{
				key: "status",
				type: y.host === "platform" && H.value === "copy-products" ? "segmented" : "select",
				label: c(H.value === "copy-products" ? "跟单状态" : "标签开关"),
				width: 165,
				clearable: !1,
				defaultValue: "全部状态",
				options: [{
					value: "全部状态",
					label: c(H.value === "copy-display" ? "全部标签状态" : y.host === "platform" ? "全部" : "全部跟单状态")
				}, ...bt(["开启", "关闭"])]
			}
		]);
		function be(e) {
			_e.value = e, W.value = e.business === "预测" ? "预测" : "合约", ce.value = String(e.game || "全部玩法"), ue.value = String(e.status || "全部状态"), le.value = String(e.keyword || ""), q.value = 1;
		}
		function xe(e) {
			return H.value === "copy-application-settings" ? e.fields.filter((t) => t.when && e.fields.some((e) => e.key === t.when[0] && e.kind === "switch")) : [];
		}
		function Se(e) {
			let t = xe(e);
			return e.fields.filter((e) => !t.some((t) => t === e || t.when[0] === e.key));
		}
		let Ce = f(() => H.value === "copy-rules" ? F.value.businessGroups : H.value === "copy-application-settings" ? F.value.applicationGroups : []), we = f(() => Ce.value.flatMap((e) => e.fields)), J = f(() => [
			y.host,
			H.value,
			"共用"
		].join("/")), Y = w({});
		function Te() {
			pe.value = { ...z(J.value, we.value) }, Y.value = { ...pe.value }, K.value = "";
		}
		function X(e) {
			return !F.value.save || !!e.locked || !!(e.when && Y.value[e.when[0]] !== e.when[1]);
		}
		async function tt() {
			let e = F.value.save;
			if (!ae.value || !e || B.value) return;
			let t = { ...Y.value };
			if (K.value = a(we.value.filter((e) => !X(e)), t), K.value) return;
			let n = J.value;
			B.value = !0;
			try {
				await e({ [n]: t }), n === J.value && (pe.value = t, G.value = "保存成功");
			} catch {
				n === J.value && (K.value = "保存失败");
			} finally {
				B.value = !1;
			}
		}
		let nt = (e) => e.map(([e, t]) => ({
			key: e,
			title: c(t)
		})), rt = (e) => "platform/tag/" + W.value + "/" + e, it = f(() => F.value.tags(W.value).map((e) => {
			let t = z(rt(e.index), F.value.tagFields(e.index)), n = F.value.matches(W.value, e);
			return {
				...e,
				on: t.on,
				priority: t.priority,
				matched: n
			};
		}).filter((e) => (e.name.includes(le.value.trim()) || c(e.name).toLowerCase().includes(le.value.trim().toLowerCase())) && (ue.value === "全部状态" || e.on === ue.value)).sort((e, t) => e.priority - +t.priority)), at = f(() => (W.value === "合约" ? ["合约"] : ce.value === "全部玩法" ? U : [ce.value]).flatMap((e) => (F.value.symbolsFor?.(e) ?? F.value.symbols).map((t) => {
			let n = F.value.coinValues(e, t);
			return {
				id: e + t,
				product: e,
				symbol: t,
				...n,
				on: n.on,
				periodText: re(e) ? Object.keys(n).filter((e) => e.startsWith("period") && n[e] === "开启").map((e) => e.slice(6)).join(" / ") : e === "合约" ? "永续合约" : "原玩法时间窗"
			};
		})).filter((e) => e.symbol.toUpperCase().includes(le.value.trim().toUpperCase()) && (ue.value === "全部状态" || e.on === ue.value))), ot = f(() => nt([
			["symbol", "币种"],
			...W.value === "预测" ? [["product", "预测玩法"]] : [],
			["periodText", "开放周期"],
			...W.value === "合约" ? [["maxLeverage", "最高跟单杠杆"]] : [],
			["maxOrder", W.value === "合约" ? "单笔保证金上限（U）" : "单笔下注上限（U）"],
			["symbolCap", W.value === "合约" ? "单合约保证金上限（U）" : "单币种未开奖上限（U）"],
			["updatedAt", "更新时间"],
			["on", "跟单状态"],
			["action", "操作"]
		]).map((e) => ({
			...e,
			sortable: e.key !== "action",
			width: {
				symbol: 130,
				periodText: 140,
				maxLeverage: 140,
				maxOrder: 175,
				symbolCap: 190,
				updatedAt: 145,
				on: 108,
				action: 56
			}[e.key] ?? 130,
			align: e.key === "action" ? "center" : void 0,
			fixed: e.key === "action" ? "right" : void 0
		}))), st = f(() => nt([
			["name", "标签名称"],
			["period", "统计范围"],
			["rule", "固定判定条件"],
			["matched", "达标人数"],
			["priority", "显示排序"],
			["on", "标签开关"],
			["action", "操作"]
		]).map((e) => ({
			...e,
			width: e.key === "rule" ? 330 : e.key === "action" ? 56 : 125,
			align: e.key === "action" ? "center" : void 0,
			fixed: e.key === "action" ? "right" : void 0
		}))), ct = w({
			key: "",
			order: null
		}), lt = f(() => new Intl.Collator(i.value, { numeric: !0 })), ut = f(() => {
			if (H.value !== "copy-products") return it.value;
			let e = at.value, { key: t, order: n } = ct.value;
			return n ? [...e].sort((e, r) => lt.value.compare(String(e[t] ?? ""), String(r[t] ?? "")) * (n === "asc" ? 1 : -1)) : e;
		});
		function dt(e) {
			ct.value = e, q.value = 1;
		}
		let ft = f(() => ut.value.slice((q.value - 1) * ve.value, q.value * ve.value));
		async function pt(e, t, n) {
			let r = F.value.save;
			if (!r || B.value || F.value.coinFields(e, t).find((e) => e.key === "on")?.locked) return;
			let i = ie(y.host, e, t), a = {
				...F.value.coinValues(e, t),
				on: n
			};
			if (K.value = se(a, e, ht(e, t)), !K.value) {
				B.value = !0;
				try {
					await r({ [i]: {
						...z(i, []),
						on: n
					} });
				} catch {
					K.value = "保存失败";
				} finally {
					B.value = !1;
				}
			}
		}
		let Z = w(), Q = w({}), $ = w("");
		function mt(e, t) {
			!ae.value || !F.value.save && e.kind !== "matched" || (Q.value = t ? { ...t } : z(e.scope, e.fields), $.value = "", Z.value = e, G.value = "");
		}
		function ht(e, t) {
			return re(e) ? F.value.coinFields(e, t).filter((e) => e.key.startsWith("period")) : [];
		}
		function gt(e, t) {
			let n = e === "合约" ? "只设置该合约的新增限制" : e === "预测网格" ? "沿用原格子的价格区间和时间窗" : "只设置当前游戏、当前币种的新增限制";
			mt({
				kind: "coin",
				title: t.replace("/", "") + " · " + e + "带单规则",
				scope: ie(y.host, e, t),
				fields: oe(e, F.value.coinFields(e, t)),
				periodFields: ht(e, t),
				product: e,
				symbol: t,
				hint: n
			}, F.value.coinValues(e, t));
		}
		async function _t() {
			let e = F.value.save, t = Z.value;
			if (!t || !e || B.value || !ae.value || t.kind === "matched") return;
			let n = { ...Q.value }, r = [...t.fields, ...t.periodFields ?? []], i = t.kind === "coin" && t.product === "合约" && !n.symbolCap?.trim();
			if ($.value = a(r.filter((e) => !(i && e.key === "symbolCap")), n), $.value || (t.kind === "coin" && ($.value = se(n, t.product, t.periodFields)), $.value)) return;
			let o = { [t.scope]: {
				...z(t.scope, []),
				...Object.fromEntries(r.map((e) => [e.key, e.locked ? e.initial : n[e.key] ?? ""]))
			} };
			B.value = !0;
			try {
				await e(o), Z.value === t && (Z.value = void 0, G.value = "保存成功");
			} catch {
				Z.value === t && ($.value = "保存失败");
			} finally {
				B.value = !1;
			}
		}
		function vt(e, t = !1) {
			let n = it.value.find((t) => t.index === e);
			!n || y.host !== "platform" || mt({
				kind: t ? "matched" : "tag",
				title: n.name + (t ? " · 达标带单员" : " · 编辑标签"),
				scope: rt(e),
				fields: F.value.tagFields(e).map((e) => e.key === "on" ? {
					...e,
					label: "标签开关",
					hint: "关闭后不授予该标签，不影响交易和带单资格。"
				} : {
					...e,
					label: "显示排序",
					hint: "数值越小越靠前，范围0至999。"
				}),
				index: e,
				hint: t ? n.rule : W.value
			});
		}
		let yt = f(() => it.value.find((e) => e.index === Z.value?.index)?.matched ?? []);
		te(() => [y.host, H.value], () => {
			he.value = !1, be({}), G.value = "", K.value = "";
		}), te([
			J,
			W,
			F,
			() => y.authorized
		], () => {
			Te(), G.value = "", Z.value = void 0;
		}, { immediate: !0 }), S(() => {
			Z.value = void 0;
		});
		function bt(e = []) {
			return e.map((e) => ({
				value: e,
				label: c(e)
			}));
		}
		function xt(e) {
			return e?.trim() ? Number(e) : null;
		}
		return (t, n) => ae.value ? fe.value ? (C(), p(ge, {
			key: 1,
			settings: F.value,
			t: c
		}, null, 8, ["settings"])) : H.value === "copy-grade-settings" ? (C(), p(Ee, {
			key: 2,
			settings: F.value,
			host: e.host,
			t: c
		}, null, 8, ["settings", "host"])) : (C(), h("section", {
			key: 3,
			class: x(["mm-copy-settings", {
				"copy-config-form": !de.value,
				"copy-config-platform": e.host === "platform"
			}])
		}, [
			de.value ? m("", !0) : (C(), h("header", Oe, [g("div", null, [g("h2", null, E(c(D(l)[H.value])), 1), H.value === "copy-application-settings" ? (C(), h("p", ke, E(c("申请与审核、重新申请共用；合约和预测分别设置申请条件。")), 1)) : H.value === "copy-rules" ? (C(), h("p", Ae, E(c("管理总开关、真实跟单名额及模拟项目；修改后统一保存。")), 1)) : m("", !0)]), F.value.save ? (C(), h("div", je, [
				g("small", Me, E(c(me.value ? "有未保存的修改" : "没有未保存的修改")), 1),
				v(D(k), {
					size: "sm",
					disabled: B.value,
					onClick: n[0] ||= (e) => {
						Te(), G.value = "";
					}
				}, {
					default: O(() => [_(E(c("重置修改")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				v(D(k), {
					size: "sm",
					variant: "primary",
					disabled: B.value,
					onClick: tt
				}, {
					default: O(() => [_(E(c("保存当前配置")), 1)]),
					_: 1
				}, 8, ["disabled"])
			])) : m("", !0)])),
			G.value ? (C(), h("p", Ne, E(c(G.value)), 1)) : m("", !0),
			K.value ? (C(), h("p", Pe, E(c(K.value)), 1)) : m("", !0),
			de.value ? (C(), p(D(P), {
				"keep-empty-header": "",
				class: "copy-full-list",
				"fill-height": "",
				key: H.value,
				"aria-label": c(D(l)[H.value]),
				columns: H.value === "copy-products" ? ot.value : st.value,
				data: ft.value,
				sort: ct.value,
				onSortChange: dt,
				"row-key": H.value === "copy-products" ? "id" : "index",
				total: ut.value.length,
				"query-fields": ye.value,
				filters: _e.value,
				"onUpdate:filters": be,
				onQuery: be,
				onReset: be,
				"columns-configurable": !1,
				"filter-drawer": !1,
				refreshable: !!e.data.refreshPage,
				onRefresh: n[2] ||= (t) => e.data.refreshPage?.(H.value),
				"auto-refreshable": !1,
				"current-page": q.value,
				"onUpdate:currentPage": n[3] ||= (e) => q.value = e,
				"page-size": ve.value,
				"onUpdate:pageSize": n[4] ||= (e) => ve.value = e,
				"empty-text": c(H.value === "copy-products" ? "没有符合筛选条件的币种" : "没有符合筛选条件的标签")
			}, ee({
				"cell-symbol": O(({ row: e }) => [g("div", He, [
					e.iconUrl ? (C(), h("img", {
						key: 0,
						src: e.iconUrl,
						alt: ""
					}, null, 8, Ue)) : m("", !0),
					g("strong", null, E(String(e.symbol).split("/")[0]), 1),
					String(e.symbol).includes("/") ? (C(), h("small", We, "/" + E(String(e.symbol).split("/")[1]), 1)) : m("", !0)
				])]),
				"cell-maxLeverage": O(({ value: e }) => [_(E(e ? e + "x" : "—"), 1)]),
				"cell-maxOrder": O(({ value: e }) => [_(E(Number(e).toLocaleString(D(i))), 1)]),
				"cell-symbolCap": O(({ value: e }) => [_(E(e ? Number(e).toLocaleString(D(i)) : c("未额外限制")), 1)]),
				"cell-name": O(({ value: e }) => [v(D(R), { type: "info" }, {
					default: O(() => [_(E(c(String(e))), 1)]),
					_: 2
				}, 1024)]),
				"cell-updatedAt": O(({ value: e }) => [_(E(e || "—"), 1)]),
				"cell-on": O(({ row: e }) => [H.value === "copy-products" ? (C(), p(ne, {
					key: 0,
					t: c,
					value: e.on,
					label: e.symbol + " " + c("跟单状态"),
					disabled: B.value || !F.value.save || F.value.coinFields(e.product, e.symbol).find((e) => e.key === "on")?.locked,
					onChange: (t) => pt(e.product, e.symbol, t)
				}, null, 8, [
					"value",
					"label",
					"disabled",
					"onChange"
				])) : (C(), p(D(R), {
					key: 1,
					type: e.on === "开启" ? "success" : "default"
				}, {
					default: O(() => [_(E(c(e.on)), 1)]),
					_: 2
				}, 1032, ["type"]))]),
				"cell-matched": O(({ row: e }) => [v(D(k), {
					variant: "text",
					size: "sm",
					onClick: (t) => vt(e.index, !0)
				}, {
					default: O(() => [_(E(e.matched.length) + E(D(i) === "en-US" ? "" : " 人"), 1)]),
					_: 2
				}, 1032, ["onClick"])]),
				"cell-action": O(({ row: e }) => [v(D(k), {
					size: "sm",
					"icon-only": "",
					title: c(H.value === "copy-products" ? "配置" : "编辑标签"),
					"aria-label": c(H.value === "copy-products" ? "配置" : "编辑标签") + " " + (e.symbol || e.name),
					disabled: !F.value.save,
					onClick: (t) => H.value === "copy-products" ? gt(e.product, e.symbol) : vt(e.index)
				}, {
					icon: O(() => [v(D(M), {
						name: "square-pen",
						size: 15
					})]),
					_: 1
				}, 8, [
					"title",
					"aria-label",
					"disabled",
					"onClick"
				])]),
				_: 2
			}, [T([
				"product",
				"periodText",
				"period",
				"rule"
			], (e) => ({
				name: `cell-${e}`,
				fn: O(({ value: e }) => [_(E(c(String(e))), 1)])
			})), H.value === "copy-display" ? {
				name: "toolbar-actions",
				fn: O(() => [v(D(k), {
					size: "sm",
					onClick: n[1] ||= (e) => he.value = !0
				}, {
					default: O(() => [_(E(c("说明")), 1)]),
					_: 1
				})]),
				key: "0"
			} : void 0]), 1032, [
				"aria-label",
				"columns",
				"data",
				"sort",
				"row-key",
				"total",
				"query-fields",
				"filters",
				"refreshable",
				"current-page",
				"page-size",
				"empty-text"
			])) : (C(), h("div", Fe, [(C(!0), h(d, null, T(Ce.value, (e) => (C(), h("section", {
				key: e.title,
				class: "copy-config-section"
			}, [
				g("h3", null, E(c(e.title.replace("（共用）", ""))), 1),
				e.hint ? (C(), h("p", Ie, E(c(e.hint)), 1)) : m("", !0),
				g("div", Le, [(C(!0), h(d, null, T(xe(e), (t) => (C(), h("div", {
					key: t.key,
					class: "copy-condition"
				}, [
					v(D(A), {
						label: c(t.key.endsWith("days") ? "注册天数" : "累计已结束交易笔数"),
						"model-value": Y.value[t.when[0]] === "开启",
						disabled: !F.value.save || B.value,
						"onUpdate:modelValue": (e) => Y.value[t.when[0]] = e ? "开启" : "关闭"
					}, null, 8, [
						"label",
						"model-value",
						"disabled",
						"onUpdate:modelValue"
					]),
					g("span", null, E(c("至少")), 1),
					v(D(N), {
						size: "sm",
						controls: !1,
						"model-value": xt(Y.value[t.key]),
						disabled: B.value || X(t),
						min: t.min,
						max: t.max,
						step: t.step,
						"aria-label": c(e.title) + " " + c(t.label),
						"onUpdate:modelValue": (e) => Y.value[t.key] = String(e ?? "")
					}, null, 8, [
						"model-value",
						"disabled",
						"min",
						"max",
						"step",
						"aria-label",
						"onUpdate:modelValue"
					]),
					g("span", null, E(c(t.key.endsWith("days") ? "天" : "笔")), 1)
				]))), 128)), (C(!0), h(d, null, T(Se(e), (t) => (C(), h("div", {
					key: t.key,
					class: x(["copy-config-field", {
						"switch-line": t.kind === "switch",
						"single-number": t.key === "reapply"
					}])
				}, [
					g("div", null, [g("strong", null, E(c(t.label)), 1), t.hint && t.kind === "switch" ? (C(), h("small", Re, E(c(t.hint)), 1)) : m("", !0)]),
					t.kind === "switch" ? (C(), p(ne, {
						key: 0,
						label: c(t.label),
						t: c,
						value: Y.value[t.key],
						disabled: B.value || X(t),
						onChange: (e) => Y.value[t.key] = e
					}, null, 8, [
						"label",
						"value",
						"disabled",
						"onChange"
					])) : t.kind === "choice" ? (C(), p(D(I), {
						key: 1,
						"model-value": Y.value[t.key],
						options: bt(t.options),
						disabled: B.value || X(t),
						"aria-label": c(e.title) + " " + c(t.label),
						"onUpdate:modelValue": (e) => Y.value[t.key] = String(e)
					}, null, 8, [
						"model-value",
						"options",
						"disabled",
						"aria-label",
						"onUpdate:modelValue"
					])) : (C(), p(D(N), {
						key: 2,
						size: "sm",
						controls: !1,
						"model-value": xt(Y.value[t.key]),
						disabled: B.value || X(t),
						min: t.min,
						max: t.max,
						step: t.step,
						"aria-label": c(e.title) + " " + c(t.label),
						"onUpdate:modelValue": (e) => Y.value[t.key] = String(e ?? "")
					}, null, 8, [
						"model-value",
						"disabled",
						"min",
						"max",
						"step",
						"aria-label",
						"onUpdate:modelValue"
					])),
					t.hint && t.kind !== "switch" ? (C(), h("small", ze, E(c(t.hint)), 1)) : m("", !0)
				], 2))), 128))]),
				xe(e).length ? (C(), h("small", Be, E(c("勾选后检查该条件，未勾选不检查。")), 1)) : m("", !0)
			]))), 128)), H.value === "copy-rules" ? (C(), h("section", Ve, [g("h3", null, E(c("固定规则说明")), 1), (C(!0), h(d, null, T(D(o), ([e, t]) => (C(), h("details", { key: e }, [g("summary", null, E(c(e)), 1), g("p", null, E(c(t)), 1)]))), 128))])) : m("", !0)])),
			H.value === "copy-display" ? (C(), p(D(j), {
				key: 5,
				modelValue: he.value,
				"onUpdate:modelValue": n[5] ||= (e) => he.value = e,
				title: c("标签判定说明"),
				width: 620
			}, {
				default: O(() => [g("dl", Ge, [(C(!0), h(d, null, T(D(r), ([e, t]) => (C(), h(d, { key: e }, [g("dt", null, E(c(e)), 1), g("dd", null, E(c(t)), 1)], 64))), 128))])]),
				_: 1
			}, 8, ["modelValue", "title"])) : m("", !0),
			v(D(j), {
				"overlay-class": Z.value?.kind === "coin" ? "copy-coin-overlay" : void 0,
				"panel-class": Z.value?.kind === "coin" ? "copy-coin-dialog" : void 0,
				subtitle: Z.value && Z.value.kind !== "matched" && Z.value.hint ? c(Z.value.hint) : void 0,
				"model-value": !!Z.value,
				title: Z.value && c(Z.value.title),
				width: 620,
				"onUpdate:modelValue": n[8] ||= (e) => !e && (Z.value = void 0)
			}, {
				footer: O(() => [
					Z.value?.kind === "coin" ? (C(), h("small", $e, E(c(Z.value.product === "合约" ? "仅影响新增交易，已有仓位继续处理。" : "超限跳过本笔，不缩小金额；已有订单继续开奖。")), 1)) : m("", !0),
					Z.value?.kind === "tag" ? (C(), h("small", et, E(c("仅调整当前业务标签的排序和开关，判定条件固定")), 1)) : m("", !0),
					v(D(k), {
						disabled: B.value,
						onClick: n[7] ||= (e) => Z.value = void 0
					}, {
						default: O(() => [_(E(Z.value?.kind === "matched" ? c("关闭") : c("取消")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					Z.value?.kind === "matched" ? m("", !0) : (C(), p(D(k), {
						key: 2,
						variant: "primary",
						disabled: B.value,
						onClick: _t
					}, {
						default: O(() => [_(E(c(Z.value?.kind === "coin" ? "保存配置" : "保存")), 1)]),
						_: 1
					}, 8, ["disabled"]))
				]),
				default: O(() => [Z.value ? (C(), h("div", Ke, [
					Z.value.hint && Z.value.kind === "matched" ? (C(), h("p", qe, E(c(Z.value.hint)), 1)) : m("", !0),
					$.value ? (C(), h("p", Je, E(c($.value)), 1)) : m("", !0),
					Z.value.kind === "matched" ? (C(), p(D(L), {
						key: 2,
						columns: nt([
							["uid", "UID"],
							["nickname", "带单员"],
							["ownerType", "归属类型"],
							["owner", "归属名称"],
							["evidence", "达标依据"],
							["action", "操作"]
						]),
						data: yt.value,
						"empty-text": c("当前没有达标带单员")
					}, {
						"cell-evidence": O(({ value: e }) => [_(E(c(String(e))), 1)]),
						"cell-action": O(({ row: e }) => [v(D(k), {
							variant: "text",
							size: "sm",
							onClick: (t) => {
								Z.value = void 0, b("navigate", "copy-leaders", e.id);
							}
						}, {
							default: O(() => [_(E(c("查看带单员")), 1)]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					}, 8, [
						"columns",
						"data",
						"empty-text"
					])) : (C(), h("div", Ye, [(C(!0), h(d, null, T(Z.value.fields, (e) => (C(), h("div", {
						key: e.key,
						class: "mm-copy-settings-field"
					}, [
						g("span", null, E(c(e.label)), 1),
						e.key === "on" ? (C(), p(D(I), {
							key: 0,
							"model-value": Q.value.on,
							options: bt(["开启", "关闭"]),
							disabled: B.value || e.locked,
							"aria-label": c(e.label),
							"onUpdate:modelValue": n[6] ||= (e) => Q.value.on = String(e)
						}, null, 8, [
							"model-value",
							"options",
							"disabled",
							"aria-label"
						])) : e.kind === "switch" ? (C(), p(ne, {
							key: 1,
							value: Q.value[e.key],
							t: c,
							disabled: e.locked,
							label: c(e.label),
							onChange: (t) => Q.value[e.key] = t
						}, null, 8, [
							"value",
							"disabled",
							"label",
							"onChange"
						])) : (C(), p(D(N), {
							key: 2,
							controls: !1,
							disabled: B.value || e.locked,
							placeholder: Z.value.product === "合约" && e.key === "symbolCap" ? c("不额外限制") : void 0,
							"model-value": xt(Q.value[e.key]),
							"onUpdate:modelValue": (t) => Q.value[e.key] = String(t ?? ""),
							min: e.min,
							max: e.max,
							step: e.step,
							"aria-label": c(e.label)
						}, null, 8, [
							"disabled",
							"placeholder",
							"model-value",
							"onUpdate:modelValue",
							"min",
							"max",
							"step",
							"aria-label"
						])),
						e.hint ? (C(), h("small", Xe, E(c(e.hint)), 1)) : e.kind === "number" ? (C(), h("small", Ze, E(c("允许范围")) + " " + E(e.min) + " – " + E(e.max), 1)) : m("", !0)
					]))), 128)), Z.value.periodFields?.length ? (C(), h("fieldset", Qe, [
						g("legend", null, E(c("可跟单周期")), 1),
						(C(!0), h(d, null, T(Z.value.periodFields, (e) => (C(), p(D(A), {
							key: e.key,
							"model-value": Q.value[e.key] === "开启",
							disabled: B.value || e.locked,
							"onUpdate:modelValue": (t) => Q.value[e.key] = t ? "开启" : "关闭"
						}, {
							default: O(() => [_(E(c(e.key.slice(6))), 1)]),
							_: 2
						}, 1032, [
							"model-value",
							"disabled",
							"onUpdate:modelValue"
						]))), 128)),
						g("small", null, E(c("只选择原玩法已有的周期，至少保留一个。")), 1)
					])) : m("", !0)]))
				])) : m("", !0)]),
				_: 1
			}, 8, [
				"overlay-class",
				"panel-class",
				"subtitle",
				"model-value",
				"title"
			])
		], 2)) : (C(), h("p", De, E(c("当前身份没有此配置页的访问权限。")), 1));
	}
});
//#endregion
export { tt as default };

//# sourceMappingURL=SettingsPreview-Hob0iwez.js.map