import {uid,CATS,Data} from "./store";
const n=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),p2=(x:number)=>String(x).padStart(2,"0");
export const isLegacy=(j:any)=>!!j&&(!!j.focusTags||!!(j.tasks?.[0]&&"period" in j.tasks[0])||!!(j.habits?.[0]&&"log" in j.habits[0])||!!j.lists?.[0]?.kind);
export function migrate(j:any):Partial<Data>{
 const slot=(s:any)=>{const v=String(s??"manha");if(["manha","tarde","noite"].includes(n(v)))return n(v);const h=parseInt(v);return h>=6&&h<=23?"h"+h:"manha"};
 const txt=(i:any)=>typeof i==="string"?i:i?.title||i?.name||i?.text||"";
 const checks:Record<string,boolean>={};(j.habits||[]).forEach((h:any)=>(h.log||[]).forEach((d:any)=>{const s=typeof d==="string"?d:d?.date;if(s)checks[`${h.name}|${s.slice(0,10)}`]=true}));
 const items=(k:string[])=>(j.lists||[]).filter((l:any)=>k.includes(n(l.kind||""))).flatMap((l:any)=>(l.items||[]).map((i:any)=>({id:uid(),title:txt(i),status:i?.done||n(i?.status||"")==="concluido"?"Concluído":"Quero ver",rating:i?.rating||0}))).filter((x:any)=>x.title);
 return {
  goals:(j.goals||[]).map((g:any)=>({id:g.id||uid(),title:g.title||g.name||"",progress:g.progress??0,tags:g.tags||[]})),
  focusTags:j.focusTags||[],
  tasks:(j.tasks||[]).map((t:any)=>({id:t.id||uid(),title:t.title,date:t.date,slot:slot(t.period),category:CATS.find(c=>n(c)===n(t.category||""))||(t.category?t.category[0].toUpperCase()+t.category.slice(1):CATS[1]),done:!!t.done,note:t.notes||""})),
  birthdays:(j.birthdays||[]).map((b:any)=>({id:b.id||uid(),name:b.name,md:`${p2(b.month)}-${p2(b.day)}`,gifts:b.gifts||""})),
  habits:{names:(j.habits||[]).map((h:any)=>h.name),checks},
  culture:{movies:items(["filmes","series"]),books:items(["livros"]),dump:[]},
  pages:[...(j.notes||[]),...(j.journal||[])].map((x:any)=>({id:x.id||uid(),kind:"pagina",bg:"pautado",title:x.title||x.date||"Nota",text:x.text||x.content||x.body||""}))}}
