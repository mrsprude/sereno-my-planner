"use client";
import {useEffect,useState} from "react";import {HelpCircle,X} from "lucide-react";import {useStore} from "@/lib/store";import {supabase} from "@/lib/supabase";import {RELEASES} from "@/lib/changelog";
const G:{t:string;p:string[]}[]=[
 {t:"Como usar o planner",p:["Em Planejamento, crie uma tarefa com título, data, horário (24 horas) e categoria. Ela aparece sozinha nas visões Semanal e Diária.","No card da tarefa, marque como concluída, abra o balão para anotar como foi e use o lápis para editar.","Para mudar de dia, arraste o card pelo ícone ⋮⋮ na Visão Semanal. Para mudar de hora, arraste na Visão Diária.","No Índice Central, cadastre os objetivos do ano com tag e data limite."]},
 {t:"Como baixar o aplicativo",p:["Computador (Chrome ou Edge): clique em Instalar app no menu ou no ícone de instalar na barra de endereço.","Android (Chrome): toque no menu ⋮ e em Instalar app (ou Adicionar à tela inicial).","iPhone (Safari): toque em Compartilhar e depois em Adicionar à Tela de Início.","O app abre em tela cheia, como um aplicativo comum."]},
 {t:"Como sincronizar a agenda",p:["Abra a Visão Semanal ou a Visão Diária e role até Sincronizar Agenda.","Google Agenda: clique no link da tarefa para adicionar o evento.","Apple Calendar, Outlook e outros: clique em .ics, baixe o arquivo e abra para importar os eventos.","Para avisos no aparelho, ative Notificações neste aparelho no menu."]},
 {t:"Tudo pronto!",p:["Use o botão Guia de uso no menu sempre que quiser rever estas dicas.","O botão Novidades mostra o que mudou a cada atualização.","Bom planejamento!"]}];
export default function GuideTour(){
 const {data,set,ready,sync}=useStore(),[open,setOpen]=useState(false),[s,setS]=useState(0),[auto,setAuto]=useState(false);
 useEffect(()=>{if(ready&&!auto&&!data.settings?.guide&&(!supabase||sync==="sincronizado")){setAuto(true);setS(0);setOpen(true)}},[ready,sync,auto,data.settings?.guide]);
 const done=()=>{setOpen(false);try{localStorage.setItem("planner:seen-release",RELEASES[0].id)}catch{}if(!data.settings?.guide)set(d=>({...d,settings:{...d.settings,guide:true}}))};
 const g=G[s];
 return <><button className="btn w-full justify-center" onClick={()=>{setS(0);setOpen(true)}}><HelpCircle size={14}/>Guia de uso</button>
  {open&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"><div className="card w-full max-w-md max-h-[85vh] overflow-y-auto space-y-4">
   <div className="flex justify-between items-start"><div><div className="eyebrow">Passo {s+1} de {G.length}</div><h2 className="text-2xl">{g.t}</h2></div><button onClick={done} aria-label="Fechar"><X size={16}/></button></div>
   <ul className="space-y-2 text-sm">{g.p.map(x=><li key={x} className="flex gap-2"><span className="text-indigo-600">•</span><span>{x}</span></li>)}</ul>
   <div className="flex gap-1.5 justify-center">{G.map((_,i)=><span key={i} className={`h-1.5 rounded-full ${i===s?"w-6 bg-indigo-600":"w-1.5 bg-zinc-300 dark:bg-zinc-600"}`}/>)}</div>
   <div className="flex justify-between"><button className="btn" disabled={s===0} onClick={()=>setS(s-1)}>Voltar</button><button className="btn btn-p" onClick={()=>s===G.length-1?done():setS(s+1)}>{s===G.length-1?"Começar a usar":"Próximo"}</button></div></div></div>}</>}
