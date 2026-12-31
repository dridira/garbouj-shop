const API="https://firestore.googleapis.com/v1/projects/garbouj-shop/databases/(default)/documents/dishes/";
const KEY="AIzaSyDeneyDx8wZAsmE129PHbKpJeSGiRn3_7U";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export default async req=>{
  const url=new URL(req.url),[,kind,id]=url.pathname.split("/"),i=Math.max(0,parseInt(url.searchParams.get("i"))||0);
  const res=await fetch(API+encodeURIComponent(id||"")+"?key="+KEY);
  if(!res.ok)return Response.redirect(url.origin,302);
  const f=(await res.json()).fields||{},imgs=f.imgs?.arrayValue?.values||[];
  const src=(imgs[i]||imgs[0])?.stringValue||"";
  if(kind=="img"){
    const bytes=Uint8Array.from(atob(src.split(",")[1]||""),c=>c.charCodeAt(0));
    return new Response(bytes,{headers:{"content-type":"image/jpeg","cache-control":"public, max-age=3600"}});
  }
  const name=esc(f.ar?.stringValue||"قربوج شوب"),price=f.price?.integerValue||f.price?.doubleValue;
  const img=`${url.origin}/img/${esc(id)}?i=${i}`;
  return new Response(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${name}</title>
<meta property="og:title" content="${name}"><meta property="og:description" content="${+price?esc(price)+" د.ت":"قربوج شوب"}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="700"><meta property="og:image:height" content="700">
<meta property="og:type" content="website"></head><body><script>location.replace("/")</script></body></html>`,{headers:{"content-type":"text/html; charset=utf-8"}});
};
export const config={path:["/p/*","/img/*"]};
