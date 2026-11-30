const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const isPublic = process.argv.includes('--public');
const output = path.join(root, 'test-results', isPublic ? 'public' : 'local');
const files = { '/': ['index.html','text/html; charset=utf-8'], '/index.html':['index.html','text/html; charset=utf-8'], '/app.js':['app.js','text/javascript; charset=utf-8'], '/styles.css':['styles.css','text/css; charset=utf-8'] };
const run = (file, base) => new Promise(resolve => {
  const env = { ...process.env, BASE_URL:base, EVIDENCE_DIR:path.join(output,path.basename(file,'.cjs')) };
  if (!env.PLAYWRIGHT_CHANNEL) env.PLAYWRIGHT_CHANNEL = process.platform === 'win32' ? 'chrome' : 'chromium';
  const child = spawn(process.execPath,[path.join(__dirname,file)],{cwd:root,env,stdio:'inherit'});
  const timer = setTimeout(()=>child.kill(),120000);
  child.on('error',error=>{clearTimeout(timer);resolve({suite:file,result:'FAIL',error:error.message});});
  child.on('exit',(code,signal)=>{clearTimeout(timer);resolve({suite:file,result:code===0?'PASS':'FAIL',exitCode:code,signal});});
});
(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const server = isPublic ? null : http.createServer((req,res)=>{
    const entry=files[(req.url||'').split('?')[0]];
    if(!entry){res.writeHead(404);res.end('Not found');return;}
    res.writeHead(200,{'Content-Type':entry[1],'Cache-Control':'no-store'});res.end(fs.readFileSync(path.join(root,entry[0])));
  });
  try{
    if(server)await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const base=isPublic?'https://leonardoh369.github.io/GoalGrid/':`http://127.0.0.1:${server.address().port}`;
    const suites=[];
    for(const file of ['acceptance.cjs','sprint2.cjs','sprint3.cjs','final.cjs'])suites.push(await run(file,base));
    fs.writeFileSync(path.join(output,'summary.json'),JSON.stringify({base,executedAt:new Date().toISOString(),suites},null,2));
    if(suites.some(s=>s.result!=='PASS'))process.exitCode=1;
  }finally{if(server)await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});
