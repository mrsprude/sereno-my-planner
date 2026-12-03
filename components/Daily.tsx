"use client";
import {useState} from "react";import {RefreshCw} from "lucide-react";import {VERSES,MESSAGES} from "@/lib/quotes";
const doy=()=>{const n=new Date();return Math.floor((+new Date(n.getFullYear(),n.getMonth(),n.getDate())-+new Date(n.getFullYear(),0,0))/864e5)};
export default function Daily(){
 const [v,setV]=useState(0),[m,setM]=useState(0),d=doy(),ve=VERSES[(d+v)%VERSES.length],me=MESSAGES[(d*2+m)%MESSAGES.length];
 return <div className="grid md:grid-cols-2 gap-5">
  <section className="card bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-900 space-y-3"><div className="flex justify-between items-center"><div className="eyebrow">Versículo do dia</div><button onClick={()=>setV(v+1)} title="Outro versículo" aria-label="Outro versículo"><RefreshCw size={13}/></button></div>
   <blockquote className="font-serif text-lg leading-snug">“{ve[0]}”</blockquote><div className="text-sm text-zinc-600 dark:text-zinc-300">{ve[1]} · ARC</div></section>
  <section className="card space-y-3"><div className="flex justify-between items-center"><div className="eyebrow">Mensagem do dia</div><button onClick={()=>setM(m+1)} title="Outra mensagem" aria-label="Outra mensagem"><RefreshCw size={13}/></button></div>
   <p className="font-serif text-lg leading-snug">{me}</p></section></div>}
