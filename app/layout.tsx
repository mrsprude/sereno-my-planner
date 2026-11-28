import "./globals.css";import {Provider} from "@/lib/store";import {StkProvider} from "@/lib/sticker";import Shell from "@/components/Shell";
export const metadata={title:"Planner Digital"};
export default function L({children}:{children:React.ReactNode}){return <html lang="pt-BR" suppressHydrationWarning><body><Provider><StkProvider><Shell>{children}</Shell></StkProvider></Provider></body></html>}
