// 2026-12: în modul cu culori forțate, fila activă din navigare folosește Highlight (nu se pierde). Rulare: node tests/forced-colors.js index.html
const {chromium}=require('playwright');
(async()=>{const exe=process.env.CHROMIUM_PATH||(require('fs').existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
const b=await chromium.launch({executablePath:exe,args:['--no-sandbox']});
let bad=0;const ck=(n,c,x)=>{if(!c){bad++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x));}};
const probe=async forced=>{const ctx=await b.newContext({forcedColors:forced?'active':'none',viewport:{width:1100,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(process.argv[2]||'index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const a=document.querySelector('nav button.on'),i=document.querySelector('nav button:not(.on)');return a&&i?{a:getComputedStyle(a).color,i:getComputedStyle(i).color,ab:getComputedStyle(a).borderBottomColor,ib:getComputedStyle(i).borderBottomColor,fc:matchMedia('(forced-colors: active)').matches}:null;});
await ctx.close();return {r,errs};};
const f=await probe(true),n=await probe(false);
ck('forced-colors activ',f.r&&f.r.fc,f.r);
ck('fila activă se distinge (culoare text sau bordură)',f.r&&(f.r.a!==f.r.i||f.r.ab!==f.r.ib),f.r);
ck('fără erori',!f.errs.length&&!n.errs.length,[f.errs,n.errs]);
console.log(bad?bad+' eșecuri':'forced-colors ok');await b.close();process.exit(bad?1:0);})();
