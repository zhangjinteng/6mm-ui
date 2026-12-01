import type { QueryBarField } from '../query-bar'
import type { ProTableColumn } from '../pro-table'

export type Field = readonly [string, string, string, number?]
export function columnWidth(title:string, extra=0) {
  const textWidth=Array.from(title).reduce((width,char)=>width+(char.charCodeAt(0)>255?12:7),0)
  return Math.max(96,textWidth+34+extra)
}
export function tableColumns(spec: readonly Field[], en: boolean): ProTableColumn[] {
  return spec.map(([key,zh,english,width]) => ({key,title:en?english:zh,width:width??columnWidth(en?english:zh)}))
}
export function choice(key:string, name:string, options:readonly (readonly [string,string])[]): QueryBarField {
  return {key,label:name,type:'select',clearable:true,options:options.map(([value,label])=>({value,label}))}
}
export function downloadTable(title:string, columns:ProTableColumn[], rows:Record<string,unknown>[], display:(value:unknown)=>unknown = value=>value) {
  const cell=(v:unknown) => {
    let s=String(v??'')
    if (/^[=+@\t\r]/.test(s) || (/^-/.test(s) && !/^-\d+(\.\d+)?$/.test(s))) s="'"+s
    return '"'+s.replaceAll('"','""')+'"'
  }
  const lines=[columns.map(c=>cell(c.title)),...rows.map(row=>columns.map(c=>cell(display(row[c.key]))))]
  const blob=new Blob(['\ufeff',lines.map(cols=>cols.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})
  const href=URL.createObjectURL(blob)
  const a=document.createElement('a')
  a.href=href; a.download=title+'.csv'; a.click()
  setTimeout(()=>URL.revokeObjectURL(href),1000)
}
