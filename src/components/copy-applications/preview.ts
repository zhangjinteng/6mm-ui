import type { QueryBarValue } from '../query-bar'

export type Host = 'platform' | 'white-label' | 'merchant'
export const statuses = ['待人工审核', '检查中', '已通过', '未通过'] as const
type Status = typeof statuses[number]
export type Decision = Extract<Status, '已通过' | '未通过'>

const owners = [
  { ownerId: 'WL1001', ownerType: '白标', ownerName: 'AlphaEx' },
  { ownerId: 'MER6001', ownerType: '商户', ownerName: 'Alpha Embed' },
  { ownerId: 'WL1002', ownerType: '白标', ownerName: 'NovaTrade' },
]
const names = ['北辰', '海盐', '林舟', '青禾', '南星', '小满', '阿远', '山月']

export function createApplications(host: Host) {
  return Array.from({ length: 72 }, (_, index) => {
    const status: Status = statuses[index % statuses.length]
    const closed = status === '已通过' || status === '未通过'
    const number = String(72 - index).padStart(3, '0')
    const day = String(28 - Math.floor(index / 6)).padStart(2, '0')
    return {
      ...owners[index % owners.length], id: 'LA2611' + number,
      uid: String(93610000 + index), nickname: names[index % names.length] + number,
      business: index % 5 < 2 ? '合约' : '预测', attempt: index % 7 === 0 ? 2 : 1,
      accountActive: index % 13 !== 8, ruleVersion: 3,
      status, registeredDays: 45 + index, trades: status === '未通过' ? 3 : 20 + index,
      check: status === '检查中' ? '待核查' : status === '未通过' ? '未通过' : '通过',
      method: status === '检查中' || (closed && index % 3 === 1) ? '自动' : '人工',
      submitted: '2026-11-' + day + ' 09:30', processed: closed ? '2026-11-' + day + ' 10:15' : '',
      operator: closed ? (index % 3 === 1 ? '系统' : '审核员') : '',
      reason: status === '未通过' ? '已结束交易笔数未达到示例门槛' : '',
      note: '', historical: closed && index % 7 === 2,
    }
  }).filter(row => host === 'platform' || row.ownerId === (host === 'white-label' ? 'WL1001' : 'MER6001'))
}

export type Application = ReturnType<typeof createApplications>[number]

export function filterApplications(rows: Application[], filters: QueryBarValue) {
  const keyword = String(filters.keyword || '').trim().toLowerCase()
  const uid = String(filters.uid || '').trim()
  return rows.filter(row => (!keyword || [row.id, row.uid, row.nickname].some(s => s.toLowerCase().includes(keyword)))
    && (!uid || row.uid === uid)
    && (!filters.business || row.business === filters.business)
    && (!filters.status || row.status === filters.status)
    && (!filters.method || row.method === filters.method)
    && (!filters.check || row.check === filters.check)
    && (!filters.ownerType || row.ownerType === filters.ownerType)
    && (!filters.ownerName || row.ownerName === filters.ownerName))
}

export function decide(row: Application, result: Decision, reason: string, note: string, time: string) {
  if (row.status !== '待人工审核' || row.method !== '人工' || !reason.trim()) return false
  if (result === '已通过' && (row.check !== '通过' || !row.accountActive)) return false
  row.status = result
  row.processed = time
  row.operator = '预览审核员'
  row.reason = result === '未通过' ? reason.trim() : ''
  row.note = result === '已通过' ? reason.trim() : note.trim()
  return true
}
