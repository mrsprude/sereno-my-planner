import {Task,slotHour} from "./store";
const f=(date:string,h:number)=>`${date.replace(/-/g,"")}T${String(h).padStart(2,"0")}0000`;
const range=(t:Task)=>{const h=slotHour(t.slot);return [f(t.date,h),f(t.date,Math.min(h+1,23))]};
export const googleUrl=(t:Task)=>{const[a,b]=range(t);return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t.title)}&dates=${a}/${b}&details=${encodeURIComponent(`${t.category}${t.note?" - "+t.note:""}`)}`};
export const downloadIcs=(ts:Task[])=>{
 const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Planner//PT","CALSCALE:GREGORIAN"];
 ts.forEach(t=>{const[a,b]=range(t);L.push("BEGIN:VEVENT",`UID:${t.id}@planner`,`DTSTAMP:${f(t.date,0)}Z`,`DTSTART:${a}`,`DTEND:${b}`,`SUMMARY:${t.title}`,`CATEGORIES:${t.category}`,`DESCRIPTION:${t.note||""}`,"END:VEVENT")});
 L.push("END:VCALENDAR");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"}));a.download="agenda.ics";a.click()};
