"use client";
import {useEffect,useRef,useState} from "react";import {ImagePlus,Type,Square,Smile,Trash2,ChevronLeft,ChevronRight,Layers,Download} from "lucide-react";
import {useStore,uid,BoardItem} from "@/lib/store";import {supabase} from "@/lib/supabase";import {STK} from "@/lib/sticker";
const COLORS=["#e6efe3","#f3e0d6","#e8c4b1","#fbf1ec","#d5e2d0","#b0472a"],cl=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
async function shrink(f:File):Promise<Blob>{const b=await createImageBitmap(f),k=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext("2d")!.drawImage(b,0,0,c.width,c.height);return new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(new Error("falha ao processar a imagem")),"image/jpeg",.82))}
export default function Moodboard(){
 const {data,set,ready,user}=useStore(),[year,setYear]=useState(new Date().getFullYear()),[sel,setSel]=useState<string|null>(null),[tray,setTray]=useState(false),[msg,setMsg]=useState(""),[urls,setUrls]=useState<Record<string,string>>({}),board=useRef<HTMLDivElement>(null),fileRef=useRef<HTMLInputElement>(null);
 const items:BoardItem[]=data.board?.[year]||[],key=items.map(i=>i.src||"").join("|");
 useEffect(()=>{if(!supabase||!user)return;const need=items.filter(i=>i.type==="img"&&i.src&&!urls[i.src]).map(i=>i.src!);if(!need.length)return;
  supabase.storage.from("moodboard").createSignedUrls(need,21600).then(({data:r})=>{if(!r)return;setUrls(u=>{const n={...u};r.forEach((x:any)=>{if(x.path&&x.signedUrl)n[x.path]=x.signedUrl});return n})})},[key,user?.id]);
 if(!ready)return null;
 const put=(f:(l:BoardItem[])=>BoardItem[])=>set(d=>({...d,board:{...d.board,[year]:f(d.board?.[year]||[])}}));
 const upd=(id:string,p:Partial<BoardItem>)=>put(l=>l.map(i=>i.id===id?{...i,...p}:i));
 const add=(p:Partial<BoardItem>)=>{const id=uid();put(l=>[...l,{id,type:"text",x:30+Math.random()*20,y:30+Math.random()*20,w:20,z:Math.max(0,...l.map(i=>i.z))+1,...p}]);setSel(id)};
 const upload=async(file:File)=>{if(!supabase||!user){setMsg("Entre na conta para enviar fotos.");return}
  setMsg("Enviando…");try{const path=`${user.id}/${uid()}.jpg`,{error}=await supabase.storage.from("moodboard").upload(path,await shrink(file),{contentType:"image/jpeg"});if(error)throw error;add({type:"img",src:path,w:28});setMsg("")}catch(e:any){setMsg("Erro ao enviar: "+(e.message||e))}};
 const drag=(e:React.PointerEvent,it:BoardItem,mode:"move"|"size"|"rot")=>{e.preventDefault();e.stopPropagation();setSel(it.id);
  const r=board.current!.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,o={...it},h=e.currentTarget as HTMLElement,el=(mode==="rot"?h.parentElement!:h).getBoundingClientRect(),cx=el.left+el.width/2,cy=el.top+el.height/2,a=-(o.r||0)*Math.PI/180;
  const mv=(ev:PointerEvent)=>{const px=ev.clientX-sx,py=ev.clientY-sy;
   if(mode==="move")upd(it.id,{x:cl(o.x+px/r.width*100,-5,95),y:cl(o.y+py/r.height*100,-5,95)});
   else if(mode==="size"){const lx=px*Math.cos(a)-py*Math.sin(a),ly=px*Math.sin(a)+py*Math.cos(a);upd(it.id,{w:Math.max(6,o.w+lx/r.width*100),...(it.type==="color"?{h:Math.max(4,(o.h||10)+ly/r.height*100)}:{})})}
   else{let d=Math.atan2(ev.clientY-cy,ev.clientX-cx)*180/Math.PI+90;d=((d%360)+360)%360;const n=Math.round(d/15)*15;upd(it.id,{r:Math.abs(d-n)<4?n%360:Math.round(d)})}};
  const up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up)};addEventListener("pointermove",mv);addEventListener("pointerup",up)};
 const exportPng=async()=>{const b=board.current;if(!b)return;setMsg("Gerando imagem…");
  try{await document.fonts.ready;
   const R=b.getBoundingClientRect(),W=2000,k=W/R.width,H=Math.round(R.height*k),c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d")!;
   g.fillStyle=getComputedStyle(b).backgroundColor;g.fillRect(0,0,W,H);g.fillStyle="rgba(148,163,184,.45)";
   for(let x=11*k;x<W;x+=22*k)for(let y=11*k;y<H;y+=22*k){g.beginPath();g.arc(x,y,k,0,7);g.fill()}
   const serif=getComputedStyle(document.querySelector("h1")!).fontFamily;
   for(const it of [...items].sort((a,z)=>a.z-z.z)){
    const el=b.querySelector(`[data-item="${it.id}"]`) as HTMLElement|null;if(!el)continue;
    const w=it.w/100*W,x=it.x/100*W,y=it.y/100*H;let h=w,img:ImageBitmap|null=null,lines:string[]=[],fs=0,lh=0;
    if(it.type==="img"&&supabase&&it.src){const {data:bl}=await supabase.storage.from("moodboard").download(it.src);if(bl)img=await createImageBitmap(bl)}
    if(it.type==="img")h=img?w*img.height/img.width:w*.75;
    if(it.type==="color")h=(it.h||10)/100*H;
    if(it.type==="text"){fs=it.w*0.11/100*W;lh=fs*1.15;g.font=`600 ${fs}px ${serif}`;let cur="";for(const word of (it.text||"").split(/\s+/)){const t=cur?cur+" "+word:word;if(cur&&g.measureText(t).width>w){lines.push(cur);cur=word}else cur=t}if(cur)lines.push(cur);h=lines.length*lh}
    g.save();g.translate(x+w/2,y+h/2);g.rotate((it.r||0)*Math.PI/180);
    if(it.type==="img"){g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=8*k;g.shadowOffsetY=2*k;g.beginPath();g.roundRect(-w/2,-h/2,w,h,8*k);g.clip();if(img)g.drawImage(img,-w/2,-h/2,w,h);else{g.fillStyle="#d8cfc5";g.fillRect(-w/2,-h/2,w,h)}}
    if(it.type==="color"){g.fillStyle=it.color||"#e6efe3";g.beginPath();g.roundRect(-w/2,-h/2,w,h,12*k);g.fill()}
    if(it.type==="text"){g.font=`600 ${fs}px ${serif}`;g.fillStyle=getComputedStyle(el.firstElementChild!).color;g.textBaseline="top";lines.forEach((ln,i)=>g.fillText(ln,-w/2,-h/2+i*lh))}
    if(it.type==="sticker"){const circ=el.firstElementChild as HTMLElement,svg=circ.querySelector("svg");g.fillStyle=getComputedStyle(circ).backgroundColor;g.beginPath();g.arc(0,0,w/2,0,7);g.fill();
     if(svg){const im=new Image();await new Promise<void>(ok=>{im.onload=()=>ok();im.onerror=()=>ok();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg.outerHTML.replace(/currentColor/g,"#fff"))});g.drawImage(im,-w*.3,-w*.3,w*.6,w*.6)}}
    g.restore()}
   c.toBlob(bl=>{if(!bl){setMsg("Não foi possível gerar a imagem.");return}const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=`moodboard-${year}.png`;a.click();setMsg("")},"image/png")
  }catch(e:any){setMsg("Erro ao gerar a imagem: "+(e.message||e))}};
 const s=items.find(i=>i.id===sel);
 const remove=()=>{if(!s)return;if(s.type==="img"&&s.src&&supabase)supabase.storage.from("moodboard").remove([s.src]);put(l=>l.filter(i=>i.id!==s.id));setSel(null)};
 return <div className="max-w-6xl space-y-4"><div className="flex items-end justify-between gap-3 flex-wrap"><div><div className="eyebrow">Visão do ano</div><h1 className="text-3xl md:text-4xl">Moodboard {year}</h1></div>
   <div className="flex items-center gap-1"><button className="btn !p-2" onClick={()=>setYear(year-1)} aria-label="Ano anterior"><ChevronLeft size={14}/></button><button className="btn !p-2" onClick={()=>setYear(year+1)} aria-label="Próximo ano"><ChevronRight size={14}/></button></div></div>
  <div className="flex flex-wrap gap-2 items-center"><button className="btn" onClick={()=>fileRef.current?.click()}><ImagePlus size={14}/>Foto</button><input ref={fileRef} type="file" accept="image/*" hidden onChange={e=>{const f=e.target.files?.[0];if(f)upload(f);e.target.value=""}}/>
   <button className="btn" onClick={()=>add({type:"text",text:"Minha palavra do ano",w:30})}><Type size={14}/>Frase</button><button className="btn" onClick={()=>add({type:"color",color:COLORS[Math.floor(Math.random()*COLORS.length)],w:18,h:18})}><Square size={14}/>Cor</button><button className="btn" onClick={()=>setTray(!tray)}><Smile size={14}/>Sticker</button><button className="btn" disabled={!items.length} onClick={exportPng}><Download size={14}/>Baixar</button>{msg&&<span className="text-xs text-zinc-600 dark:text-zinc-300">{msg}</span>}</div>
  {tray&&<div className="card flex flex-wrap gap-2 !p-3">{STK.map(k=>{const I=k.I;return <button key={k.id} title={k.id} onClick={()=>add({type:"sticker",sid:k.id,w:8})} className={`grid h-9 w-9 place-items-center rounded-full text-white ${k.c}`}><I size={18}/></button>})}</div>}
  {s&&<div className="card flex flex-wrap items-center gap-2 !p-3 text-sm"><span className="text-zinc-500">Selecionado:</span>
   {s.type==="text"&&<input className="inp flex-1 min-w-48" value={s.text||""} onChange={e=>upd(s.id,{text:e.target.value})}/>}{s.type==="color"&&<input type="color" value={s.color||"#e6efe3"} onChange={e=>upd(s.id,{color:e.target.value})}/>}
   <button className="btn" onClick={()=>upd(s.id,{r:((s.r||0)-15+360)%360})}>↺ 15°</button><button className="btn" onClick={()=>upd(s.id,{r:((s.r||0)+15)%360})}>↻ 15°</button>{!!s.r&&<button className="btn" onClick={()=>upd(s.id,{r:0})}>Zerar</button>}<button className="btn" onClick={()=>upd(s.id,{z:Math.max(...items.map(i=>i.z))+1})}><Layers size={14}/>Trazer p/ frente</button><button className="btn text-red-600" onClick={remove}><Trash2 size={14}/>Excluir</button></div>}
  <div ref={board} onPointerDown={()=>setSel(null)} className="relative w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#fffdfa] dark:bg-zinc-900 aspect-[3/4] md:aspect-[4/3] [container-type:inline-size]" style={{backgroundImage:"radial-gradient(rgba(148,163,184,.45) 1px,transparent 1px)",backgroundSize:"22px 22px"}}>
   {items.length===0&&<p className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-zinc-500">Comece com fotos, frases, cores e stickers. Arraste para posicionar e use a bolinha do canto para redimensionar.</p>}
   {items.map(it=>{const st=STK.find(k=>k.id===it.sid);return <div key={it.id} data-item={it.id} onPointerDown={e=>drag(e,it,"move")} style={{left:it.x+"%",top:it.y+"%",width:it.w+"%",zIndex:it.z,touchAction:"none",transform:`rotate(${it.r||0}deg)`,...(it.type==="color"?{height:(it.h||10)+"%"}:{})}} className={`absolute cursor-move select-none ${sel===it.id?"outline outline-2 outline-indigo-500":""}`}>
    {it.type==="img"&&(urls[it.src||""]?<img src={urls[it.src||""]} alt="" draggable={false} className="w-full rounded-lg shadow-md pointer-events-none"/>:<div className="aspect-[4/3] rounded-lg bg-zinc-200 dark:bg-zinc-700 grid place-items-center text-xs">{user?"Carregando…":"Entre para ver a foto"}</div>)}
    {it.type==="text"&&<div style={{fontSize:`${it.w*0.11}cqw`,lineHeight:1.15}} className="font-serif font-semibold break-words">{it.text}</div>}
    {it.type==="color"&&<div className="h-full w-full rounded-xl" style={{background:it.color}}/>}
    {it.type==="sticker"&&st&&<div className={`grid aspect-square w-full place-items-center rounded-full text-white shadow ${st.c}`}><st.I className="h-3/5 w-3/5"/></div>}
    {sel===it.id&&<span onPointerDown={e=>drag(e,it,"rot")} title="Girar" className="absolute left-1/2 -top-7 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-indigo-600 bg-[#fffdfa] cursor-grab"/>}{sel===it.id&&<span onPointerDown={e=>drag(e,it,"size")} className="absolute -right-2 -bottom-2 h-4 w-4 rounded-full bg-indigo-600 cursor-nwse-resize"/>}</div>})}</div></div>}
