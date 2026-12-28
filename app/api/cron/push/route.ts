import {createClient} from "@supabase/supabase-js";
import webpush from "web-push";
export const dynamic="force-dynamic";
export const runtime="nodejs";
const pad=(n:number)=>String(n).padStart(2,"0");
const nowIn=(tz:string)=>{const d=new Date();let date="",hm="00:00";
 try{date=d.toLocaleDateString("sv-SE",{timeZone:tz});hm=new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit",hour12:false}).format(d)}
 catch{date=d.toLocaleDateString("sv-SE",{timeZone:"America/Sao_Paulo"})}
 const [h,m]=hm.split(":").map(Number);return {date,min:(h%24)*60+m}};
const mins=(t:string)=>(+t.slice(0,2))*60+(+t.slice(3,5));
export async function GET(req:Request){
 const secret=process.env.CRON_SECRET;
 if(!secret||req.headers.get("authorization")!==`Bearer ${secret}`)return new Response("Unauthorized",{status:401});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,sk=process.env.SUPABASE_SECRET_KEY,pub=process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,priv=process.env.VAPID_PRIVATE_KEY;
 if(!url||!sk||!pub||!priv)return Response.json({error:"Faltam variáveis de ambiente"},{status:500});
 webpush.setVapidDetails(process.env.VAPID_SUBJECT||"mailto:contato@example.com",pub,priv);
 const admin=createClient(url,sk,{auth:{persistSession:false}});
 const once=async(key:string)=>{const {data:ins}=await admin.from("push_sent").upsert({key},{onConflict:"key",ignoreDuplicates:true}).select();return !!ins?.length};
 const {data:subs,error}=await admin.from("push_subscriptions").select("*");
 if(error)return Response.json({error:error.message},{status:500});
 if(!subs?.length)return Response.json({ok:true,subs:0,sent:0});
 const ids=Array.from(new Set(subs.map((s:any)=>s.user_id)));
 const {data:rows}=await admin.from("planner_data").select("user_id,data").in("user_id",ids);
 const byUser=new Map((rows||[]).map((r:any)=>[r.user_id,r.data]));
 let sent=0,removed=0;
 for(const s of subs as any[]){const d:any=byUser.get(s.user_id);if(!d)continue;
  const {date,min}=nowIn(s.tz),lead=s.lead??10,items:{id:string;title:string;tm:number;body:string}[]=[];
  (d.tasks||[]).forEach((t:any)=>{if(t.date===date&&!t.done&&t.time)items.push({id:t.id,title:t.title,tm:mins(t.time),body:t.category||"Tarefa"})});
  (d.health?.appts||[]).forEach((a:any)=>{if(a.date===date&&!a.done&&a.time)items.push({id:a.id,title:"Consulta: "+a.title,tm:mins(a.time),body:"Consulta médica"})});
  for(const it of items){const at=it.tm-lead;if(min<at||min>at+2)continue;
   const tag=`${date}|${it.id}|${it.tm}|${lead}`,key=`${s.endpoint.slice(-24)}|${tag}`;
   const {data:ins}=await admin.from("push_sent").upsert({key},{onConflict:"key",ignoreDuplicates:true}).select();
   if(!ins?.length)continue;
   try{await webpush.sendNotification({endpoint:s.endpoint,keys:{p256dh:s.p256dh,auth:s.auth}},JSON.stringify({title:it.tm>min?`Em ${it.tm-min} min: ${it.title}`:`Agora: ${it.title}`,body:`${pad(Math.floor(it.tm/60))}:${pad(it.tm%60)} · ${it.body}`,tag,url:"/planejamento?v=Diária"}));sent++}
   catch(e:any){if(e.statusCode===404||e.statusCode===410){await admin.from("push_subscriptions").delete().eq("endpoint",s.endpoint);removed++;break}}}
  if(min>=540&&min<=542){
   const ek=s.endpoint.slice(-24),notify=async(key:string,title:string,body:string)=>{if(!(await once(`${ek}|${key}`)))return;
    try{await webpush.sendNotification({endpoint:s.endpoint,keys:{p256dh:s.p256dh,auth:s.auth}},JSON.stringify({title,body,tag:key,url:"/habitos?t=mercado"}));sent++}
    catch(e:any){if(e.statusCode===404||e.statusCode===410)await admin.from("push_subscriptions").delete().eq("endpoint",s.endpoint)}};
   for(const p of (d.health?.stock||[]) as any[]){
    if(p.expiry){const left=Math.round((Date.parse(p.expiry+"T00:00:00Z")-Date.parse(date+"T00:00:00Z"))/864e5);
     if(left<=30)await notify(`STK|exp|${p.id}|${p.expiry}`,left<0?`Venceu: ${p.name}`:left===0?`Vence hoje: ${p.name}`:`Vence em ${left} dias: ${p.name}`,"Confira o estoque da casa.")}
    if((p.qty??0)<=(p.min??1))await notify(`STK|low|${p.id}|${p.qty}`,`Estoque baixo: ${p.name}`,`Restam ${p.qty} (aviso em ${p.min}). Adicione à lista de mercado.`)}}
 }
 const ago=(d:number)=>new Date(Date.now()-d*864e5).toISOString();
 await admin.from("push_sent").delete().lt("created_at",ago(2)).not("key","like","%STK|%");
 await admin.from("push_sent").delete().lt("created_at",ago(7)).like("key","%STK|low|%");
 await admin.from("push_sent").delete().lt("created_at",ago(400)).like("key","%STK|exp|%");
 return Response.json({ok:true,subs:subs.length,sent,removed});
}
