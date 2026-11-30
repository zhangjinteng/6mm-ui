const labels: Record<string, string> = {
  '业务':'Business','筛选状态':'Filter by status','业务设置':'Business settings','申请设置':'Application settings','带单员等级':'Lead trader grades','带单标签':'Lead trader tags','币种配置':'Trading symbols','前端配置演示':'Player configuration preview',
  '管理全平台跟单开关、真实执行名额及模拟项目。':'Manage the platform switch, live seats and simulated projects.',
  '申请入口和审核方式共用，合约、预测分别检查准入条件。':'Applications share a review process. Futures and prediction use separate eligibility criteria.',
  '按业务制定资金档位、等级条件及分润上限。':'Set funding tiers, grade criteria and profit-sharing ceilings for each business.',
  '查看平台等级规则，在授权上限内配置本级实际分润比例。':'Review platform grades and set rates for your own account within its permitted ceilings.',
  '设置原产品已开放币种的跟单限制。':'Configure copy limits for instruments available in the underlying product.',
  '仅展示当前主体已获授权的币种，参数受平台范围约束。':'This list contains instruments authorized for this account. Platform limits apply.',
  '按业务管理固定标签的启用状态、展示顺序，查看达标带单员。':'Manage visibility and order of predefined tags and view qualifying lead traders.',
  '模拟带单员推荐参数与用户跟单设置，使用交易前资产试算单笔金额。':'Try lead trader recommendations and follower preferences using pre-trade balances.',
  '当前身份没有此配置页的访问权限。':'This account cannot access this settings page.','取消修改':'Discard changes','保存当前配置':'Save settings',
  '已取消未保存的修改':'Changes discarded.','已保存当前预览配置':'Preview settings saved.',
  '全部玩法':'All games','全部状态':'All statuses','搜索币种':'Search symbols','搜索标签名称':'Search tags','重置筛选':'Reset filters',
  '业务总控':'Business control','真实跟单限制':'Live copy limits','模拟跟单设置':'Simulation settings','跟单总开关':'Enable copy trading',
  '关闭后暂停真实和模拟的新开仓、加仓与下注，已有交易、退出和结算继续处理。':'Switching off pauses new positions, increases and bets in live and simulated copies. Existing trades, exits and settlement continue.',
  '每位用户最多同时执行的带单员数':'Maximum active lead traders per user','同一所属范围内按带单员去重，调低上限只限制新增。':'Count distinct lead traders within the same account scope. A lower limit applies to new copies.',
  '连续资金不足（天）':'Insufficient funding (consecutive days)','达到期限且无未完成交易或划转，可释放名额并转为待恢复。':'Seats can be released after the period elapses and outstanding trades and transfers clear.',
  '允许新建模拟项目':'Allow new simulations','每个项目的初始模拟资金（U）':'Starting virtual balance per project (U)','每位用户同时模拟项目数':'Concurrent simulations per user',
  '固定规则说明':'Fixed business rules','预测资金与分润':'Prediction funding and profit sharing','每日分润结算':'Daily profit sharing','智能比例':'Smart ratio','退出与名额':'Exits and seats',
  '涨跌、自选和网格共用一笔预测订阅及资金，三个玩法的已入账净盈亏合并核算。合约独立核算。':'Direction, target and grid share one prediction subscription and balance. Posted net results are combined across those games. Futures has separate accounting.',
  '每日服务器时间 00:00 对已入账净盈利先补亏，再对超过已确认盈利基准的部分计提。未平仓或待开奖订单留待其结果入账。日批锁定零点有效等级及实际比例，足额预留并确认账单后推进基准。':'At 00:00 server time, posted net profit first recovers losses. Only gains above the confirmed profit basis are shared. Open positions and unsettled bets enter a later batch when posted. The midnight grade and rate are locked, and the basis advances after full reservation and bill confirmation.',
  '跟单金额＝带单员本笔金额 × 用户交易前可计入权益 ÷ 带单员交易前可计入权益。合约使用交易前最新权益，预测使用交易前总资产，扣除不可交易的应付分润预留。':'Copy amount = lead order amount × eligible follower equity ÷ eligible lead trader equity. Use pre-trade equity for futures and pre-trade total assets for prediction, after profit-sharing reserves.',
  '用户取消后先停止新增，原占名额保留至退出完成。待恢复订阅退出时无需重新占位。整体止损暂停新增并处理旧交易，保留订阅与补亏基准。':'Cancellation stops new orders. An occupied seat is released when exit completes. A subscription awaiting recovery exits without taking a seat. Overall stop loss pauses new orders and retains the subscription and loss basis.',
  '申请与审核（共用）':'Application and review (shared)','接受申请':'Accept applications','同时控制合约、预测的新申请。':'Controls new applications for both businesses.',
  '人工审核':'Manual review','关闭时条件达标自动通过，开启后转人工审核。':'Eligible applicants are approved automatically unless manual review is enabled.',
  '合约申请条件':'Futures eligibility','预测申请条件':'Prediction eligibility','检查注册天数':'Check account age','注册天数至少（天）':'Minimum account age (days)',
  '检查累计已结束交易笔数':'Check completed trades','累计已结束交易至少（笔）':'Minimum completed trades','仅统计已结束实盘仓位。':'Counts closed live positions.',
  '合并统计三个预测玩法已结算的真实订单。':'Counts settled live orders across the three prediction games.','重新申请（共用）':'Reapplication (shared)','被拒后再次申请间隔（天）':'Reapplication cooldown after rejection (days)',
  '合约':'Futures','预测':'Prediction','涨跌预测':'Direction','自选预测':'Target','预测网格':'Grid','开启':'On','关闭':'Off','降级与资格规则':'Downgrades and qualification',
  '连续不达标天数':'Consecutive days below criteria','连续未带单天数':'Inactive days','填写 0 表示关闭自动取消资格。':'Set to zero to disable automatic disqualification.',
  '资金对应基础名额':'Base seats by funding tier','总名额等于资金档基础名额加本业务等级额外名额。':'Total seats equal base seats plus the grade bonus for this business.',
  '等级条件与额外奖励':'Grade criteria and benefits','近7天交易额须达标，用户总权益与跟单人数满足一项即可。':'The seven-day volume threshold is required. Meet either the follower equity or follower count threshold.',
  '资金档位起点（U）':'Starting equity (U)','基础跟单名额':'Base seats','等级':'Grade','7天成交额（U）':'7D volume (U)','7天已结算下注额（U）':'7D settled stake (U)','用户总权益（U）':'Follower equity (U)','或跟单人数':'Or followers','额外名额':'Bonus seats','平台分润上限（%）':'Platform ceiling (%)','所属实际比例（%）':'Actual rate (%)','操作':'Actions',
  '编辑规则':'Edit rules','编辑档位':'Edit tier','编辑等级':'Edit grade','编辑实际比例':'Edit rate','固定':'Fixed','青铜':'Bronze','白银':'Silver','黄金':'Gold','铂金':'Platinum','黑金':'Black Gold','传奇':'Legend',
  '币种':'Symbol','玩法':'Product','开放周期':'Enabled periods','最高跟单杠杆':'Max leverage','跟单状态':'Copy status','允许新增跟单':'Allow new copies','配置':'Configure','取消':'Cancel','保存':'Save','关闭面板':'Close','允许范围':'Allowed range',
  '永续合约':'Perpetual','原玩法时间窗':'Game window','30秒':'30s','1分钟':'1m','3分钟':'3m','5分钟':'5m','逐周期参数':'Period limits','使用已保存的币种范围配置周期。':'Use saved instrument limits to set each period.',
  '跟单参数只能收紧原产品及上级已开放的范围。已有仓位、开奖与结算继续处理。':'Limits must stay within the underlying product and parent scope. Existing positions, results and settlement continue.',
  '周期参数只影响本币种、本玩法的该周期。':'Changes apply to this symbol, game and period.',
  '最低跟单杠杆（倍）':'Minimum leverage (×)','最高跟单杠杆（倍）':'Maximum leverage (×)','单笔最小保证金（U）':'Minimum order margin (U)','单笔保证金上限（U）':'Maximum order margin (U)','单合约保证金上限（U）':'Instrument margin cap (U)','每日开仓保证金上限（U）':'Daily opening margin cap (U)','默认开仓滑点（%）':'Opening slippage (%)',
  '单笔最小下注（U）':'Minimum stake (U)','单笔下注上限（U）':'Maximum stake (U)','单币种未开奖上限（U）':'Pending stake cap (U)','每日下注上限（U）':'Daily stake cap (U)','每日亏损上限（U）':'Daily loss limit (U)','单场下注上限（U）':'Round stake cap (U)','周期单笔最小额（U）':'Period minimum (U)','周期单笔最大额（U）':'Period maximum (U)','最低赔率（含本金）':'Minimum odds (including stake)',
  '最低资金档固定为零，后续档位依次增加。':'The first tier starts at zero. Later thresholds must increase.','实际比例按业务等级使用，不能超过平台分润上限。':'Actual rates apply by business and grade, up to the platform ceiling.',
  '标签名称':'Tag','类型':'Type','统计周期':'Window','固定判定条件':'Criteria','排序':'Priority','状态':'Status','达标人数':'Qualifiers','编辑':'Edit','标签状态':'Tag enabled','展示顺序':'Display priority','带单员':'Lead trader','归属':'Owner','达标依据':'Evidence','查看':'View','当前没有达标带单员':'No qualifying lead traders.',
  '没有符合筛选条件的标签':'No matching tags.','没有符合筛选条件的币种':'No matching symbols.','基础标签':'Identity','交易标签':'Trading','当前':'Current','近7天':'Last 7 days','近30天':'Last 30 days','累计':'All time','最近3个完整自然周':'Last 3 complete weeks',
  '合约带单':'Futures lead trader','预测带单':'Prediction lead trader','新晋带单':'New lead trader','入驻满30天':'30-day member','首笔完成':'First trade','近期交易':'Recently active','活跃带单':'Active lead trader','持续盈利':'Consistent profit','高收益表现':'High return','低回撤表现':'Low drawdown','高胜率表现':'High win rate','盈利表现':'Profitable','跟单获利':'Profitable followers','人气带单':'Popular lead trader','达标带单员':'Qualifying lead traders','标签配置':'Tag settings',
  '带单员配置':'Lead trader configuration','设置新订阅的接收条件与推荐参数。':'Set admission requirements and recommendations for new subscriptions.',
  '跟单用户配置':'Follower configuration','根据资金方式、投入和交易前资产试算下一笔跟单。':'Preview the next order using the funding mode, budget and pre-trade assets.',
  '单笔试算':'Order inputs','最低跟单金额（U）':'Minimum allocation (U)','强制同步推荐参数':'Enforce recommendations','资金方式':'Funding mode','真实跟单':'Live copy','模拟跟单':'Simulation','投入金额（U）':'Allocation (U)','预测玩法':'Prediction game','跟单方式':'Sizing mode','按比例跟单':'Fixed multiple','固定金额':'Fixed amount','跟单倍数':'Copy multiple','每笔固定金额（U）':'Fixed amount per order (U)','整体止损比例（%）':'Overall stop loss (%)',
  '带单员本笔金额（U）':'Lead order amount (U)','带单员交易前权益（U）':'Pre-trade lead equity (U)','带单员交易前总资产（U）':'Pre-trade lead assets (U)','带单员应付分润预留（U）':'Lead profit-sharing reserve (U)','用户交易前权益（U）':'Pre-trade follower equity (U)','用户交易前总资产（U）':'Pre-trade follower assets (U)','用户应付分润预留（U）':'Follower profit-sharing reserve (U)',
  '本笔跟单试算':'Estimated copy amount','整体止损触发后暂停新增，保留本轮订阅与累计盈亏。':'Overall stop loss pauses new orders and retains the subscription and cumulative P&L.',
  '投入金额不能低于带单员设置的最低跟单金额':'Allocation must meet the lead trader minimum.','模拟跟单设置已关闭新建项目':'New simulations are disabled.',
  '可计入资产不足，跳过本笔':'Insufficient eligible assets. Order skipped.','等待有效参数':'Waiting for valid parameters.','本笔金额超过用户可用资产，跳过本笔':'Order exceeds the available assets and will be skipped.',
  '单笔最小金额不能超过单笔上限':'The minimum amount exceeds the order cap.','最低杠杆不能超过最高杠杆':'Minimum leverage exceeds maximum leverage.','累计限额不能低于单笔最小金额':'Cumulative caps must cover the minimum order.','请至少开放一个原玩法周期':'Enable at least one available period.','周期单笔最小额不能超过最大额':'The period minimum exceeds its maximum.',
  '资金起点和基础名额须逐档增加':'Funding thresholds and seats must increase at each tier.','高等级的条件、名额及上限不能低于前一等级':'Higher grades must meet or exceed the previous grade criteria and benefits.',
  '资格正常':'Active qualification','具备本业务有效带单资格':'Active qualification for this business','取得本业务资格不足30天':'Qualified for fewer than 30 days','取得本业务资格已满30天':'Qualified for at least 30 days','本业务已结束有效交易至少1笔':'At least one completed trade in this business','已结束有效交易至少1笔':'At least one completed trade','已结束交易至少20笔':'At least 20 completed trades','已结算订单至少100笔，至少3天有实际交易':'At least 100 settled orders across 3 or more trading days','跟单用户合计已实现净盈利至少1,000 U，实际执行用户至少10人':'At least 1,000 U in realized follower profit and 10 active followers','实际执行跟单用户至少50人，按 UID 去重':'At least 50 distinct executing followers',
}
const gradeLabels: Record<string,string> = {'近7天成交额（U）':'7D volume (U)','近7天已结算下注额（U）':'7D settled stake (U)','跟单用户总权益（U）':'follower equity (U)','跟单人数':'followers','额外名额':'bonus seats','分润上限（%）':'rate ceiling (%)','实际分润比例（%）':'actual rate (%)'}
export function settingEnglish(text: string): string {
  if (labels[text]) return labels[text]
  if (text.includes(' · ')) return text.split(' · ').map(settingEnglish).join(' · ')
  if (text.includes(' / ')) return text.split(' / ').map(settingEnglish).join(' / ')
  if (text.startsWith('推荐')) return 'Recommended ' + settingEnglish(text.slice(2)).toLowerCase()
  if (text.startsWith('开放 ')) return 'Enable ' + settingEnglish(text.slice(3))
  const grade = text.match(/^(青铜|白银|黄金|铂金|黑金|传奇)(.+)$/)
  if (grade && gradeLabels[grade[2]]) return labels[grade[1]] + ' ' + gradeLabels[grade[2]]
  const rule = text.match(/^(.*)须在 (.*) 至 (.*) 之间$/)
  if (rule) return settingEnglish(rule[1]) + ' must be between ' + rule[2] + ' and ' + rule[3] + '.'
  const step = text.match(/^(.*)的最小调整单位为 (.*)$/)
  if (step) return settingEnglish(step[1]) + ' must use increments of ' + step[2] + '.'
  const tier = text.match(/^第(\d+)档(起点（U）|基础名额)$/)
  if (tier) return 'Tier '+tier[1]+' '+(tier[2].startsWith('起点')?'starting equity (U)':'base seats')
  return text.replace(/^资金档位 (\d+)$/, 'Funding tier $1').replace(/^取得资格 (\d+) 天$/, 'Qualified for $1 days').replace(/^有效订单 (\d+) 笔$/, '$1 qualifying orders')
    .replace('每周净盈利，每周已结束交易至少','Positive net profit each week, with at least ').replace(/笔$/, ' trades')
    .replace('最大回撤不超过10%，收益率为正，','Drawdown ≤10%, positive return, ').replace('收益率至少20%，','Return ≥20%, ')
    .replace('胜率至少60%，','Win rate ≥60%, ').replace('净盈亏为正，','Positive net P&L, ').replace('已结束交易至少30 trades','at least 30 closed trades').replace('已结算订单至少200笔，至少7天有实际交易','at least 200 settled orders across 7 or more trading days')
    .replace(/^(青铜|白银|黄金|铂金|黑金|传奇)权益与人数需同时填写或均为 0$/,(_,name:string) => labels[name]+' equity and follower count must both be supplied or both be zero.')
}
