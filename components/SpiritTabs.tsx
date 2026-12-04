"use client";
import {useState} from "react";import Spirit from "./Spirit";import {BibleTracker,BookTracker} from "./Reading";
const TABS=["Dia a dia","Leitura da Bíblia","Livros"];
export default function SpiritTabs(){
 const [t,setT]=useState(0);
 return <div className="max-w-3xl space-y-4"><h1 className="text-2xl md:text-3xl">Espiritualidade</h1>
  <div className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">{TABS.map((n,i)=><button key={n} onClick={()=>setT(i)} className={`px-4 py-2 text-sm whitespace-nowrap ${t===i?"border-b-2 border-indigo-600 font-semibold":"opacity-60"}`}>{n}</button>)}</div>
  {t===0&&<Spirit/>}{t===1&&<BibleTracker/>}{t===2&&<BookTracker/>}</div>}
