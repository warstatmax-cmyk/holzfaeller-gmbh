// Holzfäller GmbH – kleiner Mehrspieler-Server (ohne Abhängigkeiten).
// Start: node relay.js   (Port per Umgebungsvariable PORT, Standard 8090)
const http=require('http');
const PORT=+process.env.PORT||8090,ROOMS=new Map(),STALE=4000;
const send=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'});res.end(JSON.stringify(obj))};
setInterval(()=>{const now=Date.now();for(const[k,r]of ROOMS){for(const[id,p]of r)if(now-p.t>STALE)r.delete(id);if(!r.size)ROOMS.delete(k)}},5000);
http.createServer((req,res)=>{
 if(req.method==='OPTIONS')return send(res,204,{});
 const m=/^\/relay\/(ping|([a-z0-9-]{3,40})\/([a-z0-9]{4,40}))\/?$/i.exec(req.url.split('?')[0]);
 if(!m){if(req.method!=='GET')return send(res,404,{err:'not found'});const fs=require('fs'),path=require('path');let f=decodeURIComponent(req.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(__dirname,path.normalize(f).replace(/^(\.\.[\/\\])+/,''));
  if(!fp.startsWith(__dirname)||/\/\.|relay\.js$/.test(fp))return send(res,404,{err:'not found'});
  return fs.readFile(fp,(e,d)=>{if(e)return send(res,404,{err:'not found'});const ty={'.html':'text/html; charset=utf-8','.png':'image/png','.js':'text/javascript','.md':'text/plain; charset=utf-8'}[path.extname(fp)]||'application/octet-stream';res.writeHead(200,{'Content-Type':ty});res.end(d)})}
 if(m[1]==='ping')return send(res,200,{ok:1,rooms:ROOMS.size});
 if(req.method!=='POST')return send(res,405,{err:'POST only'});
 let body='';req.on('data',d=>{body+=d;if(body.length>64000)req.destroy()});
 req.on('end',()=>{let b;try{b=JSON.parse(body)}catch(_){return send(res,400,{err:'json'})}
  const room=m[2].toLowerCase(),id=m[3];if(!ROOMS.has(room)){if(ROOMS.size>200)return send(res,503,{err:'full'});ROOMS.set(room,new Map())}
  const r=ROOMS.get(room);if(!r.has(id)&&r.size>=8)return send(res,409,{err:'room full'});
  r.set(id,{b,t:Date.now()});const now=Date.now(),out={};for(const[k,p]of r)if(now-p.t<STALE)out[k]=p.b;send(res,200,{peers:out})})
}).listen(PORT,()=>console.log('Holzfäller-Server läuft auf Port '+PORT));
