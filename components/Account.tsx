"use client";
import {useState} from "react";import {LogIn,Cloud,X} from "lucide-react";import {useStore} from "@/lib/store";import {supabase} from "@/lib/supabase";
export default function Account(){
 const {user,sync,signIn,oauth,signOut,data,set}=useStore(),[open,setOpen]=useState(false),[email,setEmail]=useState(""),[msg,setMsg]=useState("");
 if(!supabase)return null;
 if(user)return <div className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-3 text-xs space-y-2"><div className="flex items-center gap-2"><Cloud size={14} className="text-indigo-600"/><span className="truncate flex-1">{user.email}</span></div>
  <div className="flex justify-between items-center"><span className="text-zinc-500">{sync==="sincronizado"?"✓ Sincronizado":sync==="erro"?"⚠ Erro ao sincronizar":"Sincronizando…"}</span><button className="underline" onClick={signOut}>Sair</button></div><label className="flex items-center gap-2 pt-1 cursor-pointer"><input type="checkbox" checked={!!data.settings?.remind} onChange={e=>set(d=>({...d,settings:{...d.settings,remind:e.target.checked}}))}/>Lembretes por e-mail</label></div>;
 return <><button className="btn w-full justify-center" onClick={()=>setOpen(true)}><LogIn size={14}/>Entrar na conta</button>
  {open&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={()=>setOpen(false)}><div className="card w-full max-w-sm space-y-4" onClick={e=>e.stopPropagation()}>
   <div className="flex justify-between items-start"><div><h2 className="text-xl">Entrar</h2><p className="text-sm text-zinc-500">Seus dados ficam salvos na conta e acompanham você em qualquer aparelho.</p></div><button onClick={()=>setOpen(false)} aria-label="Fechar"><X size={16}/></button></div>
   <form className="space-y-2" onSubmit={async e=>{e.preventDefault();setMsg("Enviando…");const r=await signIn(email.trim());setMsg(r?`Erro: ${r}`:"Link enviado! Abra seu e-mail e clique no link para entrar.")}}>
    <input type="email" required className="inp w-full" placeholder="seu@email.com (Gmail, iCloud, Outlook…)" value={email} onChange={e=>setEmail(e.target.value)}/>
    <button className="btn btn-p w-full justify-center">Receber link de acesso</button>{msg&&<p className="text-xs text-zinc-600 dark:text-zinc-300">{msg}</p>}</form>
   <div className="flex items-center gap-2 text-xs text-zinc-500"><hr className="flex-1 border-zinc-200 dark:border-zinc-700"/>ou<hr className="flex-1 border-zinc-200 dark:border-zinc-700"/></div>
   <div className="grid gap-2"><button className="btn justify-center" onClick={()=>oauth("google")}>Continuar com Google</button></div></div></div>}</>}
