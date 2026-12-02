"use client";
import {createContext,useContext,useState,ReactNode} from "react";
import {Target,Star,Trophy,Flame,Smile,Frown,Meh,Heart,AlertTriangle,Bell,Pin,Clock,Cake,Gift,Plane,PartyPopper,Sparkles,Flower2,Sun,Moon,Leaf,Check,X,Smile as S2} from "lucide-react";
import {useStore} from "./store";
const L=(id:string,cat:string,I:any,c:string)=>({id,cat,I,c});
export const STK=[L("meta","Metas",Target,"bg-indigo-500"),L("estrela","Metas",Star,"bg-amber-500"),L("trofeu","Metas",Trophy,"bg-yellow-600"),L("fogo","Metas",Flame,"bg-orange-500"),L("ok","Metas",Check,"bg-emerald-500"),
 L("feliz","Humor",Smile,"bg-emerald-500"),L("neutro","Humor",Meh,"bg-slate-500"),L("triste","Humor",Frown,"bg-sky-600"),L("amor","Humor",Heart,"bg-rose-500"),
 L("alerta","Alertas",AlertTriangle,"bg-red-500"),L("sino","Alertas",Bell,"bg-fuchsia-500"),L("pin","Alertas",Pin,"bg-red-600"),L("relogio","Alertas",Clock,"bg-cyan-600"),
 L("bolo","Datas especiais",Cake,"bg-pink-500"),L("presente","Datas especiais",Gift,"bg-purple-500"),L("viagem","Datas especiais",Plane,"bg-sky-500"),L("festa","Datas especiais",PartyPopper,"bg-orange-400"),
 L("brilho","Decoração",Sparkles,"bg-violet-500"),L("flor","Decoração",Flower2,"bg-pink-400"),L("sol","Decoração",Sun,"bg-amber-400"),L("lua","Decoração",Moon,"bg-indigo-700"),L("folha","Decoração",Leaf,"bg-green-600")];
export const Sticker=({id,size=22}:{id:string;size?:number})=>{const s=STK.find(x=>x.id===id);if(!s)return null;const I=s.I;return <span className={`inline-grid place-items-center rounded-full text-white shadow ${s.c}`} style={{width:size,height:size}}><I size={size*.6}/></span>};
const C=createContext<{active:string|null;setActive:(s:string|null)=>void;open:boolean;setOpen:(b:boolean)=>void}>(null as any);
export const useStk=()=>useContext(C);
export function StkProvider({children}:{children:ReactNode}){const [active,setActive]=useState<string|null>(null),[open,setOpen]=useState(false);return <C.Provider value={{active,setActive,open,setOpen}}>{children}</C.Provider>}
export function useStickers(){
 const {data,set}=useStore(),{active}=useStk();
 const add=(k:string,id:string)=>set(d=>({...d,stickers:{...d.stickers,[k]:[...(d.stickers[k]||[]),id]}}));
 const rm=(k:string,i:number)=>set(d=>({...d,stickers:{...d.stickers,[k]:(d.stickers[k]||[]).filter((_,j)=>j!==i)}}));
 const drop=(k:string)=>({onDragOver:(e:React.DragEvent)=>e.preventDefault(),onDrop:(e:React.DragEvent)=>{e.preventDefault();const t=e.dataTransfer.getData("task");if(t&&k.startsWith("day:")){set(d=>({...d,tasks:d.tasks.map(x=>x.id===t?{...x,date:k.slice(4)}:x)}));return}const s=e.dataTransfer.getData("sticker");if(s)add(k,s)}});
 return {data,active,add,rm,drop}}
export function Placed({k}:{k:string}){const {data,rm}=useStickers();const l=data.stickers[k]||[];return l.length?<span className="flex flex-wrap gap-1">{l.map((s,i)=><span key={i} role="button" title="Clique para remover" onClick={e=>{e.stopPropagation();rm(k,i)}}><Sticker id={s} size={20}/></span>)}</span>:null}
export function StickerDrawer(){
 const {active,setActive,open,setOpen}=useStk();
 return <><button onClick={()=>setOpen(!open)} className="fixed bottom-4 right-4 z-40 btn btn-p shadow-lg" aria-label="Stickers">{open?<X size={14}/>:<Sparkles size={14}/>}Stickers</button>
  {open&&<aside className="fixed right-0 top-0 z-30 h-full w-64 overflow-y-auto border-l dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 pb-16 shadow-xl">
   <b>Stickers</b><p className="text-xs opacity-60 mb-2">Arraste para um dia ou página, ou clique para selecionar e use o 📌 no destino.</p>
   {active&&<button className="btn mb-2 text-xs" onClick={()=>setActive(null)}>Selecionado <Sticker id={active} size={18}/> · limpar</button>}
   {[...new Set(STK.map(s=>s.cat))].map(c=><div key={c} className="mb-3"><div className="text-xs font-semibold mb-1">{c}</div><div className="flex flex-wrap gap-2">{STK.filter(s=>s.cat===c).map(s=><button key={s.id} draggable onDragStart={e=>e.dataTransfer.setData("sticker",s.id)} onClick={()=>setActive(active===s.id?null:s.id)} className={`rounded-full p-0.5 ${active===s.id?"ring-2 ring-indigo-500":""}`}><Sticker id={s.id} size={30}/></button>)}</div></div>)}</aside>}</>}
