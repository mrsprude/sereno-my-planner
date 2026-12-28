"use client";
import {useState} from "react";import {Trash2,Minus,Plus} from "lucide-react";import {useStore,uid,dstr,ShopItem,StockItem} from "@/lib/store";
const SC=["Alimentos","Produtos de limpeza","Produtos de higiene","Cosméticos"],CAT=["Hortifruti","Mercearia","Açougue e peixes","Laticínios e frios","Padaria","Bebidas","Limpeza e higiene","Outros"];
const MAP:Record<string,string>={"Alimentos":"Mercearia","Produtos de limpeza":"Limpeza e higiene","Produtos de higiene":"Limpeza e higiene","Cosméticos":"Limpeza e higiene"};
const num=(v:string)=>Math.max(0,Math.floor(+v||0));
export default function Market(){
 const {data,set,ready}=useStore(),[nf,setNf]=useState({name:"",cat:SC[0],qty:"1",min:"1",expiry:""}),[sf,setSf]=useState({text:"",qty:"",cat:CAT[0]});if(!ready)return null;
 const H=data.health,w=(p:Partial<typeof H>)=>set(d=>({...d,health:{...d.health,...p}})),shop=H.shop||[],stock=H.stock||[];
 const sw=(f:(l:ShopItem[])=>ShopItem[])=>w({shop:f(shop)}),tw=(f:(l:StockItem[])=>StockItem[])=>w({stock:f(stock)}),up=(id:string,p:Partial<StockItem>)=>tw(l=>l.map(x=>x.id===id?{...x,...p}:x));
 const today=dstr(new Date()),left=(e?:string)=>e?Math.round((Date.parse(e+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/864e5):null;
 const inList=(n:string)=>shop.some(i=>!i.done&&i.text.toLowerCase()===n.toLowerCase()),toList=(p:StockItem)=>{if(!inList(p.name))sw(l=>[...l,{id:uid(),text:p.name,qty:"",cat:MAP[p.cat]||"Outros",done:false}])};
 const low=(p:StockItem)=>p.qty<=p.min,exp=(p:StockItem)=>{const l=left(p.expiry);return l!==null&&l<=30?l:null};
 const alerts=stock.filter(p=>low(p)||exp(p)!==null);
 const badge="rounded-full px-2 py-0.5 text-xs whitespace-nowrap";
 return <div className="space-y-6"><div><div className="eyebrow">Casa</div><h2 className="text-2xl md:text-3xl">Mercado e estoque</h2><p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">Cadastre o que comprou com a validade. Com as notificações ativadas, você é avisada 30 dias antes de vencer e quando o estoque chegar ao mínimo.</p></div>
  {alerts.length>0&&<section className="card border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/20 space-y-2"><h3 className="text-lg">⚠️ Atenção ({alerts.length})</h3>{alerts.map(p=>{const l=exp(p);return <div key={p.id} className="flex flex-wrap items-center gap-2 text-sm"><b>{p.name}</b>{l!==null&&<span className="text-amber-700 dark:text-amber-300">{l<0?"vencido":l===0?"vence hoje":`vence em ${l} dias`}</span>}{low(p)&&<span className="text-red-600">estoque baixo ({p.qty})</span>}{low(p)&&(inList(p.name)?<span className="text-xs text-zinc-500">✓ já na lista</span>:<button className="btn !py-0.5 text-xs" onClick={()=>toList(p)}>+ Lista de mercado</button>)}</div>})}</section>}
  <section className="card space-y-3"><h3 className="text-lg">📦 Estoque da casa</h3>
   <form className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto_auto_auto] items-end" onSubmit={e=>{e.preventDefault();if(!nf.name.trim())return;tw(l=>[...l,{id:uid(),name:nf.name.trim(),cat:nf.cat,qty:num(nf.qty),min:num(nf.min),expiry:nf.expiry||undefined}]);setNf({...nf,name:"",qty:"1",expiry:""})}}>
    <input className="inp" placeholder="Produto (ex.: pasta de dente)" value={nf.name} onChange={e=>setNf({...nf,name:e.target.value})}/>
    <select className="inp dark:bg-zinc-900" value={nf.cat} onChange={e=>setNf({...nf,cat:e.target.value})}>{SC.map(c=><option key={c}>{c}</option>)}</select>
    <label className="text-xs text-zinc-500">Qtd.<input type="number" min={0} className="inp w-16 block" value={nf.qty} onChange={e=>setNf({...nf,qty:e.target.value})}/></label>
    <label className="text-xs text-zinc-500">Avisar em<input type="number" min={0} className="inp w-16 block" value={nf.min} onChange={e=>setNf({...nf,min:e.target.value})}/></label>
    <label className="text-xs text-zinc-500">Validade<input type="date" className="inp block" value={nf.expiry} onChange={e=>setNf({...nf,expiry:e.target.value})}/></label><button className="btn btn-p">Adicionar</button></form>
   {stock.length===0&&<p className="text-sm text-zinc-500">Nenhum produto ainda.</p>}
   {SC.filter(c=>stock.some(p=>p.cat===c)).map(c=><div key={c} className="space-y-2"><div className="text-xs font-semibold text-zinc-500">{c}</div>
    {stock.filter(p=>p.cat===c).map(p=>{const l=exp(p);return <div key={p.id} className="flex flex-wrap items-center gap-2 text-sm"><span className="flex-1 min-w-32">{p.name}</span>
     <span className="inline-flex items-center gap-1"><button className="btn !p-1" aria-label="Usei um" onClick={()=>up(p.id,{qty:Math.max(0,p.qty-1)})}><Minus size={12}/></button><b className="w-6 text-center">{p.qty}</b><button className="btn !p-1" aria-label="Adicionar um" onClick={()=>up(p.id,{qty:p.qty+1})}><Plus size={12}/></button></span>
     <label className="flex items-center gap-1 text-xs text-zinc-500">avisar em<input type="number" min={0} className="inp w-14 !py-0.5" value={p.min} onChange={e=>up(p.id,{min:num(e.target.value)})}/></label>
     <input type="date" className="inp !py-0.5 text-xs" value={p.expiry||""} onChange={e=>up(p.id,{expiry:e.target.value||undefined})}/>
     {l!==null&&<span className={`${badge} ${l<0?"bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200":"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"}`}>{l<0?"Vencido":l===0?"Vence hoje":`Vence em ${l}d`}</span>}
     {low(p)&&<span className={`${badge} bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200`}>Estoque baixo</span>}{low(p)&&!inList(p.name)&&<button className="btn !py-0.5 text-xs" onClick={()=>toList(p)}>+ Lista</button>}
     <button onClick={()=>tw(x=>x.filter(y=>y.id!==p.id))} aria-label="Excluir"><Trash2 size={13}/></button></div>})}</div>)}</section>
  <section className="card space-y-3"><div className="flex items-center justify-between flex-wrap gap-2"><h3 className="text-lg">🛒 Lista de mercado <span className="font-sans text-xs font-normal text-zinc-500">{shop.filter(i=>i.done).length}/{shop.length} comprados</span></h3>
   <div className="flex gap-2"><button className="btn !py-1 text-xs" onClick={()=>navigator.clipboard?.writeText(CAT.filter(c=>shop.some(i=>i.cat===c&&!i.done)).map(c=>`${c}:\n`+shop.filter(i=>i.cat===c&&!i.done).map(i=>`- ${i.text}${i.qty?` (${i.qty})`:""}`).join("\n")).join("\n\n"))}>Copiar lista</button><button className="btn !py-1 text-xs" onClick={()=>sw(l=>l.filter(i=>!i.done))}>Limpar comprados</button></div></div>
   <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();if(!sf.text.trim())return;sw(l=>[...l,{id:uid(),text:sf.text.trim(),qty:sf.qty.trim(),cat:sf.cat,done:false}]);setSf({...sf,text:"",qty:""})}}>
    <input className="inp flex-1 min-w-36" placeholder="Item (ex.: arroz)" value={sf.text} onChange={e=>setSf({...sf,text:e.target.value})}/><input className="inp w-28" placeholder="Qtd. (ex.: 2 kg)" value={sf.qty} onChange={e=>setSf({...sf,qty:e.target.value})}/>
    <select className="inp dark:bg-zinc-900" value={sf.cat} onChange={e=>setSf({...sf,cat:e.target.value})}>{CAT.map(c=><option key={c}>{c}</option>)}</select><button className="btn btn-p">Adicionar</button></form>
   {shop.length===0&&<p className="text-sm text-zinc-500">Monte a lista de compras. Marque os itens conforme for comprando.</p>}
   {CAT.filter(c=>shop.some(i=>i.cat===c)).map(c=><div key={c} className="space-y-1"><div className="text-xs font-semibold text-zinc-500">{c}</div>
    {shop.filter(i=>i.cat===c).map(i=><div key={i.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={i.done} onChange={()=>sw(l=>l.map(x=>x.id===i.id?{...x,done:!x.done}:x))}/><span className={`flex-1 ${i.done?"line-through opacity-50":""}`}>{i.text}</span>{i.qty&&<span className="text-xs text-zinc-500">{i.qty}</span>}<button onClick={()=>sw(l=>l.filter(x=>x.id!==i.id))} aria-label="Excluir"><Trash2 size={13}/></button></div>)}</div>)}</section></div>}
