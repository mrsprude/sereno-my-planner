"use client";
import {useState,useEffect} from "react";import {Trash2} from "lucide-react";import {useStore,uid} from "@/lib/store";
export default function Birthdays(){
 const {data,set,ready}=useStore(),[f,setF]=useState({name:"",date:"",gifts:""});
 useEffect(()=>{if(ready&&location.hash)document.querySelector(location.hash)?.scrollIntoView({block:"center"})},[ready]);
 if(!ready)return null;
 const up=(id:string,p:object)=>set(d=>({...d,birthdays:d.birthdays.map(b=>b.id===id?{...b,...p}:b)}));
 return <div className="max-w-3xl space-y-4"><h1 className="text-2xl font-bold">Aniversários & Presentes</h1>
  <form className="card grid gap-2" onSubmit={e=>{e.preventDefault();if(!f.name.trim()||!f.date)return;set(d=>({...d,birthdays:[...d.birthdays,{id:uid(),name:f.name,md:f.date.slice(5),gifts:f.gifts}]}));setF({name:"",date:"",gifts:""})}}>
   <div className="flex gap-2"><input className="inp flex-1" placeholder="Nome" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input className="inp" type="date" value={f.date} onChange={e=>setF({...f,date:e.target.value})}/></div>
   <textarea className="inp" rows={2} placeholder="Ideias de presente (uma por linha)" value={f.gifts} onChange={e=>setF({...f,gifts:e.target.value})}/><button className="btn btn-p w-fit">Cadastrar</button></form>
  {[...data.birthdays].sort((a,b)=>a.md.localeCompare(b.md)).map(b=><div key={b.id} id={`b-${b.id}`} className="card scroll-mt-20 target:ring-2 target:ring-pink-500 space-y-2">
   <div className="flex justify-between"><b>🎂 {b.name} <span className="font-normal text-sm opacity-60">{b.md.slice(3)}/{b.md.slice(0,2)}</span></b><button onClick={()=>set(d=>({...d,birthdays:d.birthdays.filter(x=>x.id!==b.id)}))}><Trash2 size={14}/></button></div>
   <textarea className="inp w-full" rows={3} placeholder="🎁 Ideias de presente" value={b.gifts||""} onChange={e=>up(b.id,{gifts:e.target.value})}/></div>)}</div>}
