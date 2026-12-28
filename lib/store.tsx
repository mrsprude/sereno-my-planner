"use client";
import {isLegacy,migrate} from "./migrate";import {supabase} from "./supabase";
import {createContext,useContext,useEffect,useState,ReactNode} from "react";
export type Task={id:string;title:string;date:string;slot:string;category:string;done:boolean;note:string;time?:string};
export type Goal={id:string;title:string;progress:number;tags:string[];date?:string};
export type Item={id:string;text:string;done:boolean};
export type Bday={id:string;name:string;md:string;gifts?:string};export type Ev={id:string;date:string;end?:string;title:string;kind:string};export type Media={id:string;title:string;status:string;rating:number;kind?:"filme"|"serie";seasons?:number;season?:number;pages?:number;pagesRead?:number;chapters?:number;chaptersRead?:number};export type StockItem={id:string;name:string;cat:string;qty:number;min:number;expiry?:string};export type Page={id:string;title:string;kind:string;bg:string;text:string};export type BoardItem={id:string;type:string;x:number;y:number;w:number;h?:number;z:number;src?:string;text?:string;color?:string;sid?:string;r?:number};export type Book={id:string;title:string;author:string;total:number;read:number};export type ShopItem={id:string;text:string;qty:string;cat:string;done:boolean};export type Appt={id:string;title:string;date:string;time:string;done:boolean};
export type Data={goals:Goal[];tasks:Task[];lists:Record<string,Item[]>;birthdays:Bday[];focusTags:string[];events:Ev[];focus:Record<string,string>;weekly:Record<string,{prio:string;review:string}>;habits:{names:string[];checks:Record<string,boolean>};health:{sleep:Record<string,number>;mood:Record<string,number>;appts:Appt[];meals:Record<string,string>;shop:ShopItem[];stock:StockItem[]};spirit:{bible:Item[];prayer:Record<string,string>;requests:Item[]};culture:{movies:Media[];books:Media[];dump:Item[]};pages:Page[];stickers:Record<string,string[]>;settings:{remind:boolean;guide?:boolean};board:Record<string,BoardItem[]>;reading:{bible:Record<string,number[]>;books:Book[]}};
const KEY="planner:v1",TK="planner:theme";
const empty:Data={goals:[],tasks:[],lists:{},birthdays:[],focusTags:[],events:[],focus:{},weekly:{},habits:{names:[],checks:{}},health:{sleep:{},mood:{},appts:[],meals:{},shop:[],stock:[]},spirit:{bible:[],prayer:{},requests:[]},culture:{movies:[],books:[],dump:[]},pages:[],stickers:{},settings:{remind:false},board:{},reading:{bible:{},books:[]}};
export const uid=()=>Math.random().toString(36).slice(2,10);
export const dstr=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
export const CATS=["Trabalho","Pessoal","Saúde","Estudos","Espiritual","Família"];
export const SLOTS=[["manha","Manhã"],["tarde","Tarde"],["noite","Noite"],...Array.from({length:18},(_,i)=>[`h${i+6}`,`${String(i+6).padStart(2,"0")}h`])];
export const slotHour=(s:string)=>s==="manha"?8:s==="tarde"?14:s==="noite"?19:+s.slice(1);
export const tmin=(t:{slot:string;time?:string})=>t.time?(+t.time.slice(0,2))*60+(+t.time.slice(3,5)):slotHour(t.slot)*60;
export const slotTime=(s:string)=>{const n=s==="manha"?8:s==="tarde"?14:s==="noite"?19:+s.slice(1),h=isNaN(n)?8:n;return `${String(h).padStart(2,"0")}:00`};
const norm=(d:Data):Data=>({...d,tasks:(d.tasks||[]).map(t=>t.time?t:{...t,time:slotTime(t.slot)})});
type Ctx={data:Data;ready:boolean;set:(f:(d:Data)=>Data)=>void;dark:boolean;toggleDark:()=>void;exportJson:()=>void;importJson:(f:File)=>void;user:any;sync:string;signIn:(e:string)=>Promise<string|null>;oauth:(p:"google"|"azure")=>void;signOut:()=>void;authReady:boolean};
const C=createContext<Ctx>(null as any);
export const useStore=()=>useContext(C);
export function Provider({children}:{children:ReactNode}){
 const [data,setData]=useState<Data>(empty),[ready,setReady]=useState(false),[dark,setDark]=useState(false),[user,setUser]=useState<any>(null),[sync,setSync]=useState("local"),[cloud,setCloud]=useState(false),[authReady,setAuthReady]=useState(!supabase);
 useEffect(()=>{try{const r=localStorage.getItem(KEY);if(r)setData(norm({...empty,...JSON.parse(r)}));setDark(localStorage.getItem(TK)==="dark")}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}},[data,ready]);
 useEffect(()=>{document.documentElement.classList.toggle("dark",dark);if(ready)localStorage.setItem(TK,dark?"dark":"light")},[dark,ready]);
 useEffect(()=>{if(!supabase)return;supabase.auth.getSession().then(({data:{session}})=>{setUser(session?.user??null);setAuthReady(true)});const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setUser(s?.user??null));return()=>subscription.unsubscribe()},[]);
 useEffect(()=>{if(!supabase||!ready)return;if(!user){setCloud(false);setSync("local");return}
  setSync("sincronizando");
  supabase.from("planner_data").select("data").eq("user_id",user.id).maybeSingle().then(({data:row,error})=>{
   if(error){setSync("erro");return}
   if(row?.data&&Object.keys(row.data).length){try{localStorage.setItem("planner:local-backup",localStorage.getItem(KEY)||"")}catch{}setData(norm({...empty,...row.data}))}
   setCloud(true)})},[user?.id,ready]);
 useEffect(()=>{if(!supabase||!user||!cloud)return;setSync("sincronizando");
  const t=setTimeout(async()=>{const {error}=await supabase!.from("planner_data").upsert({user_id:user.id,data,updated_at:new Date().toISOString()});setSync(error?"erro":"sincronizado")},1200);return()=>clearTimeout(t)},[data,cloud,user?.id]);
 const exportJson=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download=`planner-${dstr(new Date())}.json`;a.click()};
 const importJson=(f:File)=>f.text().then(t=>{try{const j=JSON.parse(t);setData(norm({...empty,...(isLegacy(j)?migrate(j):j)}))}catch{alert("JSON inválido")}});
 const signIn=async(email:string)=>{const {error}=await supabase!.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin}});return error?error.message:null};
 const oauth=(p:"google"|"azure")=>{supabase!.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin,...(p==="azure"?{scopes:"email"}:{})}})};
 const signOut=async()=>{if(sync!=="sincronizado"&&!confirm("Seus dados ainda não foram sincronizados. Sair mesmo assim?"))return;await supabase!.auth.signOut();setData(empty);try{localStorage.removeItem(KEY)}catch{}};
 return <C.Provider value={{data,ready,set:f=>setData(f),dark,toggleDark:()=>setDark(d=>!d),exportJson,importJson,user,sync,signIn,oauth,signOut,authReady}}>{children}</C.Provider>}
