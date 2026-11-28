"use client";
import {useState} from "react";import {Plus,Trash2} from "lucide-react";import {useStore,dstr} from "@/lib/store";
export default function Habits(){
 const {data,set,ready}=useStore(),[ym,setYm]=useState(dstr(new Date()).slice(0,7)),[n,setN]=useState("");if(!ready)return null;
 const [y,m]=ym.split("-").map(Number),dim=new Date(y,m,0).getDate(),H=data.habits,k=(h:string,d:number)=>`${h}|${ym}-${String(d).padStart(2,"0")}`;
 const w=(p:Partial<typeof H>)=>set(d=>({...d,habits:{...d.habits,...p}}));
 return <section className="space-y-3"><h1 className="text-2xl font-bold">Hábitos & Saúde</h1>
  <div className="flex gap-2 flex-wrap"><input type="month" className="inp" value={ym} onChange={e=>e.target.value&&setYm(e.target.value)}/>
   <input className="inp" placeholder="Novo hábito (água, treino…)" value={n} onChange={e=>setN(e.target.value)}/><button className="btn btn-p" onClick={()=>{const t=n.trim();if(!t||H.names.includes(t))return;w({names:[...H.names,t]});setN("")}}><Plus size={14}/></button></div>
  <div className="card overflow-x-auto !p-2"><table className="text-xs w-full"><thead><tr><th className="text-left p-1">Hábito</th>{Array.from({length:dim},(_,i)=><th key={i} className="px-0.5 font-normal">{i+1}</th>)}<th className="p-1">%</th></tr></thead>
   <tbody>{H.names.map(h=>{const c=Array.from({length:dim},(_,i)=>H.checks[k(h,i+1)]).filter(Boolean).length,p=Math.round(c/dim*100);return <tr key={h} className="border-t dark:border-zinc-800"><td className="p-1 whitespace-nowrap"><button className="mr-1 opacity-50" onClick={()=>w({names:H.names.filter(x=>x!==h)})}><Trash2 size={11}/></button>{h}</td>
    {Array.from({length:dim},(_,i)=><td key={i} className="text-center"><input type="checkbox" checked={!!H.checks[k(h,i+1)]} onChange={()=>w({checks:{...H.checks,[k(h,i+1)]:!H.checks[k(h,i+1)]}})}/></td>)}
    <td className="p-1 font-semibold text-indigo-600 dark:text-indigo-400">{p}%</td></tr>})}</tbody></table>{H.names.length===0&&<p className="text-sm opacity-60 p-2">Cadastre um hábito para começar.</p>}</div></section>}
