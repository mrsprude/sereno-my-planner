"use client";
import {useEffect,useState} from "react";import {BookOpen,LayoutGrid,CalendarDays,HeartPulse,Sparkles,ListChecks,NotebookPen,Palette,Cake,ChevronLeft,ChevronRight} from "lucide-react";import {useStore} from "@/lib/store";
const SEEN="planner:tour-seen";
const S:{i:any;t:string;x:string;p:string[];gif?:boolean}[]=[
 {i:BookOpen,t:"Bem-vinda ao Planner Digital",x:"Um só lugar para organizar a rotina, os objetivos e o que importa para você. Vamos fazer um passeio rápido?",p:["Planejamento anual, mensal, semanal e diário","Hábitos, saúde e espiritualidade","Tudo salvo na sua conta, em qualquer aparelho"],gif:true},
 {i:LayoutGrid,t:"Índice Central",x:"A sua página inicial, com o essencial do dia.",p:["Objetivos e focos do ano, com progresso e data limite","Resumo do dia, aniversários do mês e atalhos","Versículo e mensagem para começar bem o dia"]},
 {i:CalendarDays,t:"Planejamento",x:"Visões Anual, Mensal, Semanal e Diária, em abas.",p:["Crie tarefas com data, horário e categoria","Elas aparecem sozinhas nas visões Semanal e Diária","Arraste para mudar de dia e sincronize com a sua agenda"]},
 {i:HeartPulse,t:"Hábitos & Saúde",x:"Constância e bem-estar no dia a dia.",p:["Tabela mensal de hábitos com porcentagem","Registro de sono e humor, e consultas médicas","Planejador de refeições da semana"]},
 {i:Sparkles,t:"Espiritualidade",x:"Um espaço para a sua fé.",p:["Checklist de leitura bíblica","Registro de oração diária","Mural de pedidos, com “Oração respondida”"]},
 {i:ListChecks,t:"Listas & Cultura",x:"Para guardar o que você quer viver e aprender.",p:["Filmes e séries com status e nota","Livros lidos e ideias de presentes","Brain Dump: transforme uma ideia em tarefa"]},
 {i:NotebookPen,t:"Caderno Livre",x:"Páginas livres e fichas de projeto.",p:["Duplique páginas quantas vezes quiser","Fundo em branco, pautado, pontilhado ou quadriculado","Decore com stickers"]},
 {i:Palette,t:"Moodboard do Ano",x:"A visão do seu ano em um mural.",p:["Fotos, frases, cores e stickers","Arraste, redimensione e gire","Baixe o mural como imagem"]},
 {i:Cake,t:"Aniversários",x:"Nunca mais esqueça uma data especial.",p:["Cards por mês, fáceis de visualizar","Ideias de presente para cada pessoa","Alerta dos aniversariantes do mês"]}];
export default function Welcome(){
 const {signIn,oauth}=useStore(),[step,setStep]=useState(0),[email,setEmail]=useState(""),[msg,setMsg]=useState(""),end=S.length;
 useEffect(()=>{try{if(localStorage.getItem(SEEN))setStep(end)}catch{}},[end]);
 const go=(n:number)=>{setStep(n);if(n>=end){try{localStorage.setItem(SEEN,"1")}catch{}}};
 const sl=S[step],Icon=sl?.i;
 return <div className="grid min-h-screen place-items-center bg-zinc-50 dark:bg-zinc-950 p-4"><div className="card w-full max-w-lg space-y-5 !p-6 md:!p-8">
  <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white"><BookOpen size={16}/></span>Planner Digital</div>{step<end&&<button className="text-sm text-zinc-500 underline" onClick={()=>go(end)}>Pular</button>}</div>
  {step<end?<>
   {sl.gif&&<img src="/demo.gif" alt="Demonstração do planner" className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800"/>}
   <div className="flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600"><Icon size={20}/></span><div><h1 className="text-2xl md:text-3xl">{sl.t}</h1><p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">{sl.x}</p></div></div>
   <ul className="space-y-2 text-sm">{sl.p.map(x=><li key={x} className="flex gap-2"><span className="text-indigo-600">✓</span>{x}</li>)}</ul>
   <div className="flex gap-1.5 justify-center">{S.map((_,i)=><span key={i} className={`h-1.5 rounded-full transition-all ${i===step?"w-6 bg-indigo-600":"w-1.5 bg-zinc-300 dark:bg-zinc-600"}`}/>)}</div>
   <div className="flex justify-between"><button className="btn" disabled={step===0} onClick={()=>go(step-1)}><ChevronLeft size={14}/>Voltar</button><button className="btn btn-p" onClick={()=>go(step+1)}>{step===end-1?"Vamos começar":"Próximo"}<ChevronRight size={14}/></button></div>
  </>:<>
   <div><h1 className="text-3xl">Vamos começar</h1><p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">Crie o seu acesso para guardar tudo na nuvem e usar em qualquer aparelho. Informe seu e-mail e enviaremos um link para entrar. Na primeira vez, o mesmo link cria a sua conta.</p></div>
   <form className="space-y-2" onSubmit={async e=>{e.preventDefault();setMsg("Enviando…");const r=await signIn(email.trim());setMsg(r?`Erro: ${r}`:"Link enviado! Abra seu e-mail e clique no link para entrar. Olhe também o spam.")}}>
    <input type="email" required className="inp w-full" placeholder="seu@email.com (Gmail, iCloud, Outlook…)" value={email} onChange={e=>setEmail(e.target.value)}/>
    <button className="btn btn-p w-full justify-center">Receber link de acesso</button>{msg&&<p className="text-xs text-zinc-600 dark:text-zinc-300">{msg}</p>}</form>
   <div className="flex items-center gap-2 text-xs text-zinc-500"><hr className="flex-1 border-zinc-200 dark:border-zinc-700"/>ou<hr className="flex-1 border-zinc-200 dark:border-zinc-700"/></div>
   <button className="btn w-full justify-center" onClick={()=>oauth("google")}>Continuar com Google</button>
   <button className="text-sm text-zinc-500 underline" onClick={()=>setStep(0)}>Rever a apresentação</button></>}
 </div></div>}
