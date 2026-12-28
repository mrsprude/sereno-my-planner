"use client";
import {useEffect,useState} from "react";import Habits from "./Habits";import Health from "./Health";import Market from "./Market";
const TABS=["Hábitos e saúde","Mercado e estoque"];
export default function HabitsTabs(){
 const [t,setT]=useState(0);useEffect(()=>{if(new URLSearchParams(location.search).get("t")==="mercado")setT(1)},[]);
 return <div className="max-w-5xl space-y-4"><h1 className="text-2xl md:text-3xl">Hábitos & Saúde</h1>
  <div className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">{TABS.map((n,i)=><button key={n} onClick={()=>setT(i)} className={`px-4 py-2 text-sm whitespace-nowrap ${t===i?"border-b-2 border-indigo-600 font-semibold":"opacity-60"}`}>{n}</button>)}</div>
  {t===0&&<div className="space-y-6"><Habits/><Health/></div>}{t===1&&<Market/>}</div>}
