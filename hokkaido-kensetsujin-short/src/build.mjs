import fs from 'fs';
const map=fs.readFileSync('assets/hokkaido.txt','utf8');
const html=`<!doctype html><html lang="ja"><head><meta charset="utf-8">
<link rel="stylesheet" href="node_modules/@fontsource/noto-serif-jp/800.css">
<link rel="stylesheet" href="node_modules/@fontsource/zen-kaku-gothic-new/700.css">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--ink:#1a1a1a;--paper:#fff}
body{width:1080px;height:1920px;overflow:hidden;background:var(--ink);color:var(--ink);font-family:"Zen Kaku Gothic New",sans-serif;font-weight:700}
.m{font-family:"Noto Serif JP",serif;font-weight:800;font-feature-settings:"palt"}
.scene,.abs{position:absolute}
.scene{inset:0;overflow:hidden}
.w{color:#fff}
.ln{position:absolute;white-space:nowrap;line-height:1.3;overflow:hidden;padding:.06em .1em .1em 0}
.ln>span{display:block}
.ph{position:absolute;overflow:hidden}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0}
#label{position:absolute;left:84px;top:236px;display:flex;align-items:center;white-space:nowrap;z-index:50}
#label .n{font-size:44px;letter-spacing:.12em}
#label i{width:2px;height:40px;background:currentColor;margin:0 22px 0 14px;opacity:.6}
#label .d{font-size:31px;letter-spacing:.02em}
.ch{position:absolute;left:84px;font-size:150px;line-height:150px;width:150px;text-align:center;font-feature-settings:normal}
.rb{position:absolute;left:252px;width:34px;writing-mode:vertical-rl;font-size:29px;letter-spacing:.16em;line-height:34px;white-space:nowrap;text-align:center}
.row{position:absolute;left:84px;width:912px;border-bottom:2px solid #cfcfcf;display:flex;align-items:center;overflow:hidden}
.row b{width:250px;padding-left:28px;font-size:42px;color:#777}
.row u{display:block;height:20px;background:#dcdcdc;text-decoration:none}
.new{background:var(--ink);color:#fff;border-bottom:2px solid #555}
.new span{padding-left:28px;font-size:72px;line-height:1;letter-spacing:.06em}
</style></head><body>

<div class="scene" id="s1"><div class="ph" id="rebar" style="inset:0;filter:grayscale(1) contrast(1.08) brightness(.72)"><img src="assets/rebar.jpg"></div>
 <img id="conc" class="abs" src="assets/concrete.jpg" style="left:0;top:0;width:1080px;height:1920px">
 <div class="ln m w" data-k="a1" style="left:84px;top:640px;font-size:104px"><span>この鉄筋は、</span></div>
 <div class="ln m w" data-k="a2" style="left:84px;top:800px;font-size:104px"><span>完成すると</span></div>
 <div class="ln m w" data-k="a3" style="left:84px;top:960px;font-size:138px"><span>見えなくなる。</span></div>
</div>

<div class="scene" id="s2bg" style="background:var(--ink)"></div>
<div class="scene" id="s3" style="background:#fff">
 <div id="name" class="m"></div><div id="ruby"></div>
 <svg id="map" class="abs" viewBox="0 0 600 480" style="left:576px;top:262px;width:430px;height:344px"><path d="${map}" fill="#1a1a1a"/></svg>
 <div class="ln m" data-k="c1" style="left:430px;top:622px;font-size:82px"><span>北海道の</span></div>
 <div class="ln m" data-k="c2" style="left:430px;top:836px;font-size:82px"><span>建設業で</span></div>
 <div class="ln m" data-k="c3" style="left:430px;top:944px;font-size:82px"><span>働く</span></div>
 <div class="ln m" data-k="c4" style="left:426px;top:1122px;font-size:82px"><span>「人」を</span></div>
 <div class="ln m" data-k="c5" style="left:430px;top:1222px;font-size:82px"><span>取材する</span></div>
 <div class="ln m" data-k="c6" style="left:430px;top:1322px;font-size:82px"><span>メディア</span></div>
</div>
<div class="scene" id="s4bg" style="background:var(--ink)"></div>

<div class="ph" id="worker"><img src="assets/worker.jpg"></div>
<div class="ph" id="person"><img src="assets/person.jpg"></div>
<div class="abs" id="fade" style="left:0;top:0;width:1080px;height:1920px;background:linear-gradient(180deg,rgba(26,26,26,0) 860px,rgba(26,26,26,.8) 1090px,#1a1a1a 1221px)"></div>

<div class="scene" id="s2">
 <div class="ln m w" data-k="b1" style="left:84px;top:1130px;font-size:98px"><span>組んだ人のことも、</span></div>
 <div class="ln m w" data-k="b2" style="left:84px;top:1276px;font-size:94px"><span>ほとんど語られない。</span></div>
</div>
<div class="scene" id="s4">
 <div class="ln w" data-k="d1" style="left:84px;top:1096px;font-size:46px"><span>自分たちが手がけた建物を見て、</span></div>
 <div class="ln m w" data-k="d2" style="left:80px;top:1176px;font-size:94px"><span>「役に立ってるんだな」</span></div>
 <div class="ln w" data-k="d3" style="left:84px;top:1346px;font-size:38px;color:#d6d6d6"><span>鉄筋工事の会社で20年以上</span></div>
 <div class="ln w" data-k="d4" style="left:84px;top:1402px;font-size:38px;color:#d6d6d6"><span>丸正誠伸興業　熊谷元太さん</span></div>
</div>

<div class="scene" id="s5" style="background:#fff">
 <div class="ln m" data-k="e1" style="left:84px;top:340px;font-size:104px"><span>求人票では</span></div>
 <div class="ln m" data-k="e2" style="left:84px;top:478px;font-size:104px"><span>伝わらないことを、</span></div>
 <div id="form"></div>
 <div class="ln m" data-k="e3" style="left:84px;top:1328px;font-size:76px"><span>記事・写真・動画で届ける。</span></div>
</div>

<div class="scene" id="s6" style="background:var(--ink)">
 <div class="ph" id="op" style="left:436px;top:330px;width:560px;height:745px"><img src="assets/operator.jpg"></div>
 <div class="ln m w" data-k="f1" style="left:84px;top:330px;font-size:104px"><span>取材</span></div>
 <div class="ln m w" data-k="f2" style="left:84px;top:480px;font-size:104px"><span>撮影</span></div>
 <div class="ln m w" data-k="f3" style="left:84px;top:630px;font-size:104px"><span>執筆</span></div>
 <div class="ln m w" data-k="f4" style="left:84px;top:1112px;font-size:92px"><span>届けているのは、</span></div>
 <div class="ln m w" data-k="f5" style="left:84px;top:1232px;font-size:124px"><span>元・施工管理。</span></div>
 <div class="ln w" data-k="f6" style="left:84px;top:1412px;font-size:40px;color:#d6d6d6"><span>運営者 山本悠介／建設現場に4年</span></div>
</div>

<div class="scene" id="s7" style="background:#fff;text-align:center">
 <img id="logo" class="abs" src="assets/logo.jpg" style="left:390px;top:330px;width:300px;height:300px;mix-blend-mode:multiply;filter:contrast(1.1) brightness(1.04)">
 <div class="ln m" data-k="g1" style="left:0;width:1080px;top:650px;font-size:148px;padding-right:0"><span>北海道建設人</span></div>
 <div class="abs" id="rule" style="left:120px;top:880px;width:840px;height:3px;background:#1a1a1a"></div>
 <div class="ln m" data-k="g2" style="left:0;width:1080px;top:930px;font-size:76px;padding-right:0"><span>北海道の建設業で働く</span></div>
 <div class="ln m" data-k="g3" style="left:0;width:1080px;top:1042px;font-size:76px;padding-right:0"><span>「人」を取材するメディア</span></div>
 <div class="ln" data-k="g4" style="left:0;width:1080px;top:1240px;font-size:56px;letter-spacing:.03em;padding-right:0"><span>kensetsu-jin.com</span></div>
</div>
<div id="label"><span class="n m">北海道建設人</span><i></i><span class="d">建設業で働く「人」の取材メディア</span></div>

<script>
const $=q=>document.querySelector(q),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(t,a,d)=>cl((t-a)/d),out=x=>1-Math.pow(1-x,4),io=x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2,mix=(a,b,p)=>a+(b-a)*p;
// 名前：[文字,上端,サイズ,点灯時刻]
const N=[['北',285,150,6.5],['海',435,150,6.6],['道',585,150,6.7],['建',790,150,7.9],['設',940,150,8.0],['人',1128,300,9.2]];
$('#name').innerHTML=N.map(n=>\`<div class="ch" style="top:\${n[1]}px;font-size:\${n[2]}px;line-height:\${n[2]}px;width:\${n[2]}px">\${n[0]}</div>\`).join('');
$('#ruby').innerHTML='<div class="rb" style="top:290px;height:440px">ほっかいどう</div><div class="rb" style="top:795px;height:290px">けんせつ</div><div class="rb" style="top:1100px;left:84px;width:300px;height:36px;writing-mode:horizontal-tb">じん</div>';
const F=[['職種',430],['給与',300],['休日',360]],G=['想い','技術','現場の空気'];
$('#form').innerHTML='<div class="abs" id="ftab" style="left:84px;top:650px;width:912px;border-top:4px solid #1a1a1a"></div>'
 +F.map((f,i)=>\`<div class="row" style="top:\${654+i*84}px;height:84px"><b>\${f[0]}</b><u style="width:\${f[1]}px"></u></div>\`).join('')
 +G.map((g,i)=>\`<div class="row new" style="top:\${906+i*122}px;height:122px"><span class="m">\${g}</span></div>\`).join('');
const T={a1:-1,a2:-1,a3:-1,b1:3.3,b2:3.75,c1:6.7,c2:7.9,c3:8.05,c4:9.2,c5:9.35,c6:9.5,d1:12.7,d2:13.1,d3:13.7,d4:13.8,e1:16.95,e2:17.15,e3:19.9,f1:22.7,f2:22.9,f3:23.1,f4:22.5,f5:22.75,f6:23.3,g1:26.25,g2:26.6,g3:26.75,g4:27.2};
const lines=[...document.querySelectorAll('.ln')];
const wipe=(el,p)=>{el.style.clipPath=\`inset(\${(1-p)*100}% 0 0 0)\`};
const show=(el,v)=>{el.style.display=v?'':'none'};
const rect=(el,x,y,w,h)=>{Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})};
window.seek=t=>{
 for(const l of lines){const p=out(P(t,T[l.dataset.k],.55));l.firstChild.style.transform=\`translateY(\${(1-p)*110}%)\`;l.style.visibility=p>0?'':'hidden'}
 show($('#s1'),t<3.1);
 $('#rebar img').style.transform=\`scale(\${1.02+t*.018})\`;
 {const p=io(P(t,.9,1.9)),y=mix(1960,-60,p);let s='polygon(0 1920px';for(let x=0;x<=1080;x+=45)s+=\`,\${x}px \${y+Math.sin(x/150+t*3.2)*13*(1-p*.5)+Math.sin(x/67-t*4)*5}px\`;$('#conc').style.clipPath=s+',1080px 1920px)'}
 // S2→S3
 const a=io(P(t,5.9,.75));
 show($('#s2bg'),t>=3.1&&t<6.8);show($('#s2'),t>=3.1&&t<5.95);
 show($('#s3'),t>=5.9&&t<13);$('#s3').style.clipPath='none';$('#s3').style.opacity=P(t,5.9,.45);
 [...$('#name').children].forEach((c,i)=>{const p=out(P(t,N[i][3],.5));c.style.color=\`rgb(\${mix(214,26,p)},\${mix(214,26,p)},\${mix(214,26,p)})\`});
 [...$('#ruby').children].forEach((c,i)=>{c.style.opacity=P(t,[6.6,7.9,9.2][i],.4)});
 {const p=out(P(t,6.5,.7));$('#map').style.clipPath=\`inset(0 \${(1-p)*100}% 0 0)\`}
 // 作業中の職人：全面→枠
 const wk=$('#worker');show(wk,t>=3.1&&t<13);
 rect(wk,mix(0,768,a),mix(320,790,a),mix(1080,228,a),mix(900,300,a));
 wk.style.filter=\`grayscale(\${1-P(t,7.9,.6)}) brightness(\${mix(.86,1,a)})\`;
 wk.firstChild.style.transform=\`scale(\${mix(1+.02*(t-3.1),1.0,a)})\`;wk.firstChild.style.objectPosition='44% 0';
 // 取材相手：枠→全面
 const pr=$('#person'),b=io(P(t,12.1,.8)),q=out(P(t,9.2,.6));show(pr,t>=9.2&&t<17.3);
 rect(pr,mix(768,0,b),mix(1128,320,b),mix(228,1080,b),mix(300,900,b));
 pr.style.clipPath=\`inset(\${(1-q)*100}% 0 0 0)\`;pr.firstChild.style.transform=\`scale(\${1+.012*cl(t-12.9,0,9)})\`;
 show($('#s4bg'),t>=12.1&&t<17.3);$('#s4bg').style.opacity=P(t,12.1,.35);
 wk.style.opacity=1-P(t,12.1,.35);
 show($('#s4'),t>=12.1&&t<17.3);
 $('#fade').style.opacity=t<3.1?0:t<12?1-P(t,5.85,.3):P(t,12.55,.4);show($('#fade'),t>=3.1&&t<17.3);
 // S5
 show($('#s5'),t>=16.6&&t<22.8);wipe($('#s5'),io(P(t,16.6,.6)));
 [...document.querySelectorAll('.row')].forEach((r,i)=>{const n=i>=3,p=out(P(t,n?18.3+(i-3)*.4:17.3+i*.08,.45));r.style.clipPath=\`inset(0 \${(1-p)*100}% 0 0)\`});
 $('#ftab').style.transform=\`scaleX(\${out(P(t,17.2,.5))})\`;$('#ftab').style.transformOrigin='0 0';
 // S6
 show($('#s6'),t>=22&&t<26.8);wipe($('#s6'),io(P(t,22,.6)));
 $('#op').style.clipPath=\`inset(0 0 \${(1-out(P(t,22.4,.8)))*100}% 0)\`;$('#op img').style.transform=\`scale(\${1+.01*cl(t-22,0,5)})\`;
 // S7
 show($('#s7'),t>=26);wipe($('#s7'),io(P(t,26,.6)));
 $('#logo').style.opacity=P(t,26.25,.4);$('#rule').style.transform=\`scaleX(\${out(P(t,26.5,.7))})\`;
 // 常時ラベル
 const L=$('#label'),vis=t<5.9||(t>=12.7&&t<26.25);show(L,vis);
 L.style.color=(t>=17&&t<22.42)?'#1a1a1a':'#fff';L.style.opacity=t<3?1:t<5.9?1:t<13.2?P(t,12.8,.3):1;
};
</script></body></html>`;
fs.writeFileSync('index.html',html);
