// Local cold-browser simulations, not real-device or deployed-CDN certification.
import{chromium}from'@playwright/test';import{spawn}from'node:child_process';import{mkdir,writeFile}from'node:fs/promises';
const server=spawn('.venv/Scripts/python.exe',['scripts/serve-static.py','--port','3118'],{windowsHide:true,stdio:'ignore'});let browser;
try{
 await new Promise(r=>setTimeout(r,500));browser=await chromium.launch({channel:'msedge',headless:true});const results=[];
 await mkdir('docs/performance/phase-07',{recursive:true});await mkdir('docs/screenshots/phase-07/performance',{recursive:true});
 for(const constrained of [false,true])for(const path of ['','story/','explore/']){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await context.addInitScript(()=>{globalThis.__betaMetrics={lcp:null,cls:0};new PerformanceObserver(list=>{for(const e of list.getEntries())globalThis.__betaMetrics.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)globalThis.__betaMetrics.cls+=e.value;}).observe({type:'layout-shift',buffered:true});});
  const page=await context.newPage(),cdp=await context.newCDPSession(page);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  if(constrained){await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:187500,uploadThroughput:93750});}
  await page.goto(`http://127.0.0.1:3118/zh/${path}`,{waitUntil:'domcontentloaded'});await page.locator('h1').waitFor();const h1DOMVisibleAtMs=await page.evaluate(()=>performance.now());
  await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(2500);
  const key=path.replace('/','')||'home';await page.screenshot({path:`docs/screenshots/phase-07/performance/${key}-${constrained?'weak':'local'}.png`});
  const metrics=await page.evaluate(()=>({...globalThis.__betaMetrics,paint:performance.getEntriesByType('paint').map(p=>({name:p.name,ms:p.startTime})),transferBytes:performance.getEntriesByType('resource').reduce((s,e)=>s+e.transferSize,0),mapStates:[...document.querySelectorAll('[data-map-state]')].map(el=>el.dataset.mapState),horizontalOverflow:document.documentElement.scrollWidth>innerWidth}));
  results.push({page:`/zh/${path}`,profile:constrained?'4x CPU / 1.5Mbps / 150ms RTT':'local unthrottled',viewport:{width:390,height:844},emulatedMobile:true,physicalPhone:false,h1DOMVisibleAtMs,...metrics});await context.close();
 }
 await writeFile('docs/performance/phase-07/mobile-load.json',JSON.stringify({measuredAt:'2026-11-29',browser:'Edge headless',serverCompression:false,results},null,2)+'\n');
 let text='# Phase 07 · 移动端加载性能\n\n本机Edge模拟390×844、DPR2冷浏览器上下文；并非真实iPhone／Android，也不是公网或Vercel CDN认证。未开启服务器压缩。\n\n| 页面 | 配置 | h1 DOM可见检查ms | FCP ms | LCP ms | CLS | 已完成传输bytes | 横向溢出 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n';
 for(const r of results)text+=`| ${r.page} | ${r.profile} | ${Math.round(r.h1DOMVisibleAtMs)} | ${Math.round(r.paint.find(p=>p.name==='first-contentful-paint')?.ms??0)} | ${Math.round(r.lcp??0)} | ${r.cls.toFixed(4)} | ${r.transferBytes} | ${r.horizontalOverflow} |\n`;
 text+='\n截图与抽样时点包含字体就绪后的2.5秒停留，resource transfer只统计当时已经完成的请求，不是整站总字节。h1 DOM可见检查不是肉眼可读或首次绘制指标；LCP/FCP另由浏览器观察。真实移动网络、GPU、Safari和压缩／缓存需按REAL_DEVICE_TEST_MATRIX.md在获准部署后验证。地图加载说明与8秒超时不阻断叙事文字。\n';await writeFile('docs/PHASE_07_PERFORMANCE.md',text);console.log(JSON.stringify(results.map(r=>({page:r.page,profile:r.profile,lcp:r.lcp,cls:r.cls})),null,2));
}finally{await browser?.close();server.kill();}
