import "./globals.css";
import {Inter,Fraunces} from "next/font/google";
import {Provider} from "@/lib/store";
import {StkProvider} from "@/lib/sticker";
import Shell from "@/components/Shell";

const sans=Inter({subsets:["latin"],variable:"--font-sans"});
const serif=Fraunces({subsets:["latin"],variable:"--font-serif"});

export const metadata={title:"Planner Digital"};

export default function L({children}:{children:React.ReactNode}){
 return <html lang="pt-BR" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}><body><Provider><StkProvider><Shell>{children}</Shell></StkProvider></Provider></body></html>}
