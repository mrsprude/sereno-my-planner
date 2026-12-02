import "./globals.css";
import type {Viewport} from "next";
import {Inter,Fraunces} from "next/font/google";
import {Provider} from "@/lib/store";
import {StkProvider} from "@/lib/sticker";
import Shell from "@/components/Shell";
import PwaRegister from "@/components/PwaRegister";

const sans=Inter({subsets:["latin"],variable:"--font-sans"});
const serif=Fraunces({subsets:["latin"],variable:"--font-serif"});

export const metadata={title:"Planner Digital",icons:{icon:"/icon-192.png",apple:"/apple-touch-icon.png"},appleWebApp:{capable:true,title:"Planner",statusBarStyle:"default" as const}};
export const viewport:Viewport={themeColor:"#b0472a"};

export default function L({children}:{children:React.ReactNode}){
 return <html lang="pt-BR" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}><body><Provider><StkProvider><Shell>{children}</Shell></StkProvider></Provider><PwaRegister/></body></html>}
