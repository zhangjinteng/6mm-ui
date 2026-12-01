type Pair = [string,string]
const order:Pair[]=[['id','订单号'],['nickname','带单员'],['product','业务／玩法'],['symbol','交易对'],['plannedActual','计划／实际(U)'],['status','交易状态'],['pnl','交易盈亏(U)'],['sourceOrder','来源带单订单'],['time','下单时间'],['end','结束时间']]
const layouts:Record<string,Pair[]>={
  账户资产:[['account','账户编号'],['nickname','带单员'],['symbol','币种'],['balance','账户余额(U)'],['equity','账户权益(U)'],['available','可用余额(U)'],['unsettled','待开奖本金(U)']],
  带单配置:[['id','配置编号'],['product','玩法'],['minimum','最低跟单金额(U)'],['shareRate','分润比例'],['status','接收状态'],['seat','执行人数／上限'],['time','更新时间']],
  带单记录:[['id','订单号'],['product','业务／玩法'],['symbol','交易对'],['status','当前状态'],['counts','已下单／应执行'],['unresolved','待核查数'],['copyVolume','跟单成交额(U)'],['copyFee','跟单手续费(U)'],['pnl','带单员盈亏(U)'],['copyPnl','跟单用户盈亏(U)'],['time','下单时间'],['end','结束时间']],
  跟单订单:order,模拟跟单:order,
  跟随记录:[['id','跟随编号'],['nickname','带单员'],['product','业务／玩法'],['status','跟随状态'],['budget','实际投入(U)'],['equity','当前权益(U)'],['pnl','净盈亏(U)'],['openOrders','未结束订单数'],['started','开始时间']],
  分润记录:[['id','结算编号'],['nickname','带单员'],['product','业务／玩法'],['billable','可分润盈利(U)'],['rate','分润比例'],['due','应分润(U)'],['actual','已支付(U)'],['status','结算状态'],['time','检查时间'],['paidAt','入账时间']],
  待补亏损:[['id','记录编号'],['nickname','带单员'],['product','业务／玩法'],['added','累计新增待补(U)'],['recovered','累计盈利抵扣(U)'],['terminated','终止结转(U)'],['remaining','当前待补(U)'],['status','处理状态'],['time','最近发生时间']],
  跟单用户:[['id','跟随编号'],['uid','用户UID'],['product','业务／玩法'],['account','跟单账户'],['budget','实际投入(U)'],['equity','账户权益(U)'],['available','可用金额(U)'],['paid','已分润(U)'],['pnl','已实现净盈亏(U)'],['floating','浮动盈亏(U)'],['orders','订单数'],['openOrders','未结束订单数'],['status','跟随状态'],['started','开始时间'],['ended','取消时间']],
  收藏用户:[['uid','用户UID'],['business','收藏业务'],['status','跟单状态'],['time','收藏时间']],
  申请与变更记录:[['id','记录编号'],['business','业务'],['action','记录类型'],['before','变更前'],['after','变更后'],['reason','说明'],['operator','操作人'],['time','记录时间']],
  模拟资金:[['account','模拟账户'],['nickname','带单员'],['product','业务／玩法'],['status','模拟状态'],['budget','初始资金(U)'],['balance','账户余额(U)'],['equity','模拟权益(U)'],['available','可用资金(U)'],['occupied','占用资金(U)'],['pnl','模拟盈亏(U)']],
  订单:[['id','订单号'],['trialId','模拟编号'],['sourceOrder','来源带单订单'],['status','状态']],
  执行记录:[['signal','信号'],['status','结果'],['reason','原因'],['order','订单'],['time','时间']],
  资金流水:[['entry','类型'],['amount','金额(U)'],['balanceChange','变动前／后(U)'],['order','关联订单'],['time','时间']],
  处理记录:[['time','时间'],['action','操作'],['status','状态变化'],['reason','原因']],
  结束进度:[['id','阻塞订单'],['status','状态'],['time','预计结束／处理']],
}
export function profileColumns(tab:string,t:(value:unknown)=>string,leader=false) {
  let columns=layouts[tab] ?? []
  if(leader && tab==='分润记录') columns=[['id','结算编号'],['uid','跟单用户'],['product','玩法'],['net','累计净盈亏(U)'],['remaining','待补亏损(U)'],...columns.slice(3)]
  if(leader && tab==='账户资产') columns=columns.filter(([key])=>key!=='nickname' && key!=='equity')
  return columns.map(([key,title])=>({key,title:t(title),width:/时间|编号|订单号/.test(title)?160:Math.max(98,title.length*15+30),formatter:(value:unknown)=>t(value)||'—'}))
}
