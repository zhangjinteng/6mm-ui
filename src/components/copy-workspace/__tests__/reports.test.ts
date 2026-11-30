import { expect,it } from 'vitest'
import { createOperations } from '../operations-data'
import { reportRows } from '../report-data'

it('sums net realized P&L once, counting open orders without realizing floating P&L',()=>{
  const book=createOperations('white-label')
  const rows=reportRows(book,'copy-trade-report',{interval:'month'})
  expect(rows.every(r=>r.owner==='AlphaEx')).toBe(true)
  expect(rows.reduce((n,r)=>n+r.orders,0)).toBe(book.followOrders.length)
  expect(rows.reduce((n,r)=>n+Number(r.net),0)).toBe(book.followOrders.reduce((n,r)=>n+Number(r.pnl),0))
})
it('includes actual share transfers once, grouped by their own posting day',()=>{
  const book=createOperations('platform')
  const original=book.ledger.find(r=>r.entry==='带单员分润入账')!
  original.time='2026-12-01 01:00:00'
  const rows=reportRows(book,'copy-share-report',{dates:['2026-12-01','2026-12-01']})
  expect(rows).toHaveLength(1)
  expect(rows[0]).toMatchObject({paid:original.amount,due:'0.00',batches:0,users:1})
})
