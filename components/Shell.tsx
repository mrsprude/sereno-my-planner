"use client";
import Link from "next/link";import {usePathname} from "next/navigation";import {useState,useRef} from "react";
import {Home,CalendarDays,HeartPulse,Sparkles,ListChecks,NotebookPen,Cake,Menu,Sun,Moon,Download,Upload} from "lucide-react";
import {useStore} from "@/lib/store";import {StickerDrawer} from "@/lib/sticker";
const N=[["/","Índice Central",Home],["/planejamento","Planejamento",CalendarDays],["/habitos","Hábitos & Saúde",HeartPulse],["/espiritualidade","Espiritualidade",Sparkles],["/listas","Listas & Cultura",ListChecks],["/aniversarios","Aniversários",Cake],["/caderno","Caderno Livre",NotebookPen]] as const;
export default function Shell({children}:{children:React.ReactNode}){
 const p=usePathname(),[o,setO]=useState(false),{dark,toggleDark,exportJson,importJson}=useStore(),ref=useRef<HTMLInputElement>(null);
 return <div className="min-h-screen md:flex">
  <header className="md:hidden flex items-center gap-2 p-3 border-b dark:border-zinc-800"><button className="btn" onClick={()=>setO(!o)} aria-label="Menu"><Menu size={16}/></button><b>Planner</b></header>
  <aside className={`${o?"block":"hidden"} md:block md:w-60 shrink-0 border-r dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 md:sticky md:top-0 md:h-screen flex-col`}>
   <div className="hidden md:block text-lg font-bold px-2 py-3">📓 Planner</div>
   <nav className="space-y-1">{N.map(([h,l,I])=><Link key={h} href={h} onClick={()=>setO(false)} className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${(h==="/"?p==="/":p.startsWith(h))?"bg-indigo-600 text-white":"hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}><I size={16}/>{l}</Link>)}</nav>
   <div className="mt-4 grid gap-2">
    <button className="btn" onClick={toggleDark}>{dark?<Sun size={14}/>:<Moon size={14}/>}{dark?"Modo Claro":"Modo Escuro"}</button>
    <button className="btn" onClick={exportJson}><Download size={14}/>Exportar JSON</button>
    <button className="btn" onClick={()=>ref.current?.click()}><Upload size={14}/>Importar JSON</button>
    <input ref={ref} type="file" accept="application/json" hidden onChange={e=>{const f=e.target.files?.[0];if(f)importJson(f);e.target.value=""}}/>
   </div></aside>
  <main className="flex-1 p-4 md:p-8 min-w-0">{children}</main><StickerDrawer/></div>}
