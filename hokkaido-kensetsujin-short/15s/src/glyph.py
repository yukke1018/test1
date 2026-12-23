import re,json,glob
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
css=open('node_modules/@fontsource/noto-serif-jp/900.css').read()
def find(ch):
    for b in re.findall(r'@font-face\s*{.*?}',css,re.S):
        f=re.search(r'url\(\./files/([^)]+\.woff2)\)',b)[1];r=re.search(r'unicode-range:\s*([^;]+);',b)
        if not r: continue
        for x in r[1].split(','):
            x=x.strip()[2:].split('-');lo=int(x[0],16);hi=int(x[-1],16)
            if lo<=ord(ch)<=hi:return 'node_modules/@fontsource/noto-serif-jp/files/'+f
out={}
for ch in '人入':
    F=TTFont(find(ch));gs=F.getGlyphSet();p=DecomposingRecordingPen(gs);gs[F.getBestCmap()[ord(ch)]].draw(p)
    cs=[];cur=None;N=14
    for op,a in p.value:
        if op=='moveTo':cur=[a[0]];cs.append(cur)
        elif op=='lineTo':
            s=cur[-1]
            for i in range(1,N+1):cur.append((s[0]+(a[0][0]-s[0])*i/N,s[1]+(a[0][1]-s[1])*i/N))
        elif op=='curveTo':
            s=cur[-1]
            for i in range(1,N+1):
                t=i/N;u=1-t;cur.append(tuple(u**3*s[k]+3*u*u*t*a[0][k]+3*u*t*t*a[1][k]+t**3*a[2][k] for k in(0,1)))
        elif op=='qCurveTo':
            pts=list(a);s=cur[-1]
            for j in range(len(pts)-1):
                c=pts[j];e=pts[j+1] if j==len(pts)-2 else ((pts[j][0]+pts[j+1][0])/2,(pts[j][1]+pts[j+1][1])/2)
                for i in range(1,N+1):
                    t=i/N;u=1-t;cur.append(tuple(u*u*s[k]+2*u*t*c[k]+t*t*e[k] for k in(0,1)))
                s=e
    xs=[q[0] for c in cs for q in c];ys=[q[1] for c in cs for q in c];x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
    out[ch]=dict(asp=(x1-x0)/(y1-y0),c=[[[round((q[0]-x0)/(x1-x0),4),round((y1-q[1])/(y1-y0),4)] for q in c] for c in cs])
    print(ch,len(cs),[len(c) for c in cs],out[ch]['asp'],F['head'].unitsPerEm,(x0,x1,y0,y1))
json.dump(out,open('glyph.json','w'))
