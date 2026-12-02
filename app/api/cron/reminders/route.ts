import {createClient} from "@supabase/supabase-js";
export const dynamic="force-dynamic";
const ymd=(d:Date)=>d.toLocaleDateString("sv-SE",{timeZone:"America/Sao_Paulo"});
const esc=(s:any)=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c] as string));
export async function GET(req:Request){
 const secret=process.env.CRON_SECRET;
 if(!secret||req.headers.get("authorization")!==`Bearer ${secret}`)return new Response("Unauthorized",{status:401});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,sk=process.env.SUPABASE_SECRET_KEY,rk=process.env.RESEND_API_KEY;
 if(!url||!sk||!rk)return Response.json({error:"Faltam variáveis de ambiente"},{status:500});
 const dry=new URL(req.url).searchParams.get("dry")==="1";
 const admin=createClient(url,sk,{auth:{persistSession:false}});
 const today=ymd(new Date()),tom=ymd(new Date(Date.now()+864e5)),site=process.env.SITE_URL||"https://sereno-my-planner.vercel.app";
 const {data:rows,error}=await admin.from("planner_data").select("user_id,data");
 if(error)return Response.json({error:error.message},{status:500});
 let sent=0,failed=0;const preview:any[]=[];
 for(const r of rows||[]){
  const d:any=r.data||{};if(!d.settings?.remind)continue;
  const L:string[]=[];
  for(const dt of [today,tom]){
   const w=dt===today?"hoje":"amanhã";
   (d.health?.appts||[]).filter((a:any)=>a.date===dt&&!a.done).forEach((a:any)=>L.push(`🩺 Consulta ${w} às ${a.time}: ${a.title}`));
   (d.events||[]).filter((e:any)=>e.date===dt&&(e.kind==="prazo"||e.kind==="marco")).forEach((e:any)=>L.push(`⏰ ${e.kind==="prazo"?"Prazo":"Marco"} ${w}: ${e.title}`));
   (d.goals||[]).filter((g:any)=>g.date===dt&&g.progress<100).forEach((g:any)=>L.push(`🎯 Objetivo com data limite ${w}: ${g.title}`));
   (d.birthdays||[]).filter((b:any)=>b.md===dt.slice(5)).forEach((b:any)=>L.push(`🎂 Aniversário ${w}: ${b.name}${b.gifts?" (você anotou ideias de presente)":""}`));
   if(dt===today)(d.tasks||[]).filter((t:any)=>t.date===dt&&!t.done).forEach((t:any)=>L.push(`📌 Tarefa de hoje: ${t.title}`));
  }
  if(!L.length)continue;
  if(dry){preview.push({user_id:r.user_id,L});continue}
  const {data:u}=await admin.auth.admin.getUserById(r.user_id);const to=u?.user?.email;if(!to)continue;
  const html=`<div style="font-family:Georgia,serif;max-width:520px;margin:auto;color:#2a2420"><h2>Seus lembretes</h2><ul style="line-height:1.8">${L.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p><a href="${site}">Abrir o Planner</a></p><p style="font-size:12px;color:#8c7b6c">Para parar de receber, desative "Lembretes por e-mail" no menu do planner.</p></div>`;
  const res=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${rk}`,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.REMINDER_FROM||"Planner <onboarding@resend.dev>",to,subject:"Seus lembretes de hoje e amanhã",html})});
  res.ok?sent++:failed++;
 }
 return Response.json({ok:true,checked:rows?.length||0,sent,failed,...(dry?{preview}:{})});
}
