"use client";
import {useState} from "react";import {Plus,Trash2} from "lucide-react";import {useStore,uid} from "@/lib/store";
export default function ListPage({k,title,hint}:{k:string;title:string;hint:string}){
 const {data,set,ready}=useStore(),[t,setT]=useState("");if(!ready)return null;const items=data.lists[k]||[];
 const w=(f:(a:typeof items)=>typeof items)=>set(d=>({...d,lists:{...d.lists,[k]:f(d.lists[k]||[])}}));
 return <div className="max-w-2xl space-y-4"><h1 className="text-2xl font-bold">{title}</h1>
  <form className="flex gap-2" onSubmit={e=>{e.preventDefault();if(!t.trim())return;w(a=>[...a,{id:uid(),text:t,done:false}]);setT("")}}><input className="inp flex-1" placeholder={hint} value={t} onChange={e=>setT(e.target.value)}/><button className="btn btn-p"><Plus size={14}/></button></form>
  <div className="card space-y-2">{items.length===0&&<p className="text-sm opacity-60">Vazio por enquanto.</p>}{items.map(i=><div key={i.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={i.done} onChange={()=>w(a=>a.map(x=>x.id===i.id?{...x,done:!x.done}:x))}/><span className={`flex-1 ${i.done?"line-through opacity-50":""}`}>{i.text}</span><button onClick={()=>w(a=>a.filter(x=>x.id!==i.id))}><Trash2 size={14}/></button></div>)}</div></div>}
