"use client";
import {useState} from "react";import {Plus,Copy,Trash2,FileText,FolderKanban} from "lucide-react";import {useStore,uid} from "@/lib/store";import {Placed,useStickers} from "@/lib/sticker";
const BG:Record<string,React.CSSProperties>={
 branco:{},
 pautado:{backgroundImage:"repeating-linear-gradient(transparent,transparent 27px,rgba(148,163,184,.5) 28px)",lineHeight:"28px"},
 pontilhado:{backgroundImage:"radial-gradient(rgba(148,163,184,.8) 1px,transparent 1px)",backgroundSize:"20px 20px"},
 quadriculado:{backgroundImage:"linear-gradient(rgba(148,163,184,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.35) 1px,transparent 1px)",backgroundSize:"24px 24px"}};
const FICHA="Objetivo:\n\nPrazo:\n\nResponsáveis / recursos:\n\nPróximos passos:\n- \n";
export default function Notebook(){
 const {data,set,ready}=useStore(),sk=useStickers(),[sel,setSel]=useState<string|null>(null);if(!ready)return null;
 const P=data.pages,p=P.find(x=>x.id===sel)||P[0],k="page:"+p?.id;
 const add=(kind:string)=>{const id=uid();set(d=>({...d,pages:[...d.pages,{id,kind,title:kind==="projeto"?"Nova ficha de projeto":"Nova página",bg:kind==="projeto"?"quadriculado":"pautado",text:kind==="projeto"?FICHA:""}]}));setSel(id)};
 const dup=()=>{const id=uid();set(d=>({...d,pages:[...d.pages,{...p,id,title:p.title+" (cópia)"}],stickers:{...d.stickers,["page:"+id]:[...(d.stickers[k]||[])]}}));setSel(id)};
 const up=(x:object)=>set(d=>({...d,pages:d.pages.map(y=>y.id===p.id?{...y,...x}:y)}));
 return <div className="max-w-6xl space-y-4"><h1 className="text-2xl font-bold">Caderno Livre</h1>
  <div className="grid md:grid-cols-[220px_1fr] gap-4"><div className="space-y-2">
   <div className="flex gap-2"><button className="btn btn-p flex-1" onClick={()=>add("pagina")}><Plus size={14}/>Página</button><button className="btn flex-1" onClick={()=>add("projeto")}><Plus size={14}/>Ficha</button></div>
   {P.map(x=><button key={x.id} onClick={()=>setSel(x.id)} className={`w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-left ${x.id===p?.id?"bg-indigo-600 text-white":"hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>{x.kind==="projeto"?<FolderKanban size={14}/>:<FileText size={14}/>}<span className="truncate">{x.title||"Sem título"}</span></button>)}{!P.length&&<p className="text-sm opacity-60">Crie sua primeira página ou ficha.</p>}</div>
  {p&&<div {...sk.drop(k)} className="card space-y-2"><div className="flex gap-2 flex-wrap items-center"><input className="inp flex-1 min-w-40 font-semibold" value={p.title} onChange={e=>up({title:e.target.value})}/>
   <select className="inp dark:bg-zinc-900" value={p.bg} onChange={e=>up({bg:e.target.value})}>{Object.keys(BG).map(b=><option key={b}>{b}</option>)}</select>
   {sk.active&&<button className="btn" onClick={()=>sk.add(k,sk.active!)}>📌 Colar</button>}<button className="btn" onClick={dup}><Copy size={14}/>Duplicar</button><button className="btn" onClick={()=>{set(d=>({...d,pages:d.pages.filter(x=>x.id!==p.id)}));setSel(null)}}><Trash2 size={14}/></button></div>
   <Placed k={k}/><textarea className="inp w-full min-h-[480px] !p-3 leading-7" style={{...BG[p.bg],backgroundAttachment:"local"}} placeholder="Escreva livremente…" value={p.text} onChange={e=>up({text:e.target.value})}/></div>}</div></div>}
