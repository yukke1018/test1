const C=document.getElementById('c'),X=C.getContext('2d'),A=document.createElement('canvas');A.width=1080;A.height=1920;const Y=A.getContext('2d');let g=Y;
const W=1080,H=1920,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,d)=>cl((t-a)/d),mix=(a,b,p)=>a+(b-a)*p;
const eo=x=>x>=1?1:1-Math.pow(2,-10*x),io=x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2,ei=x=>x*x*x;
const bk=x=>{const c=1.9;return x<=0?0:x>=1?1:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const MIN='900 {s}px "Noto Serif JP"',GOT='700 {s}px "Zen Kaku Gothic New"';
// ---- 文字（約物を詰めて1字ずつ動かす）
const HALF={'「':[-.5,.5],'」':[0,.5],'、':[0,.55],'。':[0,.55],'？':[0,.95]};
function layout(s,sz,f,ls=0){g.font=f.replace('{s}',sz);let x=0;return[...s].map(ch=>{const m=HALF[ch],w=m?sz*m[1]:g.measureText(ch).width;const o={ch,x:x+(m?m[0]*sz:0),w};x+=w+ls*sz;o.end=x;return o})}
const width=(s,sz,f,ls=0)=>{const l=layout(s,sz,f,ls);return l[l.length-1].end-ls*sz};
function txt(s,x,y,sz,{f=MIN,c='#fff',al='l',ls=0,t=9,t0=-9,st=.025,out=99}={}){
 if(t<t0||t>out+.25)return;const L=layout(s,sz,f,ls),w=L[L.length-1].end-ls*sz,ox=al=='c'?x-w/2:al=='r'?x-w:x;
 g.save();g.fillStyle=c;g.textBaseline='alphabetic';g.beginPath();g.rect(-200,y-sz*.98,W+400,sz*1.26);g.clip();
 L.forEach((o,i)=>{const p=eo(P(t,t0+i*st,.45)),q=ei(P(t,out,.22));g.font=f.replace('{s}',sz);g.fillText(o.ch,ox+o.x,y+(1-p)*sz*1.25-q*sz*1.3)});g.restore()}
// ---- 「人」：骨組み(Λ)→字
const G=GLYPH;
const HI=G['人'].c.map((c,k)=>{const y0=Math.min(...c.map(p=>p[1])),y1=Math.max(...c.map(p=>p[1]));
 const top=c.reduce((a,p)=>p[1]<a[1]?p:a),ft=k==LEFT?c.reduce((a,p)=>p[0]<a[0]?p:a):c.reduce((a,p)=>p[0]>a[0]?p:a);
 const dx=ft[0]-top[0],dy=ft[1]-top[1],l=Math.hypot(dx,dy),q=c.map(p=>({u:cl(((p[0]-top[0])*dx+(p[1]-top[1])*dy)/l/l),d:((p[0]-top[0])*-dy+(p[1]-top[1])*dx)/l}));
 const B=16,mn=Array(B+1).fill(9),mx=Array(B+1).fill(-9);q.forEach(o=>{const b=Math.round(o.u*B);mn[b]=Math.min(mn[b],o.d);mx[b]=Math.max(mx[b],o.d)});
 return c.map((p,i)=>{const b=Math.round(q[i].u*B);return{x:p[0],y:p[1],u:q[i].u,s:q[i].d>(mn[b]+mx[b])/2?1:-1}})});
// 箱(x中心,y下端,w,h) m:0=骨組み 1=字
function hito(cx,by,w,h,m,lw,c){g.fillStyle=c;const L=cx-w/2,T=by-h;HI.forEach((pts,k)=>{const fx=k==LEFT?0:w,ax=w/2,dx=fx-ax,l=Math.hypot(dx,h),nx=-h/l,ny=dx/l;
 g.beginPath();pts.forEach((p,i)=>{const bx=ax+dx*p.u+nx*p.s*lw/2,b=h*p.u+ny*p.s*lw/2,X0=L+mix(bx,p.x*w,m),Y0=T+mix(b,p.y*h,m);i?g.lineTo(X0,Y0):g.moveTo(X0,Y0)});g.closePath();g.fill()})}
function glyph(ch,cx,cy,w,h,c,sx=1){g.save();g.translate(cx,cy);g.scale(sx,1);g.fillStyle=c;g.beginPath();G[ch].c.forEach(k=>k.forEach((p,i)=>i?g.lineTo((p[0]-.5)*w,(p[1]-.5)*h):g.moveTo((p[0]-.5)*w,(p[1]-.5)*h)));g.fill();g.restore()}
const line=(pts,lw,c,a=1)=>{g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.restore()};
const box=(x,y,w,h,lw,c,a=1)=>line([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],lw,c,a);
const bg=c=>{g.fillStyle=c;g.fillRect(-50,-50,W+100,H+100)};
const K='#0d0d0d',V='#fff';
// ---- 街のなかの6つのΛ [中心x,下端y,幅,高さ,職種,字の大きさ]
const S=[[190,1096,270,126,'大工',240],[450,1180,156,440,'鉄骨',290],[822,760,104,118,'重機',190],[220,1420,320,180,'土木',290],[540,1420,320,180,'塗装',290],[860,1420,320,180,'電気',290]];
const POP=[1.55,2.11,2.31,2.21,2.0,2.41];
function lines(t,c,k){const w=4.5*k,an=1-P(t,POP[1],.2);
 line([[40,1180],[1040,1180]],w,c);
 for(const[x,y,bw]of[[316,980,62],[548,930,66]]){box(x,y,bw,1180-y,3*k,c,.45);for(let r=0;r<(1180-y)/40-1;r++)for(let q=0;q<2;q++){const on=Math.sin(x+r*7+q*3+Math.floor(t*5)*(r%3==q?1.7:0))>.1;g.save();g.globalAlpha*=on?.75:.18;g.fillStyle=c;g.fillRect(x+11+q*26,y+16+r*40,15,20);g.restore()}}
 line([[88,1096],[88,1180]],w,c);line([[292,1096],[292,1180]],w,c);line([[55,1096],[325,1096]],w,c);box(162,1120,42,60,w,c);
 line([[450,740],[450,660]],w,c,an);for(const y of[850,930,1020,1100]){const r=(y-740)/440*78;line([[450-r,y],[450+r,y]],w,c,an)}box(424,880,52,30,w,c,an);
 for(let i=0;i<4;i++)line([[636+i*50,900],[636+i*50,1180]],w,c);for(let i=0;i<6;i++)line([[636,900+i*56],[786,900+i*56]],w,c);
 line([[808,760],[808,1180]],w,c);line([[836,760],[836,1180]],w,c);for(let y=760;y<1180;y+=42)line([[808,y],[836,y+42]],2.5*k,c,.7);
 line([[590,760],[1000,760]],w,c);line([[590,776],[1000,776]],2.5*k,c,.7);line([[822,642],[612,760]],2.5*k,c,.8);line([[822,642],[985,760]],2.5*k,c,.8);g.fillStyle=c;g.fillRect(962,776,34,30);
 const hx=690+Math.sin(t*2.4+.6)*66,hy=836+Math.sin(t*3.1)*18;line([[hx,776],[hx,hy]],2.5*k,c);line([[hx-30,hy+14],[hx,hy],[hx+30,hy+14]],2.5*k,c);g.fillStyle=c;g.fillRect(hx-36,hy+14,72,10);
 for(const[x,h]of[[902,96],[966,66]]){line([[x,1180],[x,1180-h]],w,c);g.beginPath();g.arc(x,1180-h-22,25,0,TAU);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 line([[220,1240],[860,1240]],w,c);line([[24,1420],[1056,1420]],w*1.6,c);for(const x of[60,1020])line([[x,1420],[x,1520]],w*1.4,c)}
function city(t,a,c){g.save();g.globalAlpha=a;lines(t,c,1);
 const tx=((t*560)%1500)-200;g.save();g.beginPath();g.rect(24,1300,1032,120);g.clip();box(tx,1362,110,46,4.5,c);box(tx+110,1380,36,28,4.5,c);for(const q of[26,88,128]){g.beginPath();g.arc(tx+q,1410,8,0,TAU);g.fillStyle=c;g.fill()}g.restore();
 for(let r=0;r<3;r++){const pts=[];for(let x=110;x<=970;x+=20)pts.push([x,1460+r*26+Math.sin(x/42+t*4+r*2)*6]);line(pts,3,c,.45-r*.1)}
 // 走る光
 const b=mix(-260,1300,P(t,.1,1.3));if(t<1.45&&t>.1){g.save();g.beginPath();g.moveTo(b,560);g.lineTo(b+190,560);g.lineTo(b+70,1500);g.lineTo(b-120,1500);g.clip();lines(t,c,2.6);S.forEach(o=>hito(o[0],o[1],o[2],o[3],0,13,c));g.restore()}
 g.restore()}
// ---- ヘルメットと道具（「人」の箱を基準に描く）
function helm(cx,by,w,p,c,b,rot=0,drop=.42){if(p<=0)return;const h=w*.98,r=w*.215;g.save();g.translate(cx-w*.035,by-h+w*.075-(1-p)*w*drop);g.rotate(-.07-(1-p)*.5+rot);g.globalAlpha*=cl(p*3);
 const body=()=>{g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-r,-r*1.35,r,-r*1.35,r,0);g.closePath()},brim=()=>{g.beginPath();g.roundRect(-r*1.18,-r*.06,r*2.62,r*.24,r*.12)};
 g.lineJoin='round';g.strokeStyle=b;g.lineWidth=w*.075;body();g.stroke();brim();g.stroke();g.fillStyle=c;body();g.fill();brim();g.fill();
 g.strokeStyle=b;g.lineWidth=w*.018;g.beginPath();g.moveTo(-r*1.05,-r*.13);g.lineTo(r*1.05,-r*.13);g.stroke();g.beginPath();g.moveTo(-r*.22,-r*.95);g.lineTo(-r*.27,-r*.32);g.moveTo(r*.22,-r*.95);g.lineTo(r*.27,-r*.32);g.stroke();g.restore()}
function tool(k,x,y,s,rot,c){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';
 const R=(a,b,w,h,r=3)=>{g.beginPath();g.roundRect(a,b,w,h,r);g.fill()};
 if(k=='大工'){R(-6,-30,12,92);R(-34,-52,56,26,4);g.beginPath();g.moveTo(20,-50);g.lineTo(44,-34);g.lineTo(20,-28);g.fill()}
 if(k=='鉄骨'){R(-36,-52,72,16,2);R(-36,44,72,16,2);R(-9,-46,18,96,0)}
 if(k=='重機'){R(-16,-60,32,28,5);g.lineWidth=13;g.beginPath();g.moveTo(0,-34);g.lineTo(0,-8);g.arc(0,20,28,-Math.PI/2,Math.PI*.95);g.stroke()}
 if(k=='土木'){R(-6,-56,12,74);R(-22,-62,44,12,6);g.beginPath();g.moveTo(-28,12);g.lineTo(28,12);g.lineTo(26,42);g.quadraticCurveTo(16,62,0,70);g.quadraticCurveTo(-16,62,-26,42);g.fill()}
 if(k=='塗装'){R(-44,-60,80,30,7);g.lineWidth=9;g.beginPath();g.moveTo(38,-45);g.lineTo(52,-45);g.lineTo(52,-10);g.lineTo(0,-10);g.lineTo(0,14);g.stroke();R(-9,12,18,52,8)}
 if(k=='電気'){g.beginPath();[[14,-62],[-34,8],[-4,8],[-14,64],[36,-14],[6,-14]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()}
 g.restore()}
// ---- 北海道
const MAP=new Path2D(MAPD),MS=1.66,MX=40,MY=640;
const CITY=[[212,214],[126,296],[288,232],[60,404],[172,120],[246,306]];
const mp=i=>[MX+CITY[i][0]*MS,MY+CITY[i][1]*MS];
const FOCUS=1;
const corner=(x,y,w,h,l,lw,c)=>{for(const[sx,sy]of[[0,0],[1,0],[0,1],[1,1]]){const a=x+sx*w,b=y+sy*h,dx=sx?-l:l,dy=sy?-l:l;line([[a+dx,b],[a,b],[a,b+dy]],lw,c)}};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const grid=i=>[212+(i%3)*312,i<3?1010:1390];
const T={crowd:3.05,map:5.15,talk:6.25,send:8.15,flip:9.3,end:11.75};
function brand(t){if(t<T.crowd+.3||t>=T.end)return;const inv=!(t>=T.map+.3&&t<T.talk+.28);txt('北海道建設人',84,318,40,{c:inv?K:V,ls:.12,t,t0:T.crowd+.35})}
function draw(t){
 if(t<T.crowd+.45){ // 1 問い・2 捻り
  bg(K);const z=1+.035*eo(P(t,0,3));g.save();g.translate(540,1420);g.scale(z,z);g.translate(-540,-1420);
  city(t,mix(1,.18,P(t,1.55,.4)),V);
  S.forEach((s,i)=>{const d=i==0?.42:.3,q=P(t,POP[i],d),m=bk(q),sz=s[5],bw=mix(s[2],sz,m),bh=mix(s[3],sz*.98,m),cy=s[1]-s[3]/2;
   hito(s[0],mix(s[1],cy+bh/2+(i==1?60:i==2?20:0),q)+Math.sin(q*Math.PI)*(i==0?-70:-36),bw,bh,cl(m,0,1.08),mix(5,14,q),V)});g.restore();
  txt('この景色に、',84,410,84,{t,t0:-9,out:1.38,st:0});txt('人は何人いる？',84,562,136,{t,t0:-9,out:1.38,st:0});
  if(t>=1.6){const n=POP.filter(p=>t>=p+.03).length,last=[...POP].sort()[n-1]+.03,b=1+.25*(1-eo(P(t,last,.3)));
   g.save();g.translate(84,570);g.scale(b,b);txt(String(n),0,0,310,{});txt('人',196,-2,92,{f:GOT,c:'#9a9a9a'});g.restore()}
 }
 if(t>=T.crowd&&t<T.map+.5){ // 3 建設業の人
  const p=io(P(t,T.crowd,.5));g.save();g.beginPath();g.arc(540,1100,p*1500,0,TAU);g.clip();bg(V);
  txt('つくったのは、',84,470,104,{c:K,t,t0:3.2,out:T.map-.1});txt('建設業の人。',84,640,146,{c:K,t,t0:3.32,out:T.map-.1});
  S.forEach((s,i)=>{const q=io(P(t,T.crowd+.02+i*.03,.55)),[gx,gy]=grid(i),sz=s[5],w=mix(sz,196,q);
   const x=mix(s[0],gx,q),hop=Math.sin(P(t,4.35+i*.07,.4)*Math.PI)*-26,y=mix(s[1]-s[3]/2+sz/2+(i==1?60:i==2?20:0),gy,q)-Math.sin(q*Math.PI)*60+hop;
   hito(x,y,w,w*.98,1,0,K);const hp=bk(P(t,3.6+i*.05,.32));helm(x,y,w,hp,K,V);const tp=bk(P(t,3.7+i*.05,.32));if(tp>0)tool(s[4],x+(i==1?142:126),y-104,.92*tp,.22+Math.sin(P(t,4.35+i*.07,.4)*TAU)*.35,K);
   txt(s[4],gx+18,gy+70,56,{f:GOT,c:K,al:'c',t,t0:3.62+i*.05,out:T.map-.1})});g.restore()}
 if(t>=T.map&&t<T.talk+.5){ // 4 会いに行く
  const p=io(P(t,T.map,.4));g.save();g.beginPath();g.rect(0,H*(1-p),W,H);g.clip();bg(K);
  const[fx,fy]=mp(FOCUS),zz=io(P(t,T.talk-.2,.6)),z=mix(1,4.6,zz);g.save();g.translate(mix(fx,300,zz),mix(fy,1250,zz));g.scale(z,z);g.translate(-fx,-fy);
  g.save();g.translate(MX,MY);g.scale(MS,MS);g.strokeStyle='#fff';g.lineWidth=2;g.lineJoin='round';g.fillStyle='#2b2b2b';g.globalAlpha=eo(P(t,T.map+.05,.4));g.fill(MAP);g.stroke(MAP);g.restore();
  CITY.forEach((_,i)=>{const[x,y]=mp(i),q=bk(P(t,T.map+.16+i*.035,.32)),f=i==FOCUS,on=f?P(t,T.map+.62,.2):0;if(q>0){const w=70*q*(1+on*.2);g.save();if(!f)g.globalAlpha*=mix(1,.4,P(t,T.map+.62,.25));hito(x,y+36*q,w,w*.98,1,0,V);helm(x,y+36*q,w,1,V,'#2b2b2b');g.restore()}});
  const v=io(P(t,T.map+.2,.5)),s=mix(800,140,v),cx=mix(500,fx,v),cy=mix(1010,fy-6,v);corner(cx-s/2,cy-s/2,s,s,s*.22,mix(9,5,v),V);g.restore();
  const ra=P(t,T.map+.2,.12)*(1-P(t,T.talk-.16,.1));if(ra>0){const rx=cx-s/2,ry=cy-s/2-22;g.save();g.globalAlpha=ra*(Math.sin(t*14)>-.3?1:.2);g.fillStyle=V;g.beginPath();g.arc(rx+13,ry-14,13,0,TAU);g.fill();g.globalAlpha=ra;g.font=GOT.replace('{s}',44);g.lineWidth=12;g.lineJoin='round';g.strokeStyle='#1c1c1c';g.strokeText('REC',rx+38,ry+2);g.fillText('REC',rx+38,ry+2);g.restore()}
  txt('会いに行く。',84,520,158,{t,t0:T.map+.08,out:T.talk-.12});g.restore()}
 const cx0=268,cy0=1010; // 人/入 の位置
 if(t>=T.talk&&t<T.end+.5){ // 5〜7 白い画面
  const p=io(P(t,T.talk+.02,.45));g.save();g.beginPath();g.arc(300,1250,p*1700,0,TAU);g.clip();bg(V);
  if(t<T.send+.3){ // 話を聞く
   const o=1-io(P(t,T.send-.06,.24));txt('話を聞く。',84,520,158,{c:K,t,t0:T.talk+.16,out:T.send-.08});
   line([[84,1444],[84+912*eo(P(t,T.talk+.22,.45))*o,1444]],5,K);
   const bs=[[590,1214,96],[706,1130,110],[844,1268,116]];bs.forEach((b,i)=>{const r=bk(P(t,T.talk+.24+i*.08,.36))*o,h=(1441-b[1])*r;if(r<=.01)return;box(b[0],1441-h,b[2],h,5,K);if(i==2)line([[b[0]-14,1441-h],[b[0]+58,1441-h-64*r],[b[0]+130,1441-h]],5,K);g.save();g.beginPath();g.rect(b[0],1441-h,b[2],h-8);g.clip();const n=i==2?2:3,ww=i==2?28:14;for(let y=0;1441-h+26+y*46+24<1432;y++)for(let k=0;k<n;k++){const lit=t>T.talk+.6+((y*3+k*5+i*2)%7)*.08;g.fillStyle=lit?K:'#d9d9d9';g.fillRect(b[0]+18+k*(i==2?52:i==1?30:23),1441-h+26+y*46,ww,24)}g.restore()});
   const hop=Math.abs(Math.sin(P(t,T.talk+.5,.95)*Math.PI*3))*-18,hy=1441+hop+(1-o)*0;if(o>0){g.save();g.globalAlpha=1;const w=330;g.beginPath();g.rect(0,0,W,1442);g.clip();hito(286,hy+(1-o)*460,w,w*.98,1,0,K);helm(286,hy+(1-o)*460,w,1,K,V);g.restore()}
   const q=eo(P(t,T.talk+.26,.34))*o;if(q>.01){g.save();g.translate(290,1052);g.scale(q,q);g.translate(-290,-1052);g.fillStyle=K;rr(84,660,912,316,44);g.fill();g.beginPath();g.moveTo(240,966);g.lineTo(290,1046);g.lineTo(362,966);g.fill();
    txt('取材した方の言葉',140,752,42,{f:GOT,c:'#b5b5b5',t,t0:T.talk+.34,st:.006});txt('「役に立ってるんだな」',134,890,81,{t,t0:T.talk+.38,st:.014});g.restore()}
  }
  if(t>=T.send&&t<T.flip+.5){ // 届ける
   txt('届ける。',84,520,158,{c:K,t,t0:T.send+.14,out:T.flip-.06});
   ['記事','写真','動画'].forEach((n,i)=>{const q=bk(P(t,T.send+.1+i*.1,.4)),o=ei(P(t,T.flip-.08,.3));if(q<=0)return;const x=228+i*312,y=950+(1-q)*760-(i==1?0:o*1500);g.save();g.translate(x,y);g.rotate((1-q)*.35+(i-1)*.035);
    {g.save();if(i==1)g.globalAlpha=1-P(t,T.flip-.08,.16);g.fillStyle=K;rr(-138,-210,276,420,22);g.fill();if(i==1&&o>0){g.fillStyle=V;g.fillRect(-114,-182,228,298)}g.restore()}
    if(i==0){const r=eo(P(t,T.send+.4,.6));g.fillStyle=V;g.fillRect(-108,-178,216,138);hito(4,-52,100,98,1,0,K);helm(4,-52,100,1,K,V);[1,1,.9,1,.55].forEach((w,k)=>{g.fillStyle=k?'#9a9a9a':V;g.fillRect(-108,-8+k*40,216*w*cl(r*5-k),k?12:20)})}
    if(i==1&&o<=0){g.fillStyle=V;g.fillRect(-114,-182,228,298);hito(4,88,190,186,1,0,K);helm(4,88,190,1,K,V);const f=1-P(t,T.send+.6,.28);if(t>T.send+.6&&f>0){g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(-138,-210,276,420)}}
    if(i==2){g.fillStyle=V;rr(-114,-182,228,364,14);g.fill();const b=1+.1*Math.sin(t*9);g.fillStyle=K;g.beginPath();g.moveTo(-34*b,-62*b);g.lineTo(56*b,-10);g.lineTo(-34*b,42*b);g.fill();g.fillStyle='#ccc';g.fillRect(-90,140,180,9);g.fillStyle=K;g.fillRect(-90,140,180*P(t,T.send+.4,1),9)}
    g.restore();txt(n,x,1262,60,{al:'c',f:GOT,c:K,t,t0:T.send+.32+i*.08,out:T.flip-.1})})}
  if(t>=T.flip-.08){ // 人→入（写真カードの人がそのまま大きくなる）
   txt('建設業は、',84,740,112,{c:K,t,t0:T.flip+.08});
   const F=T.flip+1.27,q=io(P(t,T.flip-.08,.42)),f=io(P(t,F,.36)),c=Math.cos(f*Math.PI),b=1+.12*Math.sin(f*Math.PI);
   {const e=P(t,T.flip-.08,.14);if(e<1){g.save();g.globalAlpha=1-e;helm(mix(544,cx0,q),mix(1038,cy0+180,q)-e*60,mix(190,368,q),1,K,'rgba(0,0,0,0)');g.restore()}}
   glyph(f<.5?'人':'入',mix(544,cx0,q),mix(945,cy0,q),mix(190,368,q)*b,mix(186,361,q)*b,K,Math.abs(c));
   txt('を知れば、',482,1092,112,{c:K,t,t0:T.flip+.1,st:.018,out:F-.04});txt('りたくなる。',482,1092,95,{c:K,t,t0:F+.18,st:.02})}
  g.restore()}
 if(t>=T.end){ // 8 名前
  const p=io(P(t,T.end,.42));g.save();g.beginPath();g.arc(cx0,cy0,p*1800,0,TAU);g.clip();bg(K);
  const u=290,x0=540-u*1.02,ch=[['北',0,0],['海',1,0],['道',2,0],['建',0,1],['設',1,1]];
  ch.forEach(([k,cx,cy],i)=>{const q=bk(P(t,T.end+.16+i*.05,.38));if(q<=0)return;g.save();g.beginPath();const X0=x0+cx*u*1.02,Y0=640+cy*330;g.rect(X0-u/2-20,Y0-265,u+40,320);g.clip();g.font=MIN.replace('{s}',u);g.fillStyle=V;g.textAlign='center';g.fillText(k,X0,Y0-(1-q)*330);g.restore()});
  const m=io(P(t,T.end+.06,.55)),sz=mix(368,u*.952,m),px=mix(cx0,x0+2*u*1.02,m),py=mix(cy0,862,m);
  const ph=bk(P(t,13.45,.34)),bow=io(P(t,13.92,.26))-io(P(t,14.36,.26)),sq=Math.sin(P(t,13.6,.22)*Math.PI)*.05,by=py+sz*.49;
  g.save();g.translate(px,by);g.transform(1,0,-.46*bow,1-.13*bow-sq,0,0);g.translate(-px,-by);
  glyph(m<.3?'入':'人',px,py,sz,sz*.98,V,Math.abs(Math.cos(Math.min(1,m/.6)*Math.PI)));if(ph>0)helm(px-sz*.02*bow,by+sz*.03*bow,sz,ph,V,K,.42*bow,.2);g.restore();
  line([[84,1076],[mix(84,996,eo(P(t,T.end+.4,.5))),1076]],4,V);
  txt('北海道の建設業で働く',540,1202,84,{al:'c',t,t0:T.end+.42,st:.012});txt('「人」を取材するメディア',540,1320,84,{al:'c',t,t0:T.end+.52,st:.012});
  txt('kensetsu-jin.com',540,1420,42,{f:GOT,al:'c',c:'#a8a8a8',t,t0:T.end+1.3,st:.008,ls:.03});g.restore()}
 brand(t);
}
window.seek=(t,n=5)=>{for(let i=0;i<n;i++){g=Y;Y.setTransform(1,0,0,1,0,0);Y.globalAlpha=1;draw(Math.min(14.999,t+(n>1?i/n*.5/30:0)));X.globalAlpha=1/(i+1);X.drawImage(A,0,0)}};
