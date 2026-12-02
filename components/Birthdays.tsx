"use client";
import {useState,useEffect} from "react";import {Trash2,Gift,Pencil,Cake} from "lucide-react";import {useStore,uid,Bday} from "@/lib/store";
const MES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],DIM=[31,29,31,30,31,30,31,31,30,31,30,31],pad=(n:number)=>String(n).padStart(2,"0");
function DayMonth({m,d,on}:{m:number;d:number;on:(m:number,d:number)=>void}){
 return <div className="flex gap-2"><select aria-label="Dia" className="inp dark:bg-zinc-900 w-20" value={d} onChange={e=>on(m,+e.target.value)}>{Array.from({length:DIM[m-1]},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select>
  <select aria-label="Mês" className="inp dark:bg-zinc-900 flex-1" value={m} onChange={e=>{const nm=+e.target.value;on(nm,Math.min(d,DIM[nm-1]))}}>{MES.map((n,i)=><option key={n} value={i+1}>{n}</option>)}</select></div>}
export default function Birthdays(){
 const {data,set,ready}=useStore(),[f,setF]=useState({name:"",m:new Date().getMonth()+1,d:new Date().getDate(),gifts:""}),[open,setOpen]=useState<string|null>(null);
 useEffect(()=>{if(!ready)return;const h=location.hash;if(h.startsWith("#b-")){const id=h.slice(3);setOpen(id);setTimeout(()=>document.getElementById("b-"+id)?.scrollIntoView({block:"center"}),60)}},[ready]);
 if(!ready)return null;
 const up=(id:string,p:Partial<Bday>)=>set(d=>({...d,birthdays:d.birthdays.map(b=>b.id===id?{...b,...p}:b)}));
 const now=new Date(),cm=now.getMonth()+1,todayMd=`${pad(cm)}-${pad(now.getDate())}`;
 return <div className="max-w-6xl space-y-6"><div><div className="eyebrow">Datas especiais</div><h1 className="text-3xl md:text-4xl">Aniversários & Presentes</h1></div>
  <form className="card grid gap-3 max-w-2xl" onSubmit={e=>{e.preventDefault();if(!f.name.trim())return;set(d=>({...d,birthdays:[...d.birthdays,{id:uid(),name:f.name.trim(),md:`${pad(f.m)}-${pad(f.d)}`,gifts:f.gifts}]}));setF({...f,name:"",gifts:""})}}>
   <div className="grid sm:grid-cols-[1fr_auto] gap-2"><input className="inp" placeholder="Nome" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><DayMonth m={f.m} d={f.d} on={(m,d)=>setF({...f,m,d})}/></div>
   <textarea className="inp" rows={2} placeholder="Ideias de presente (uma por linha)" value={f.gifts} onChange={e=>setF({...f,gifts:e.target.value})}/><button className="btn btn-p w-fit">Cadastrar aniversário</button></form>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{MES.map((name,i)=>{const mi=i+1,l=data.birthdays.filter(b=>b.md.startsWith(pad(mi)+"-")).sort((a,b)=>a.md.localeCompare(b.md));
   return <section key={name} className={`card space-y-2 ${mi===cm?"ring-2 ring-indigo-400":""}`}><div className="flex items-center justify-between"><h2 className="text-xl">{name}</h2><span className="text-xs text-zinc-500">{l.length?`${l.length} ${l.length>1?"aniversários":"aniversário"}`:""}</span></div>
    {l.length===0&&<p className="text-sm text-zinc-500">Nenhum aniversário.</p>}
    {l.map(b=>{const isOpen=open===b.id,[bm,bd]=[+b.md.slice(0,2),+b.md.slice(3,5)];return <div key={b.id} id={`b-${b.id}`} className="scroll-mt-20 rounded-lg target:ring-2 target:ring-indigo-400">
     <button onClick={()=>setOpen(isOpen?null:b.id)} className="w-full flex items-center gap-3 rounded-lg px-2 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800"><span className="w-8 text-right font-serif text-xl font-semibold text-indigo-600">{bd}</span><span className="flex-1 truncate text-sm">{b.name}</span>{b.md===todayMd&&<Cake size={14} className="text-indigo-600"/>}{b.gifts&&<Gift size={13} className="text-zinc-500"/>}<Pencil size={12} className="text-zinc-400"/></button>
     {isOpen&&<div className="space-y-2 p-2 border-t border-zinc-200 dark:border-zinc-800 mt-1"><input className="inp w-full" value={b.name} onChange={e=>up(b.id,{name:e.target.value})}/><DayMonth m={bm} d={bd} on={(m,d)=>up(b.id,{md:`${pad(m)}-${pad(d)}`})}/>
      <textarea className="inp w-full" rows={3} placeholder="🎁 Ideias de presente" value={b.gifts||""} onChange={e=>up(b.id,{gifts:e.target.value})}/>
      <div className="flex justify-between"><button className="btn" onClick={()=>setOpen(null)}>Fechar</button><button className="btn text-red-600" onClick={()=>{if(confirm(`Excluir ${b.name}?`))set(d=>({...d,birthdays:d.birthdays.filter(x=>x.id!==b.id)}))}}><Trash2 size={13}/>Excluir</button></div></div>}</div>})}</section>})}</div></div>}
