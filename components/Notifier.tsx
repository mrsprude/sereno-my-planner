"use client";
import {useEffect,useRef,useState} from "react";import {useStore,dstr,tmin} from "@/lib/store";
const SEEN="planner:notified",PREF="planner:notify",pad=(n:number)=>String(n).padStart(2,"0");
async function show(title:string,body:string,tag:string){try{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.showNotification(title,{body,icon:"/icon-192.png",tag});else new Notification(title,{body,icon:"/icon-192.png",tag})}catch{}}
export default function Notifier(){
 const {data}=useStore(),[on,setOn]=useState(false),[lead,setLead]=useState(10),[msg,setMsg]=useState(""),ref=useRef(data);ref.current=data;
 useEffect(()=>{try{const p=JSON.parse(localStorage.getItem(PREF)||"{}");if(p.on&&typeof Notification!=="undefined"&&Notification.permission==="granted")setOn(true);if(typeof p.lead==="number")setLead(p.lead)}catch{}},[]);
 const save=(o:boolean,l:number)=>{try{localStorage.setItem(PREF,JSON.stringify({on:o,lead:l}))}catch{}};
 useEffect(()=>{if(!on||typeof Notification==="undefined"||Notification.permission!=="granted")return;
  const tick=()=>{const now=new Date(),today=dstr(now),nm=now.getHours()*60+now.getMinutes();let seen:string[]=[];try{seen=JSON.parse(localStorage.getItem(SEEN)||"[]")}catch{}
   const fresh=seen.filter(s=>s.startsWith(today));
   for(const t of ref.current.tasks){if(t.date!==today||t.done||(!t.time&&!t.slot.startsWith("h")))continue;const tm=tmin(t),key=`${today}|${t.id}|${tm}|${lead}`;
    if(nm>=tm-lead&&nm<=tm+5&&!fresh.includes(key)){fresh.push(key);show(tm>nm?`Em ${tm-nm} min: ${t.title}`:`Agora: ${t.title}`,`${pad(Math.floor(tm/60))}:${pad(tm%60)} · ${t.category}`,key)}}
   try{localStorage.setItem(SEEN,JSON.stringify(fresh))}catch{}};
  tick();const i=setInterval(tick,30000);return()=>clearInterval(i)},[on,lead]);
 const toggle=async()=>{if(on){setOn(false);save(false,lead);return}
  if(typeof Notification==="undefined"){setMsg("Este navegador não suporta notificações.");return}
  const p=Notification.permission==="granted"?"granted":await Notification.requestPermission();
  if(p!=="granted"){setMsg("Permissão negada. Libere as notificações nas configurações do navegador.");return}
  setMsg("");setOn(true);save(true,lead);show("Notificações ativadas","Você será avisada das tarefas com horário.","teste")};
 return <div data-tour="notify" className="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-3 text-xs space-y-2"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={on} onChange={toggle}/>🔔 Notificações neste aparelho</label>
  {on&&<label className="flex items-center gap-2">Avisar<select className="inp !py-0.5 dark:bg-zinc-900" value={lead} onChange={e=>{setLead(+e.target.value);save(true,+e.target.value)}}>{[0,5,10,15,30,60].map(n=><option key={n} value={n}>{n?`${n} min antes`:"na hora"}</option>)}</select></label>}{msg&&<p className="text-red-600">{msg}</p>}</div>}
