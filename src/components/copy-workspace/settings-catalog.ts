import { choice, numberField, switchField } from './settings-model'
import type { Business, SettingField, SettingGroup, SettingsHost, Values, ReadSettings } from './settings-model'

export const games = ['涨跌预测', '自选预测', '预测网格']
export const symbols = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'XRP/USDT', 'LTC/USDT']
export function authorizedSymbols(host: SettingsHost) {
  return host === 'platform' ? symbols : symbols.slice(0, host === 'white-label' ? 4 : 2)
}
export const periods = ['30秒', '1分钟', '3分钟', '5分钟']
export function hasPeriods(product: string) { return product === games[0] || product === games[1] }
export function coinFields(product: string): SettingField[] {
  return [
    switchField('on', '允许新增跟单'),
    ...(product === '合约' ? [
      numberField('minLeverage', '最低跟单杠杆（倍）', 1, 1, 5), numberField('maxLeverage', '最高跟单杠杆（倍）', 5, 1, 5),
      numberField('minOrder', '单笔最小保证金（U）', 1, 1, 1000, .01), numberField('maxOrder', '单笔保证金上限（U）', 1000, 1, 1000, .01),
      numberField('symbolCap', '单合约保证金上限（U）', 5000, 1, 5000, .01),
      numberField('dailyCap', '每日开仓保证金上限（U）', 10000, 1, 10000, .01),
      numberField('slippage', '默认开仓滑点（%）', .5, .01, .5, .01),
    ] : [
      numberField('minOrder', '单笔最小下注（U）', 5, 5, 100, .01), numberField('maxOrder', '单笔下注上限（U）', 100, 5, 100, .01),
      numberField('symbolCap', '单币种未开奖上限（U）', 500, 5, 500, .01),
      numberField('dailyCap', '每日下注上限（U）', 1000, 5, 1000, .01),
      numberField('dailyLoss', '每日亏损上限（U）', 100, 1, 100, .01),
      ...(product === games[0] ? [numberField('roundCap', '单场下注上限（U）', 2000, 5, 2000, .01)] : []),
    ]),
    ...(hasPeriods(product) ? periods.map(p => switchField('period' + p, '开放 ' + p)) : []),
  ]
}
export function coinScope(host: SettingsHost, product: string, symbol: string) {
  return [host, 'coin', product, symbol].join('/')
}
export function scopedCoinFields(loadSettings: ReadSettings, host: SettingsHost, product: string, symbol: string) {
  const source = coinFields(product)
  if (host === 'platform') return source
  const parent = loadSettings(coinScope('platform', product, symbol), source)
  return source.map(f => {
    const initial = parent[f.key]
    if (f.kind === 'switch') return { ...f, initial, locked: initial === '关闭' }
    return { ...f, initial, ...(f.key.startsWith('min') ? { min: +initial } : { max: +initial }) }
  })
}
export function effectiveCoin(loadSettings: ReadSettings, host: SettingsHost, product: string, symbol: string) {
  const fields = scopedCoinFields(loadSettings, host, product, symbol)
  const raw = loadSettings(coinScope(host, product, symbol), fields)
  for (const field of fields) {
    if (field.locked) raw[field.key] = field.initial
    if (field.kind === 'number') raw[field.key] = String(Math.min(field.max!, Math.max(field.min!, +raw[field.key])))
  }
  return raw
}
export function coinError(values: Values, product: string) {
  if (+values.minOrder > +values.maxOrder) return '单笔最小金额不能超过单笔上限'
  if (product === '合约' && +values.minLeverage > +values.maxLeverage) return '最低杠杆不能超过最高杠杆'
  if (['symbolCap', 'dailyCap'].some(k => +values[k] < +values.minOrder)) return '累计限额不能低于单笔最小金额'
  if (hasPeriods(product) && values.on === '开启' && !periods.some(p => values['period' + p] === '开启')) return '请至少开放一个原玩法周期'
  return ''
}

