"use client";
import Link from "next/link";import BirthdayAlert from "./BirthdayAlert";import {useState} from "react";import {Plus,Trash2,Cake} from "lucide-react";
import {useStore,uid,dstr} from "@/lib/store";import {TaskCard} from "./Planner";
const A=[["/planejamento","Planejamento"],["/habitos","Hábitos & Saúde"],["/espiritualidade","Espiritualidade"],["/listas","Listas & Cultura"],["/aniversarios","Aniversários"],["/caderno","Caderno Livre"]];
export default function Dashboard(){
 const {data,set,ready}=useStore(),[t,setT]=useState(""),[tags,setTags]=useState(""),[bn,setBn]=useState(""),[bd,setBd]=useState("");
 if(!ready)return null;const now=new Date(),today=dstr(now),mm=String(now.getMonth()+1).padStart(2,"0");
 const todays=data.tasks.filter(x=>x.date===today),bds=data.birthdays.filter(b=>b.md.startsWith(mm+"-")).sort((a,b)=>a.md.localeCompare(b.md));
 return <div className="space-y-6 max-w-5xl">
  <section className="card bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950 dark:to-zinc-900">
   <h2 className="font-semibold mb-3">🎯 Objetivos e Focos de {now.getFullYear()}</h2>
   <div className="grid md:grid-cols-2 gap-3">{data.goals.map(g=><div key={g.id} className="rounded-lg border dark:border-zinc-700 p-3">
    <div className="flex justify-between gap-2"><b className="text-sm">{g.title}</b><button onClick={()=>set(d=>({...d,goals:d.goals.filter(x=>x.id!==g.id)}))}><Trash2 size={14}/></button></div>
    <div className="flex gap-1 my-1 flex-wrap">{g.tags.map(x=><span key={x} className="text-xs rounded-full bg-indigo-100 dark:bg-indigo-900 px-2">{x}</span>)}</div>
    <div className="flex items-center gap-2"><div className="h-2 flex-1 rounded bg-zinc-200 dark:bg-zinc-700"><div className="h-2 rounded bg-indigo-600" style={{width:g.progress+"%"}}/></div><span className="text-xs w-8">{g.progress}%</span></div>
    <input type="range" className="w-full" value={g.progress} onChange={e=>set(d=>({...d,goals:d.goals.map(x=>x.id===g.id?{...x,progress:+e.target.value}:x)}))}/></div>)}</div>
   <div className="flex gap-2 mt-3 flex-wrap"><input className="inp flex-1 min-w-40" placeholder="Novo objetivo" value={t} onChange={e=>setT(e.target.value)}/><input className="inp" placeholder="tags, separadas, por vírgula" value={tags} onChange={e=>setTags(e.target.value)}/>
    <button className="btn btn-p" onClick={()=>{if(!t.trim())return;set(d=>({...d,goals:[...d.goals,{id:uid(),title:t,progress:0,tags:tags.split(",").map(s=>s.trim()).filter(Boolean)}]}));setT("");setTags("")}}><Plus size={14}/>Adicionar</button></div>
  </section>
  <div className="grid grid-cols-2 md:grid-cols-6 gap-3">{A.map(([h,l])=><Link key={h} href={h} className="card text-center text-sm font-medium hover:border-indigo-500">{l}</Link>)}</div>
  <div className="grid md:grid-cols-2 gap-4">
   <section className="card space-y-2"><h3 className="font-semibold">Resumo de hoje ({todays.filter(x=>x.done).length}/{todays.length})</h3>{todays.length?todays.map(x=><TaskCard key={x.id} t={x}/>):<p className="text-sm opacity-60">Nada agendado.</p>}</section>
   <BirthdayAlert/></div></div>}
