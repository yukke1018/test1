import json
js=open('main.js',encoding='utf8').read().replace('GLYPH',open('glyph.json').read(),1).replace('MAPD','"'+open('hokkaido.txt').read()+'"',1)
g=json.load(open('glyph.json'))['人']['c'];left=0 if min(p[0] for p in g[0])<min(p[0] for p in g[1]) else 1
js=f'const LEFT={left};\n'+js
open('index.html','w',encoding='utf8').write('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="node_modules/@fontsource/noto-serif-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/zen-kaku-gothic-new/700.css"><style>*{margin:0}</style><canvas id="c" width="1080" height="1920" style="display:block"></canvas><script>'+js+'</script>')
