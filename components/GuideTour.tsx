"use client";
import {useEffect,useState} from "react";import {usePathname,useRouter} from "next/navigation";import {HelpCircle} from "lucide-react";
import {useStore} from "@/lib/store";import {supabase} from "@/lib/supabase";import {RELEASES} from "@/lib/changelog";
type Step={path:string;sel:string;side?:boolean;t:string;x:string;fb?:string};
const STEPS:Step[]=[
 {path:"/",sel:"goals",t:"Seus objetivos do ano",x:"Aqui você cadastra os grandes objetivos, com tag e data limite, e acompanha o progresso de cada um."},
 {path:"/",sel:"nav-planejamento",side:true,t:"Vá para o Planejamento",x:"É aqui que a sua rotina acontece. Clique em Próximo e vamos abrir esta aba."},
 {path:"/planejamento",sel:"plan-tabs",t:"Escolha a visão",x:"Alterne entre a visão Anual, Mensal, Semanal e Diária com um clique."},
 {path:"/planejamento",sel:"task-form",t:"Crie uma tarefa",x:"Informe título, data, horário (24 horas) e categoria e clique em Criar tarefa. Ela aparece sozinha nas visões Semanal e Diária. Para mudar de dia, arraste o card pelo ícone ⋮⋮."},
 {path:"/planejamento",sel:"sync",t:"Sincronize a agenda",x:"Use o link do Google Agenda ou baixe o arquivo .ics para importar no Apple Calendar, Outlook e outros."},
 {path:"/planejamento",sel:"install",side:true,t:"Instale o aplicativo",x:"Clique em Instalar app para ter o planner na tela do seu aparelho.",fb:"Para instalar: no computador (Chrome ou Edge), use o ícone de instalar na barra de endereço. No Android (Chrome), toque no menu ⋮ e em Instalar app. No iPhone (Safari), toque em Compartilhar e em Adicionar à Tela de Início."},
 {path:"/planejamento",sel:"notify",side:true,t:"Ative as notificações",x:"Marque esta opção para ser avisada das tarefas com horário, direto no aparelho. Funciona com o planner aberto."},
 {path:"/planejamento",sel:"guide-btn",side:true,t:"Tudo pronto!",x:"Use o botão Guia de uso sempre que quiser rever este passeio. Bom planejamento!"}];
const cl=(v:number,a:number,b:number)=>Math.min(Math.max(v,a),Math.max(a,b));
type R={x:number;y:number;w:number;h:number};
export default function GuideTour(){
 const {data,set,ready,sync}=useStore(),path=usePathname(),router=useRouter(),[open,setOpen]=useState(false),[s,setS]=useState(0),[auto,setAuto]=useState(false),[rect,setRect]=useState<R|null>(null),[miss,setMiss]=useState(false),st=STEPS[s];
 useEffect(()=>{if(ready&&!auto&&!data.settings?.guide&&(!supabase||sync==="sincronizado")){setAuto(true);setS(0);setOpen(true)}},[ready,sync,auto,data.settings?.guide]);
 useEffect(()=>{if(!open)return;setMiss(false);setRect(null);if(path!==st.path)router.push(st.path);
  dispatchEvent(new CustomEvent("planner:menu",{detail:!!st.side&&innerWidth<768}));
  let first=true;
  const measure=()=>{const el=document.querySelector(`[data-tour="${st.sel}"]`) as HTMLElement|null;if(!el||el.getBoundingClientRect().width===0){setRect(null);return}
   if(first){first=false;el.scrollIntoView({block:"center",behavior:"smooth"})}
   const r=el.getBoundingClientRect(),n={x:r.left,y:r.top,w:r.width,h:r.height};setRect(p=>p&&p.x===n.x&&p.y===n.y&&p.w===n.w&&p.h===n.h?p:n)};
  measure();const i=setInterval(measure,250),to=setTimeout(()=>setMiss(true),1200);return()=>{clearInterval(i);clearTimeout(to)}},[open,s,path]);
 const done=()=>{setOpen(false);dispatchEvent(new CustomEvent("planner:menu",{detail:false}));try{localStorage.setItem("planner:seen-release",RELEASES[0].id)}catch{}if(!data.settings?.guide)set(d=>({...d,settings:{...d.settings,guide:true}}))};
 const vw=typeof window==="undefined"?360:innerWidth,vh=typeof window==="undefined"?640:innerHeight,tw=Math.min(340,vw-24),last=s===STEPS.length-1;
 let pos:React.CSSProperties={left:(vw-tw)/2,top:vh/3};
 if(rect){pos=st.side&&vw>=768?{left:Math.min(rect.x+rect.w+18,vw-tw-12),top:cl(rect.y,12,vh-230)}:{left:cl(rect.x,12,vw-tw-12),top:rect.y+rect.h+18+220<vh?rect.y+rect.h+18:Math.max(12,rect.y-18-220)}}
 return <><button data-tour="guide-btn" className="btn w-full justify-center" onClick={()=>{setS(0);setOpen(true)}}><HelpCircle size={14}/>Guia de uso</button>
  {open&&<div className="fixed inset-0 z-[60]">
   {rect?<div className="fixed rounded-xl pointer-events-none ring-2 ring-white/80 transition-all duration-200" style={{left:rect.x-6,top:rect.y-6,width:rect.w+12,height:rect.h+12,boxShadow:"0 0 0 9999px rgba(0,0,0,.55)"}}/>:<div className="fixed inset-0 bg-black/55"/>}
   {(rect||miss)&&<div className="fixed card space-y-3 !p-4 shadow-2xl" style={{...pos,width:tw}}>
    <div className="eyebrow">Passo {s+1} de {STEPS.length}</div><h2 className="text-xl">{st.t}</h2>
    <p className="text-sm text-zinc-600 dark:text-zinc-300">{!rect&&st.fb?st.fb:st.x}</p>
    <div className="flex items-center justify-between gap-2"><button className="text-xs text-zinc-500 underline" onClick={done}>Pular guia</button>
     <div className="flex gap-2"><button className="btn" disabled={s===0} onClick={()=>setS(s-1)}>Voltar</button><button className="btn btn-p" onClick={()=>last?done():setS(s+1)}>{last?"Concluir":"Próximo"}</button></div></div></div>}
  </div>}</>}
