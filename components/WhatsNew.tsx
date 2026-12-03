"use client";
import {useEffect,useState} from "react";import {Sparkles,X} from "lucide-react";import {RELEASES} from "@/lib/changelog";import {useStore} from "@/lib/store";
const KEY="planner:seen-release";
export default function WhatsNew(){
 const [open,setOpen]=useState(false),[all,setAll]=useState(false),[unseen,setUnseen]=useState(false),latest=RELEASES[0],{data}=useStore();
 useEffect(()=>{try{if(data.settings?.guide&&localStorage.getItem(KEY)!==latest.id){setUnseen(true);setOpen(true)}}catch{}},[latest.id,data.settings?.guide]);
 const close=()=>{setOpen(false);setAll(false);setUnseen(false);try{localStorage.setItem(KEY,latest.id)}catch{}};
 return <><button className="btn w-full justify-center relative" onClick={()=>setOpen(true)}><Sparkles size={14}/>Novidades{unseen&&<span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-indigo-600"/>}</button>
  {open&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={close}><div className="card w-full max-w-md max-h-[85vh] overflow-y-auto space-y-4" onClick={e=>e.stopPropagation()}>
   <div className="flex justify-between items-start"><div><div className="eyebrow">Novidades</div><h2 className="text-2xl">{all?"Todas as novidades":latest.title}</h2></div><button onClick={close} aria-label="Fechar"><X size={16}/></button></div>
   {(all?RELEASES:[latest]).map(r=><div key={r.id} className="space-y-3">{all&&<div className="text-sm font-semibold border-t border-zinc-200 dark:border-zinc-800 pt-3">{r.title} <span className="font-normal text-zinc-500">· {r.date}</span></div>}
    {r.items.map(i=><div key={i.title} className="flex gap-3"><span className="text-xl leading-none">{i.icon}</span><div><div className="font-medium text-sm">{i.title}</div><p className="text-sm text-zinc-600 dark:text-zinc-300">{i.text}</p></div></div>)}</div>)}
   <div className="flex justify-between items-center gap-2"><button className="text-sm underline text-zinc-500" onClick={()=>setAll(!all)}>{all?"Ver só a mais recente":"Ver todas as novidades"}</button><button className="btn btn-p" onClick={close}>Entendi</button></div></div></div>}</>}
