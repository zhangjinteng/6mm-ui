import { describe, it, expect } from 'vitest'
import { createOperations, operationAccountStats, selectOperationRows } from '../operations-data'
import { columnKeys, lossWindow, summarizeLosses } from '../operations-view'

describe('copy trading preview records',()=>{
 const book=createOperations('platform')
 it('retains scoped references and keeps simulations out of real orders and the ledger',()=>{
  for(const [host,owner] of [['merchant','MER6001'],['white-label','WL1001']] as const){
   const scoped=createOperations(host)
   for(const rows of Object.values(scoped)){
    expect(rows.length).toBeGreaterThan(0)
    expect(rows.every(r=>r.ownerId===owner&&!r.account.startsWith('SIM'))).toBe(true)
   }
   expect(columnKeys('copy-settlements',false,false)).not.toContain('ownerName')
   for(const r of scoped.followOrders){
    expect(scoped.leadOrders.some(o=>o.id===r.sourceOrder)).toBe(true)
    expect(scoped.executions.some(e=>e.id===r.execution&&e.followOrder===r.id)).toBe(true)
   }
  }
  for(const e of book.executions.filter(e=>e.status!=='已生成订单'))expect(e.followOrder).toBe('')
 })
 it('preserves source round and closing odds on every up/down copy',()=>{
  const origins=new Map(book.leadOrders.map(row=>[row.id,row]))
  for (const r of book.followOrders.filter(row=>row.product==='涨跌预测')) {
   const source=origins.get(r.sourceOrder)!
   expect(r).toMatchObject({round:source.round,direction:source.direction,status:source.status,odds:source.odds})
   if (!r.end) expect(r.odds).toBe('')
  }
 })
 it('combines booked prediction games for one subscription, while unfinished and skipped orders stay out',()=>{
  const b=book.settlements.find(r=>r.account==='COPY8003'&&r.actual==='2.00')!
  const orders=book.followOrders.filter(o=>o.settlement===b.id)
  expect(orders.map(o=>o.product).sort()).toEqual(['涨跌预测','自选预测','预测网格'].sort())
  expect(orders.every(o=>o.account===b.account&&o.end)).toBe(true)
  expect(b).toMatchObject({net:'40.00',opening:'20.00',recovery:'20.00',billable:'20.00',due:'2.00'})
  expect(book.followOrders.some(o=>o.account===b.account&&!o.end&&o.time<b.time&&!o.settlement)).toBe(true)
  const moves=book.ledger.filter(e=>e.settlement===b.id)
  expect(moves.map(e=>Number(e.amount)).sort()).toEqual([-2,2])
  expect(moves[0].transfer).toBe(moves[1].transfer)
  for(const row of book.settlements.filter(s=>['预留不足','已预留待发放'].includes(s.status))){
   expect(row.actual).toBe('0.00')
   expect(book.ledger.some(e=>e.settlement===row.id)).toBe(false)
  }
 })
 it('ends loss carryforward only on completed exit and refunds that account balance',()=>{
  const r=book.losses.find(x=>x.account==='COPY8002')!
  expect(r).toMatchObject({status:'已终止结转',remaining:'0.00',terminated:'15.00'})
  const final=book.settlements.find(s=>s.id===r.settlement)!
  expect(final.trigger).toBe('退出最终核算')
  const movement=book.ledger.find(e=>e.settlement===final.id)!
  expect(movement).toMatchObject({entry:'退出返款',before:'295.00',after:'0.00'})
  expect(operationAccountStats(book,r.account).equity).toBe('0.00')
  expect(selectOperationRows(book.ledger,{account:'COPY8002'}).every(e=>e.account===r.account)).toBe(true)
 })
 it('separates movements in the selected dates from current outstanding loss',()=>{
  const scoped=lossWindow(book.losses,book.settlements,['2026-11-26','2026-11-26'])
  const exits=scoped.filter(r=>Number(r.terminated)>0)
  expect(exits.length).toBeGreaterThan(0)
  expect(scoped.every(r=>r.added==='0.00'&&r.recovered==='0.00')).toBe(true)
  const group=summarizeLosses(scoped).find(r=>r.leaderId==='LDR1001')!
  expect(group).toMatchObject({terminated:'30.00',exitUsers:'2'})
 })
})
