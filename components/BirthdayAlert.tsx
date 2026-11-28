"use client";
import Link from "next/link";import {Cake,Gift} from "lucide-react";import {useStore} from "@/lib/store";
export default function BirthdayAlert({month}:{month?:number}){
 const {data,ready}=useStore();if(!ready)return null;
 const mm=String((month??new Date().getMonth())+1).padStart(2,"0"),l=data.birthdays.filter(b=>b.md.startsWith(mm+"-")).sort((a,b)=>a.md.localeCompare(b.md));
 return <section className="card border-pink-300 dark:border-pink-800 bg-pink-50 dark:bg-pink-950/30 space-y-2"><h3 className="font-semibold flex gap-2 items-center"><Cake size={16}/>Aniversariantes do mês</h3>
  {l.length?l.map(b=><div key={b.id} className="flex justify-between gap-2 text-sm"><span>🎂 {b.name} — {b.md.slice(3)}/{mm}</span><Link className="underline flex items-center gap-1 shrink-0" href={`/aniversarios#b-${b.id}`}><Gift size={13}/>Ideias de presente</Link></div>):<p className="text-sm opacity-60">Ninguém neste mês.</p>}
  <Link href="/aniversarios" className="text-xs underline">Gerenciar aniversários</Link></section>}
