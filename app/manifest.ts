import type {MetadataRoute} from "next";
export default function manifest():MetadataRoute.Manifest{return{name:"Planner Digital",short_name:"Planner",description:"Planner digital interativo",start_url:"/",scope:"/",display:"standalone",background_color:"#faf5ef",theme_color:"#b0472a",lang:"pt-BR",
 icons:[{src:"/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}],
 shortcuts:[{name:"Planejamento",url:"/planejamento"},{name:"Hábitos & Saúde",url:"/habitos"}]}}
