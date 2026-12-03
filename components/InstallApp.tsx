"use client";
import {useEffect,useState} from "react";import {Download} from "lucide-react";
export default function InstallApp(){
 const [ev,setEv]=useState<any>(null),[ios,setIos]=useState(false),[hint,setHint]=useState(false),[std,setStd]=useState(true);
 useEffect(()=>{setStd(matchMedia("(display-mode: standalone)").matches||(navigator as any).standalone===true);setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
  const h=(e:Event)=>{e.preventDefault();setEv(e)};addEventListener("beforeinstallprompt",h);addEventListener("appinstalled",()=>setEv(null));return()=>removeEventListener("beforeinstallprompt",h)},[]);
 if(std||(!ev&&!ios))return null;
 return <div data-tour="install"><button className="btn w-full justify-center" onClick={()=>ev?ev.prompt():setHint(!hint)}><Download size={14}/>Instalar app</button>{hint&&<p className="mt-2 text-xs text-zinc-500">No iPhone: toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.</p>}</div>}
