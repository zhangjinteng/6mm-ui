import type { Host } from '../copy-applications/preview'
import { inScope, type People } from './people-model'
import type { OperationBook } from './operations-data'
export function accountSnapshots(people:People, book:OperationBook, host:Host, follows:boolean) {
  // Each posted entry, pending order and reserved batch is applied once per view.
  const balances=new Map<string,number>(), occupied=new Map<string,number>()
  const floating=new Map<string,number>(), reserves=new Map<string,number>()
  const add=(m:Map<string,number>,key:string,value:string) => m.set(key,(m.get(key)??0)+Math.round(Number(value||0)*100))
  for(const row of book.ledger) add(balances,row.account,row.amount)
  for(const row of (follows?book.followOrders:book.leadOrders)) if(!row.end){
    add(occupied,row.account,row.amount); add(floating,row.account,row.floating)
  }
  for(const row of book.settlements) if(row.status==='已预留待发放') add(reserves,row.account,row.reserved)
  const amount=(n:number)=>(n/100).toFixed(2)
  return (follows?people.relations:people.leaders).filter(p=>inScope(host,p.ownerId)).map(p=>{
    const balance=balances.get(p.account)??0, hold=occupied.get(p.account)??0
    const mark=floating.get(p.account)??0, reserve=reserves.get(p.account)??0
    return {
      account:p.account, executionUid:p.executionUid, uid:p.uid, ownerName:p.ownerName, ownerType:p.ownerType, ownerId:p.ownerId,
      nickname:p.nickname, leaderId:'leaderId' in p?p.leaderId:p.id, personRef:'leaderKey' in p?p.id:p.key,
      business:p.business, type:p.business==='合约'?'合约账户':'资金账户',
      equity:amount(balance+mark), balance:amount(balance), available:amount(balance-hold-reserve),
      occupied:amount(hold), margin:amount(p.business==='合约'?hold:0), unsettled:amount(p.business==='预测'?hold:0),
      floating:amount(mark), reserve:amount(reserve), status:'status' in p?p.status:p.service,
    }
  })
}
