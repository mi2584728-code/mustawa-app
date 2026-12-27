const puppeteer=require('puppeteer-core');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PORT=process.env.PORT||8202;const BASE=`http://127.0.0.1:${PORT}/`;
const STUDENT=['home','mock','test','result','drill','live','room','pricing','plan','mistakes','daily-question','placement','referral','upload-question','report'];
const TEACHER=['teacher','school','exam-wizard','exams','exam','worksheet','live','room','pricing','plan','daily-question','referral','report','upload-question'];
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const out={};
for(const role of ['student','teacher']){
  const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:1});
  const errs=[];p.on('pageerror',e=>errs.push(String(e.message).slice(0,140)));
  p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,120));});
  await p.goto(BASE+'#/enter',{waitUntil:'networkidle2',timeout:45000});await sleep(1300);
  await p.evaluate(r=>{const el=document.querySelector('.demo-'+r);if(el)el.click();},role);
  await sleep(1600);
  const landed=await p.evaluate(()=>location.hash);
  const rows=[];
  const list=role==='student'?STUDENT:TEACHER;
  for(const r of list){
    const before=errs.length;
    await p.evaluate(h=>{location.hash=h;},'#/'+r);await sleep(900);
    const info=await p.evaluate(()=>{
      const v=document.querySelector('.view.active');
      const txt=(v?v.innerText:'').trim();
      const cards=document.querySelectorAll('.view.active .card').length;
      return {view:v?v.id:'',len:txt.length,cards};});
    rows.push({route:r,...info,newErrs:errs.slice(before)});
  }
  out[role]={landed,rows};await p.close();
}
console.log(JSON.stringify(out,null,1));await b.close();})().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
