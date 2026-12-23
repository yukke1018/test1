const {chromium}=require('playwright');const fs=require('fs');const [,,mode,...ts]=process.argv;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));await p.goto('file://'+__dirname+'/index.html');
await p.evaluate(async()=>{const s='北海道建設人入この景色に、人は何人いる？0123456789街をつくった業たち。会行く話聞「あれもうちでやな」届ける知ればりたくの働取材すメディア大工鉄骨重機電気土木とび塗装溶接記事写真動画職さ言葉方のkensetsu-ji.cmo';for(const w of ['900 50px "Noto Serif JP"','700 50px "Zen Kaku Gothic New"'])await document.fonts.load(w,s);await document.fonts.ready});return p};
if(mode==='still'){const p=await mk();for(const t of ts){await p.evaluate(t=>seek(+t,1),t);await p.screenshot({path:`s_${t}.png`})}}
else{fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');const N=450,K=4;await Promise.all([...Array(K)].map(async(_,k)=>{const p=await mk();for(let i=k;i<N;i+=K){await p.evaluate(t=>seek(t),i/30);await p.screenshot({path:`frames/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:96})}}))}
await b.close()})();
