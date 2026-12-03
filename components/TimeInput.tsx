"use client";
const p=(n:number)=>String(n).padStart(2,"0");
export default function TimeInput({value,onChange}:{value:string;onChange:(v:string)=>void}){
 const [h,m]=(value||"09:00").split(":").map(Number);
 return <div className="inline-flex items-center gap-1"><select aria-label="Hora" className="inp dark:bg-zinc-900" value={h} onChange={e=>onChange(`${p(+e.target.value)}:${p(m)}`)}>{Array.from({length:24},(_,i)=><option key={i} value={i}>{p(i)}</option>)}</select><span>:</span><select aria-label="Minutos" className="inp dark:bg-zinc-900" value={m} onChange={e=>onChange(`${p(h)}:${p(+e.target.value)}`)}>{Array.from({length:60},(_,i)=><option key={i} value={i}>{p(i)}</option>)}</select></div>}
