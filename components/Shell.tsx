"use client";
import Link from "next/link";import {usePathname} from "next/navigation";import {useState,useRef,useEffect} from "react";
import {BookOpen,LayoutGrid,CalendarDays,HeartPulse,Sparkles,ListChecks,NotebookPen,Cake,Palette,Menu,Sun,Moon,Download,Upload} from "lucide-react";
import Account from "./Account";import InstallApp from "./InstallApp";import WhatsNew from "./WhatsNew";import Notifier from "./Notifier";import {useStore} from "@/lib/store";import {StickerDrawer} from "@/lib/sticker";import {supabase} from "@/lib/supabase";import Welcome from "./Welcome";import GuideTour from "./GuideTour";
const N=[["/","Índice Central",LayoutGrid],["/planejamento","Planejamento",CalendarDays],["/habitos","Hábitos & Saúde",HeartPulse],["/espiritualidade","Espiritualidade",Sparkles],["/listas","Listas & Cultura",ListChecks],["/moodboard","Moodboard",Palette],["/aniversarios","Aniversários",Cake],["/caderno","Caderno Livre",NotebookPen]] as const;
export default function Shell({children}:{children:React.ReactNode}){
 const p=usePathname(),[o,setO]=useState(false),{dark,toggleDark,exportJson,importJson,user,authReady,ready}=useStore(),ref=useRef<HTMLInputElement>(null);
 useEffect(()=>{const h=(e:any)=>setO(!!e.detail);addEventListener("planner:menu",h);return()=>removeEventListener("planner:menu",h)},[]);
 if(supabase&&(!ready||!authReady))return <div className="grid min-h-screen place-items-center text-sm text-zinc-500">Carregando…</div>;
 if(supabase&&!user)return <Welcome/>;
 const Logo=<div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-600 text-white"><BookOpen size={20}/></div><div><div className="font-serif text-lg font-semibold leading-tight">Planner</div><div className="text-xs text-zinc-500">Digital & Interativo</div></div></div>;
 return <div className="min-h-screen md:flex">
  <header className="md:hidden flex items-center gap-3 p-3 border-b border-zinc-200 dark:border-zinc-800"><button className="btn" onClick={()=>setO(!o)} aria-label="Menu"><Menu size={16}/></button>{Logo}</header>
  <aside className={`${o?"flex":"hidden"} md:flex w-full md:w-72 shrink-0 flex-col border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 md:sticky md:top-0 md:h-screen md:overflow-y-auto`}>
   <div className="hidden md:block px-2 py-4">{Logo}</div>
   <nav className="mt-2 flex-1 space-y-1">{N.map(([h,l,I])=>{const a=h==="/"?p==="/":p.startsWith(h);return <Link key={h} href={h} data-tour={"nav-"+h.slice(1)} onClick={()=>setO(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] ${a?"bg-zinc-100 dark:bg-zinc-800 font-medium":"hover:bg-zinc-100/70 dark:hover:bg-zinc-900"}`}><I size={17} className={a?"text-indigo-600":"text-indigo-500/80"}/>{l}</Link>})}</nav>
   <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-3">
    <GuideTour/><Notifier/><WhatsNew/><InstallApp/><Account/><div className="grid grid-cols-2 gap-2"><button className="btn justify-center" onClick={exportJson}><Download size={14}/>Exportar</button><button className="btn justify-center" onClick={()=>ref.current?.click()}><Upload size={14}/>Importar</button></div>
    <input ref={ref} type="file" accept="application/json" hidden onChange={e=>{const f=e.target.files?.[0];if(f)importJson(f);e.target.value=""}}/>
    <div className="flex items-center justify-between px-1 text-sm text-zinc-500">Aparência<button className="btn !rounded-full !p-2" onClick={toggleDark} aria-label="Alternar tema">{dark?<Sun size={14}/>:<Moon size={14}/>}</button></div></div></aside>
  <main className="flex-1 min-w-0 p-5 md:p-10">{children}</main><StickerDrawer/></div>}