export function tagCatalog(business: Business) {
  const prediction = business === '预测'
  const amount = prediction ? '已结算订单至少200笔，至少7天有实际交易' : '已结束交易至少30笔'
  return [
    [business + '带单', '基础标签', '当前', '具备本业务有效带单资格'],
    ['新晋带单', '基础标签', '当前', '取得本业务资格不足30天'],
    ['入驻满30天', '基础标签', '当前', '取得本业务资格已满30天'],
    ['首笔完成', '交易标签', '累计', '本业务已结束有效交易至少1笔'],
    ['近期交易', '交易标签', '近7天', '已结束有效交易至少1笔'],
    ['活跃带单', '交易标签', '近7天', prediction ? '已结算订单至少100笔，至少3天有实际交易' : '已结束交易至少20笔'],
    ['持续盈利', '交易标签', '最近3个完整自然周', '每周净盈利，每周已结束交易至少' + (prediction ? '30' : '5') + '笔'],
    ['高收益表现', '交易标签', '近30天', '收益率至少20%，' + amount],
    ['低回撤表现', '交易标签', '近30天', '最大回撤不超过10%，收益率为正，' + amount],
    [prediction ? '盈利表现' : '高胜率表现', '交易标签', '近30天', (prediction ? '' : '胜率至少60%，') + '净盈亏为正，' + amount],
    ['跟单获利', '交易标签', '近30天', '跟单用户合计已实现净盈利至少1,000 U，实际执行用户至少10人'],
    ['人气带单', '交易标签', '当前', '实际执行跟单用户至少50人，按 UID 去重'],
  ].map(([name, kind, period, rule], index) => ({ name, kind, period, rule, index }))
}
export const tagFields = (index: number) => [switchField('on', '标签状态'), numberField('priority', '展示顺序', index, 0, 999)]

export const followModes = ['智能比例', '按比例跟单', '固定金额']
export function demoGroups(business: Business): SettingGroup[] {
  const equity = business === '合约' ? '权益' : '总资产'
  const recommends = [
    choice('mode', '跟单方式', followModes), numberField('ratio', '跟单倍数', 1, .01, 100, .01),
    numberField('fixed', '每笔固定金额（U）', 20, 1, 1000, .01), numberField('loss', '整体止损比例（%）', 20, 1, 100, .1),
  ]
  return [
    { title: '带单员配置', hint: '设置新订阅的接收条件与推荐参数。', fields: [
      numberField('minimum', '最低跟单金额（U）', 100, 1, 50000, .01), switchField('force', '强制同步推荐参数', false),
      ...recommends.map(f => ({ ...f, key: 'rec_' + f.key, label: '推荐' + f.label })),
    ] },
    { title: '跟单用户配置', hint: '根据资金方式、投入和交易前资产试算下一笔跟单。', fields: [
      choice('fund', '资金方式', ['真实跟单', '模拟跟单']), numberField('budget', '投入金额（U）', 500, 1, 50000, .01),
      ...(business === '预测' ? [choice('game', '预测玩法', games)] : []),
      ...recommends,
    ] },
    { title: '单笔试算', fields: [
      numberField('signal', '带单员本笔金额（U）', 100, .01, 1e8, .01),
      numberField('leaderAssets', '带单员交易前' + equity + '（U）', 10000, .01, 1e10, .01),
      numberField('leaderReserve', '带单员应付分润预留（U）', 0, 0, 1e10, .01),
      numberField('userAssets', '用户交易前' + equity + '（U）', 500, .01, 1e10, .01),
      numberField('userReserve', '用户应付分润预留（U）', 0, 0, 1e10, .01),
    ] },
  ]
}
export function demoAmount(values: Values) {
  const prefix = values.force === '开启' ? 'rec_' : ''
  const mode = values[prefix + 'mode']
  const leader = +values.leaderAssets - +values.leaderReserve
  const user = +values.userAssets - +values.userReserve
  if (user <= 0 || (mode === '智能比例' && leader <= 0)) return '可计入资产不足，跳过本笔'
  const signal = +values.signal
  const amount = mode === '智能比例' ? signal * user / leader : mode === '按比例跟单' ? signal * +values[prefix + 'ratio'] : +values[prefix + 'fixed']
  if (!Number.isFinite(amount) || amount <= 0) return '等待有效参数'
  if (amount > user) return '本笔金额超过用户可用资产，跳过本笔'
  return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' U'
}
