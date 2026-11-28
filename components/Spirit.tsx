"use client";
import {useState} from "react";import {Trash2} from "lucide-react";import {useStore,uid,dstr,Item} from "@/lib/store";
export default function Spirit(){
 const {data,set,ready}=useStore(),[day,setDay]=useState(dstr(new Date())),[ref,setRef]=useState(""),[rq,setRq]=useState("");if(!ready)return null;
 const S=data.spirit,w=(p:Partial<typeof S>)=>set(d=>({...d,spirit:{...d.spirit,...p}}));
 const List=({k,items}:{k:"bible"|"requests";items:Item[]})=><>{items.map(i=><div key={i.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={i.done} onChange={()=>w({[k]:S[k].map(x=>x.id===i.id?{...x,done:!x.done}:x)})}/><span className={`flex-1 ${i.done?(k==="bible"?"line-through opacity-50":"text-emerald-600 dark:text-emerald-400"):""}`}>{i.text}</span><button onClick={()=>w({[k]:S[k].filter(x=>x.id!==i.id)})}><Trash2 size={13}/></button></div>)}</>;
 const add=(k:"bible"|"requests",t:string,clr:()=>void)=>(e:React.FormEvent)=>{e.preventDefault();if(!t.trim())return;w({[k]:[...S[k],{id:uid(),text:t,done:false}]});clr()};
 return <div className="max-w-3xl space-y-4"><h1 className="text-2xl font-bold">Espiritualidade</h1>
  <section className="card space-y-2"><h2 className="font-semibold">📖 Leitura Bíblica ({S.bible.filter(x=>x.done).length}/{S.bible.length})</h2>
   <form className="flex gap-2" onSubmit={add("bible",ref,()=>setRef(""))}><input className="inp flex-1" placeholder="Livro / capítulo (ex.: Salmos 23)" value={ref} onChange={e=>setRef(e.target.value)}/><button className="btn btn-p">Adicionar</button></form><List k="bible" items={S.bible}/></section>
  <section className="card space-y-2"><div className="flex gap-2 items-center flex-wrap"><h2 className="font-semibold">🙏 Oração diária</h2><input type="date" className="inp" value={day} onChange={e=>e.target.value&&setDay(e.target.value)}/></div>
   <textarea className="inp w-full" rows={4} placeholder="Gratidão, intenções, o que ficou no coração hoje…" value={S.prayer[day]||""} onChange={e=>w({prayer:{...S.prayer,[day]:e.target.value}})}/></section>
  <section className="card space-y-2"><h2 className="font-semibold">🕊️ Mural de Pedidos</h2>
   <form className="flex gap-2" onSubmit={add("requests",rq,()=>setRq(""))}><input className="inp flex-1" placeholder="Pedido ou lembrete de oração" value={rq} onChange={e=>setRq(e.target.value)}/><button className="btn btn-p">Adicionar</button></form>
   <List k="requests" items={S.requests.filter(x=>!x.done)}/>{S.requests.some(x=>x.done)&&<><div className="text-xs font-semibold pt-2">✅ Orações respondidas</div><List k="requests" items={S.requests.filter(x=>x.done)}/></>}
   <p className="text-xs opacity-60">Marque o checkbox para registrar como “Oração respondida”.</p></section></div>}
