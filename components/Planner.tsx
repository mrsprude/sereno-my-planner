"use client";
import {useState,useEffect} from "react";import {Pencil,Check,MessageSquare,Trash2,CalendarPlus,Download} from "lucide-react";
import {EventForm,EventList,MiniMonth,evOn,KIND,pad} from "./Cal";import BirthdayAlert from "./BirthdayAlert";import {Placed,useStickers} from "@/lib/sticker";import {useStore,uid,dstr,CATS,SLOTS,slotHour,Task} from "@/lib/store";import {googleUrl,downloadIcs} from "@/lib/sync";
const MES=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],DIA=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
const slotLabel=(s:string)=>SLOTS.find(x=>x[0]===s)?.[1];
export function TaskCard({t}:{t:Task}){
 const {set}=useStore(),[o,setO]=useState(false),[ed,setEd]=useState(false),up=(p:Partial<Task>)=>set(d=>({...d,tasks:d.tasks.map(x=>x.id===t.id?{...x,...p}:x)}));
 const shift=(n:number)=>{const d=new Date(t.date+"T12:00");d.setDate(d.getDate()+n);up({date:dstr(d)})};
 return <div draggable={!ed&&!o} onDragStart={e=>e.dataTransfer.setData("task",t.id)} className={`rounded-lg border dark:border-zinc-700 p-2 text-sm bg-white dark:bg-zinc-900 ${!ed&&!o?"cursor-grab active:cursor-grabbing":""}`}>
  <div className="flex items-center gap-2"><button onClick={()=>up({done:!t.done})} className={`h-5 w-5 rounded border grid place-items-center ${t.done?"bg-indigo-600 border-indigo-600 text-white":""}`}>{t.done&&<Check size={12}/>}</button>
   <div className={`flex-1 min-w-0 ${t.done?"line-through opacity-50":""}`}><div className="truncate">{t.title}</div><div className="text-xs opacity-60">{slotLabel(t.slot)} · {t.category}</div></div>
   <button onClick={()=>setEd(!ed)} title="Editar"><Pencil size={14}/></button><button onClick={()=>setO(!o)} title="Comentário"><MessageSquare size={14} className={t.note?"text-indigo-500":""}/></button>
   <button onClick={()=>set(d=>({...d,tasks:d.tasks.filter(x=>x.id!==t.id)}))}><Trash2 size={14}/></button></div>
  {ed&&<div className="mt-2 flex flex-wrap gap-2"><input className="inp flex-1 min-w-32" value={t.title} onChange={e=>up({title:e.target.value})}/><input type="date" className="inp" value={t.date} onChange={e=>e.target.value&&up({date:e.target.value})}/><select className="inp dark:bg-zinc-900" value={t.slot} onChange={e=>up({slot:e.target.value})}>{SLOTS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select><select className="inp dark:bg-zinc-900" value={t.category} onChange={e=>up({category:e.target.value})}>{[...new Set([...CATS,t.category])].map(c=><option key={c}>{c}</option>)}</select><button className="btn" onClick={()=>shift(-1)}>‹ dia</button><button className="btn" onClick={()=>shift(1)}>dia ›</button><button className="btn btn-p" onClick={()=>setEd(false)}>OK</button></div>}{o&&<textarea className="inp w-full mt-2" rows={2} placeholder="Como foi?" value={t.note} onChange={e=>up({note:e.target.value})}/>}</div>}
function Form({date}:{date:string}){
 const {set}=useStore(),[f,setF]=useState({title:"",date,slot:"manha",category:CATS[0]});
 return <form className="card flex flex-wrap gap-2 items-end" onSubmit={e=>{e.preventDefault();if(!f.title.trim())return;set(d=>({...d,tasks:[...d.tasks,{id:uid(),...f,done:false,note:""}]}));setF({...f,title:""})}}>
  <input className="inp flex-1 min-w-40" placeholder="Título" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
  <input className="inp" type="date" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/>
  <select className="inp dark:bg-zinc-900" value={f.slot} onChange={e=>setF({...f,slot:e.target.value})}>{SLOTS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
  <select className="inp dark:bg-zinc-900" value={f.category} onChange={e=>setF({...f,category:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
  <button className="btn btn-p">Criar tarefa</button></form>}
function Sync({ts}:{ts:Task[]}){return <div className="flex gap-2 flex-wrap"><button className="btn" onClick={()=>downloadIcs(ts)}><Download size={14}/>.ics (Apple)</button>
 {ts.slice(0,1).map(t=><a key={t.id} className="btn" target="_blank" href={googleUrl(t)}><CalendarPlus size={14}/>Google Agenda (1ª tarefa)</a>)}</div>}
export default function Planner(){
 const {data,ready,set}=useStore(),sk=useStickers(),[v,setV]=useState("Semanal"),[cur,setCur]=useState(new Date());useEffect(()=>{const q=new URLSearchParams(location.search).get("v");if(q)setV(q)},[]);
 if(!ready)return null;
 const all=(d:string)=>data.tasks.filter(t=>t.date===d).sort((a,b)=>slotHour(a.slot)-slotHour(b.slot));
 const y=cur.getFullYear(),m=cur.getMonth(),go=(mo:number,view="Mensal")=>{setCur(new Date(y,mo,1));setV(view)};
 const mon=new Date(cur);mon.setDate(cur.getDate()-((cur.getDay()+6)%7));const week=Array.from({length:7},(_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return d});
 const first=(new Date(y,m,1).getDay()+6)%7,dim=new Date(y,m+1,0).getDate();
 const sel=v==="Semanal"?week.flatMap(d=>all(dstr(d))):all(dstr(cur));
const fk=`${y}-${pad(m+1)}`,wkKey=dstr(mon),wk=data.weekly[wkKey]||{prio:"",review:""},setWk=(p:object)=>set(d=>({...d,weekly:{...d.weekly,[wkKey]:{...wk,...p}}}));
 return <div className="space-y-4 max-w-6xl">
  <div className="flex gap-1 border-b dark:border-zinc-800 overflow-x-auto">{["Anual","Mensal","Semanal","Diária"].map(t=><button key={t} onClick={()=>setV(t)} className={`px-4 py-2 text-sm whitespace-nowrap ${v===t?"border-b-2 border-indigo-600 font-semibold":"opacity-60"}`}>Visão {t}</button>)}</div>
  <div className="flex gap-1 overflow-x-auto">{MES.map((n,i)=><button key={n} onClick={()=>go(i)} className={`btn ${i===m?"btn-p":""}`}>{n}</button>)}</div>
  <div className="flex items-center gap-2 flex-wrap"><input type="date" className="inp" value={dstr(cur)} onChange={e=>e.target.value&&setCur(new Date(e.target.value+"T12:00"))}/><span className="text-sm opacity-60">{y}</span></div>
  <Form date={dstr(cur)}/>
  {v==="Anual"&&<div className="space-y-4"><div className="flex gap-3 text-xs flex-wrap">{Object.entries(KIND).map(([k,c])=><span key={k}><i className={`inline-block h-2 w-2 rounded-full mr-1 ${c}`}/>{k}</span>)}</div><EventForm date={dstr(cur)}/><div className="grid grid-cols-2 md:grid-cols-4 gap-3">{MES.map((n,i)=><MiniMonth key={n} y={y} m={i} onPick={()=>go(i)}/>)}</div><EventList y={y}/></div>}
  {v==="Mensal"&&<div className="space-y-3"><BirthdayAlert month={m}/>
   <div className="card"><label className="text-xs font-semibold">🎯 Foco do mês</label><input className="inp w-full mt-1" placeholder="Qual o foco principal deste mês?" value={data.focus[fk]||""} onChange={e=>set(d=>({...d,focus:{...d.focus,[fk]:e.target.value}}))}/></div>
   <div className="grid grid-cols-7 gap-1 text-xs">{DIA.map(d=><div key={d} className="text-center font-semibold">{d}</div>)}{Array.from({length:first}).map((_,i)=><div key={i}/>)}
   {Array.from({length:dim},(_,i)=>{const d=new Date(y,m,i+1),ds=dstr(d),ts=all(ds);return <button key={i} {...sk.drop("day:"+ds)} onClick={()=>{if(sk.active)return sk.add("day:"+ds,sk.active);setCur(d);setV("Diária")}} className="card !p-1.5 h-28 text-left overflow-hidden hover:border-indigo-500"><b>{i+1}</b><Placed k={"day:"+ds}/>{evOn(data,ds).map(e=><div key={e.id} className={`truncate rounded px-1 text-white ${KIND[e.kind]}`}>{e.title}</div>)}{ts.slice(0,2).map(t=><div key={t.id} className={`truncate ${t.done?"line-through opacity-50":""}`}>• {t.title}</div>)}{ts.length>2&&<div className="opacity-60">+{ts.length-2}</div>}</button>})}</div>
   <div className="card text-sm space-y-1"><b>⏰ Prazos e marcos do mês</b>{data.events.filter(e=>e.date.startsWith(fk)&&(e.kind==="prazo"||e.kind==="marco")).map(e=><div key={e.id}>{e.date.slice(8)}/{e.date.slice(5,7)} — {e.title}</div>)}<EventForm date={dstr(cur)}/></div></div>}
  {v==="Semanal"&&<div className="space-y-3"><div className="card"><label className="text-xs font-semibold">⭐ Prioridades da semana</label><textarea className="inp w-full mt-1" rows={2} value={wk.prio} onChange={e=>setWk({prio:e.target.value})}/></div>
   <div className="grid md:grid-cols-4 lg:grid-cols-7 gap-2">{week.map((d,i)=>{const ds=dstr(d);return <div key={i} {...sk.drop("day:"+ds)} className="card !p-2 space-y-2 min-h-32"><div className="flex justify-between text-xs font-semibold"><span>{DIA[i]} {d.getDate()}</span>{sk.active&&<button title="Colar sticker" onClick={()=>sk.add("day:"+ds,sk.active!)}>📌</button>}</div><Placed k={"day:"+ds}/>{evOn(data,ds).map(e=><div key={e.id} className={`truncate rounded px-1 text-[10px] text-white ${KIND[e.kind]}`}>{e.title}</div>)}{all(ds).map(t=><TaskCard key={t.id} t={t}/>)}</div>})}</div>
   <div className="card border-indigo-300 dark:border-indigo-700"><label className="text-xs font-semibold">🌙 Balanço / Revisão de Domingo</label><textarea className="inp w-full mt-1" rows={3} placeholder="O que deu certo? O que aprendi? O que ajustar na próxima semana?" value={wk.review} onChange={e=>setWk({review:e.target.value})}/></div></div>}
  {v==="Diária"&&<div className="card divide-y dark:divide-zinc-800">{Array.from({length:18},(_,i)=>i+6).map(h=>{const ts=all(dstr(cur)).filter(t=>slotHour(t.slot)===h);return <div key={h} onDragOver={e=>e.preventDefault()} onDrop={e=>{const id=e.dataTransfer.getData("task");if(id)set(d=>({...d,tasks:d.tasks.map(x=>x.id===id?{...x,slot:"h"+h}:x)}))}} className="flex gap-3 py-1.5 min-h-10"><div className="w-10 text-xs opacity-60 pt-1">{String(h).padStart(2,"0")}h</div><div className="flex-1 space-y-1">{ts.map(t=><TaskCard key={t.id} t={t}/>)}</div></div>})}</div>}
  {(v==="Semanal"||v==="Diária")&&<div className="space-y-1"><div className="text-sm font-semibold">Sincronizar Agenda</div><Sync ts={sel}/>{sel.length>1&&<div className="flex gap-2 flex-wrap">{sel.map(t=><a key={t.id} target="_blank" className="text-xs underline" href={googleUrl(t)}>Google: {t.title}</a>)}</div>}</div>}
 </div>}
