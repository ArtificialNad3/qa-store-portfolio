import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const products = [{id:'beans',name:'House Coffee Beans',price:1599},{id:'mug',name:'Ceramic Mug',price:1250},{id:'kit',name:'Brew Kit',price:5000}];
export function createServer({buggy=false}={}) {
 return http.createServer(async(req,res)=>{
  const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
  const url=new URL(req.url,'http://localhost');
  if(req.method==='GET'&&url.pathname==='/'){res.writeHead(200,{'Content-Type':'text/html'});return res.end(await readFile(new URL('./index.html',import.meta.url)));}
  if(req.method==='GET'&&url.pathname==='/api/products')return send(200,products.filter(p=>p.name.toLowerCase().includes((url.searchParams.get('q')||'').toLowerCase())));
  if(req.method!=='POST'||url.pathname!=='/api/quote')return send(404,{error:'Not found'});
  let raw='';
  try {
   for await(const chunk of req){raw+=chunk;if(raw.length>10000)return send(413,{error:'Request too large'});}
   let data;try{data=JSON.parse(raw);}catch{return send(400,{error:'Invalid JSON'});}
   if(!data||!Array.isArray(data.items)||!data.items.length)return send(400,{error:'Cart must contain items'});
   const seen=new Set();let subtotal=0;
   for(const item of data.items){
    if(!item||typeof item!=='object')return send(400,{error:'Invalid item'});
    const p=products.find(p=>p.id===item.id);
    if(!p||seen.has(item.id))return send(400,{error:'Unknown or duplicate product'});
    if(!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>10)return send(400,{error:'Quantity must be an integer from 1 to 10'});
    seen.add(item.id);subtotal+=p.price*item.quantity;
   }
   const coupon=data.coupon??'';
   if(!['','SAVE10'].includes(coupon))return send(400,{error:'Invalid coupon'});
   const discount=coupon==='SAVE10'?(buggy?Math.floor(subtotal*.1):Math.round(subtotal*.1)):0;
   const shipping=(buggy?subtotal>5000:subtotal>=5000)?0:500;
   return send(200,{subtotal,discount,shipping,total:subtotal-discount+shipping,currency:'USD'});
  }catch{if(!res.writableEnded)send(500,{error:'Internal error'});}
 });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const server=createServer({buggy:process.env.DEMO_MODE==='buggy'});
 server.listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('Demo store: http://127.0.0.1:'+server.address().port));
}
