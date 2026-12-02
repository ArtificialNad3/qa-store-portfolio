import assert from 'node:assert/strict';
import {writeFile,mkdir} from 'node:fs/promises';
import {createServer} from '../app/server.js';
import {cases} from './cases.mjs';
const buggy=process.argv.includes('--buggy');const server=createServer({buggy});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const results=[];
try{for(const c of cases){let actual;try{const r=await fetch(`http://127.0.0.1:${server.address().port}${c.path}`,{method:c.method||'GET',headers:{'Content-Type':'application/json'},body:c.raw??(c.body?JSON.stringify(c.body):undefined)});const body=await r.json();actual={status:r.status,body};assert.equal(r.status,c.status);if(c.length!==undefined)assert.equal(body.length,c.length);for(const [k,v] of Object.entries(c.expected||{}))assert.deepEqual(body[k],v,`${k}: expected ${v}, got ${body[k]}`);results.push({id:c.id,name:c.name,status:'PASS',actual});}catch(e){results.push({id:c.id,name:c.name,status:'FAIL',actual,error:e.message});}}}finally{await new Promise(r=>server.close(r));}
await mkdir('evidence',{recursive:true});const report={timestamp:new Date().toISOString(),node:process.version,mode:buggy?'buggy':'fixed',total:results.length,passed:results.filter(r=>r.status==='PASS').length,results};await writeFile(`evidence/api-${report.mode}.json`,JSON.stringify(report,null,2)+'\n');for(const r of results)console.log(`${r.status} ${r.id} ${r.name}`);console.log(`${report.passed}/${report.total} passed (${report.mode})`);if(report.passed!==report.total)process.exitCode=1;
