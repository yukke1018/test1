const {chromium}=require('playwright');const fs=require('fs');
const FPS=30,DUR=30,[,,mode,...ts]=process.argv;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/index.html');
 await p.evaluate(async()=>{for(const w of ['800 50px "Noto Serif JP"','700 50px "Zen Kaku Gothic New"'])await document.fonts.load(w,document.body.innerText+'「人」職種給与休日');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});return p};
if(mode==='still'){const p=await mk();for(const t of ts){await p.evaluate(t=>seek(+t),t);await p.screenshot({path:`still_${t}.png`})}}
else{fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');const N=FPS*DUR,K=4;
 await Promise.all([...Array(K)].map(async(_,k)=>{const p=await mk();for(let i=k;i<N;i+=K){await p.evaluate(t=>seek(t),i/FPS);await p.screenshot({path:`frames/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:96})}}))}
await b.close()})();
