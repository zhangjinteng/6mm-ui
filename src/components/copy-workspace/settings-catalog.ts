import type { Values, SettingsHost } from './settings-model'
export const games = ['涨跌预测', '自选预测', '预测网格']
export const periods = ['30秒', '1分钟', '3分钟', '5分钟']
export function hasPeriods(product: string) { return product === games[0] || product === games[1] }
export function coinScope(host: SettingsHost, product: string, symbol: string) {
  return [host, 'coin', product, symbol].join('/')
}
export function coinError(values: Values, product: string) {
  if (+values.minOrder > +values.maxOrder) return '单笔最小金额不能超过单笔上限'
  if (product === '合约' && +values.minLeverage > +values.maxLeverage) return '最低杠杆不能超过最高杠杆'
  if (['symbolCap', 'dailyCap'].some(k => +values[k] < +values.minOrder)) return '累计限额不能低于单笔最小金额'
  if (hasPeriods(product) && values.on === '开启' && !periods.some(p => values['period' + p] === '开启')) return '请至少开放一个原玩法周期'
  return ''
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
