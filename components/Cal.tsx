"use client";
import {useState} from "react";import {Trash2} from "lucide-react";import {useStore,uid,Data} from "@/lib/store";
export const pad=(n:number)=>String(n).padStart(2,"0");
export const MES=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
export const HOL:Record<string,string>={"01-01":"Confraternização Universal","04-21":"Tiradentes","05-01":"Dia do Trabalho","09-07":"Independência","10-12":"N. Sra. Aparecida","11-02":"Finados","11-15":"Proclamação da República","11-20":"Consciência Negra","12-25":"Natal"};
export const KIND:Record<string,string>={feriado:"bg-red-500",viagem:"bg-sky-500",marco:"bg-amber-500",prazo:"bg-fuchsia-500"};
export const evOn=(d:Data,date:string)=>[...(HOL[date.slice(5)]?[{id:"h"+date,title:HOL[date.slice(5)],kind:"feriado"}]:[]),...d.events.filter(e=>date>=e.date&&date<=(e.end||e.date))];
export function MiniMonth({y,m,onPick}:{y:number;m:number;onPick:()=>void}){
 const {data}=useStore(),first=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
 return <div className="card !p-2"><button onClick={onPick} className="font-semibold text-sm mb-1 hover:underline">{MES[m]}</button>
  <div className="grid grid-cols-7 gap-0.5 text-[10px] text-center">{Array.from({length:first}).map((_,i)=><i key={i}/>)}{Array.from({length:dim},(_,i)=>{const ds=`${y}-${pad(m+1)}-${pad(i+1)}`,e=evOn(data,ds),has=data.tasks.some(t=>t.date===ds);return <span key={i} title={e.map(x=>x.title).join(", ")} className={`rounded ${e[0]?KIND[e[0].kind]+" text-white":has?"ring-1 ring-indigo-500":""}`}>{i+1}</span>})}</div></div>}
export function EventForm({date}:{date:string}){
 const {set}=useStore(),[f,setF]=useState({title:"",date,end:"",kind:"viagem"});
 return <form className="flex flex-wrap gap-2 items-end" onSubmit={e=>{e.preventDefault();if(!f.title.trim())return;set(d=>({...d,events:[...d.events,{id:uid(),...f,end:f.end||undefined}]}));setF({...f,title:""})}}>
  <input className="inp flex-1 min-w-36" placeholder="Viagem, marco, prazo…" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
  <input className="inp" type="date" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/><input className="inp" type="date" title="Fim (opcional)" value={f.end} onChange={e=>setF({...f,end:e.target.value})}/>
  <select className="inp dark:bg-zinc-900" value={f.kind} onChange={e=>setF({...f,kind:e.target.value})}>{Object.keys(KIND).map(k=><option key={k}>{k}</option>)}</select><button className="btn btn-p">Adicionar evento</button></form>}
export function EventList({y}:{y:number}){
 const {data,set}=useStore(),l=data.events.filter(e=>e.date.startsWith(String(y))).sort((a,b)=>a.date.localeCompare(b.date));
 return <div className="card text-sm space-y-1"><b>Eventos de {y}</b>{l.length===0&&<p className="opacity-60">Feriados nacionais fixos já aparecem automaticamente. Adicione viagens, marcos e prazos acima.</p>}
  {l.map(e=><div key={e.id} className="flex items-center gap-2"><i className={`h-2 w-2 rounded-full ${KIND[e.kind]}`}/><span className="flex-1">{e.date.slice(8)}/{e.date.slice(5,7)}{e.end?` → ${e.end.slice(8)}/${e.end.slice(5,7)}`:""} — {e.title}</span><button onClick={()=>set(d=>({...d,events:d.events.filter(x=>x.id!==e.id)}))}><Trash2 size={13}/></button></div>)}</div>}
