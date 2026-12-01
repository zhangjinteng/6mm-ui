import type { Values, SettingsHost, SettingField } from './settings-model'
export const games = ['涨跌预测', '自选预测', '预测网格']
export function hasPeriods(product: string) { return product === games[0] || product === games[1] }
export function coinScope(host: SettingsHost, product: string, symbol: string) {
  return [host, 'coin', product, symbol].join('/')
}
const contractFields = [
  ['on', '允许跟单', '关闭后停止该合约新增跟单，已有仓位继续处理。'],
  ['maxLeverage', '最高跟单杠杆(倍)', '不能超过原合约及平台允许的杠杆。'],
  ['maxOrder', '单笔保证金上限(U)', '每笔跟单最多使用的保证金，不是仓位价值。'],
  ['symbolCap', '单合约保证金上限(U)', '同一跟单账户、同一合约的多空保证金合计；留空不额外限制。'],
]
const predictionFields = [
  ['on', '允许跟单', '关闭后停止该币种新增跟单，已有订单继续开奖。'],
  ['maxOrder', '单笔下注上限(U)', '每笔跟单最多下注多少，不能放宽原玩法限制。'],
  ['symbolCap', '单币种未开奖金额上限(U)', '同一跟单账户、同一游戏、同一币种的未开奖本金与新下注合计。'],
]
export function coinEditorFields(product: string, available: SettingField[]) {
  const layout = product === '合约' ? contractFields : predictionFields
  return layout.flatMap(([key, label, hint]) => {
    const field = available.find(f => f.key === key)
    return field ? [{ ...field, label, hint }] : []
  })
}
export function coinError(values: Values, product: string, availablePeriods: SettingField[] = []) {
  if (product === '合约') {
    if (+values.minLeverage > +values.maxLeverage) return '最低杠杆不能超过最高杠杆'
    if (+values.minOrder > +values.maxOrder) return '单笔最小金额不能超过单笔上限'
    if (values.symbolCap && +values.symbolCap < +values.minOrder) return '累计限额不能低于单笔最小金额'
  } else {
    if (+values.symbolCap < +values.maxOrder) return '未开奖金额上限不能低于单笔下注上限'
    if (availablePeriods.length && !availablePeriods.some(f => values[f.key] === '开启')) return '请至少开放一个原玩法周期'
  }
  return ''
}
