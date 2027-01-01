# Kokoaa pelistä oman nettisivun (GitHub Pages): python3 tools/build_web.py <kohdekansio>
import re,shutil,sys,os,json,hashlib
from niputa_kpt import niputa
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=sys.argv[1];os.makedirs(R,exist_ok=True)
for d in('audio','css','fonts','img','js'):shutil.rmtree(f'{R}/{d}',ignore_errors=True);shutil.copytree(f'{S}/{d}',f'{R}/{d}',ignore=shutil.ignore_patterns('__pycache__',*sys.argv[2:]))
niputa(R)
V=hashlib.md5(b''.join(open(p,'rb').read() for d in('js','css') for p in sorted(f'{a}/{x}' for a,_,F in os.walk(f'{S}/{d}') for x in F if x.endswith(('.js','.css'))))+open(f'{S}/index.html','rb').read()+open(f'{S}/tools/sw.js','rb').read()).hexdigest()[:8]
open(f'{R}/.nojekyll','w').close()
h=open(f'{S}/index.html').read()
head='''<meta name="description" content="Suomenkielinen idle tycoon -puhelinpeli Alajärven seudusta. Munkkikärrystä pääkaupungiksi.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Alajärvi">
<meta name="robots" content="noindex">'''
h,n=re.subn(r'<meta name="claude:search" content="[^"]*">',lambda m:head,h);assert n==1
# versio osoitteisiin, ettei selain sekoita vanhoja ja uusia tiedostoja
h=re.sub(r'((?:src|href)="(?:js|css)/[^"?]+\.(?:js|css))"',lambda m:m[1]+'?v='+V+'"',h)
# peli tietää oman versionsa ja huomaa itse, kun sivustolla on uudempi
h=h.replace('<meta name="viewport"',f'<meta name="versio" content="{V}">\n<meta name="viewport"',1);assert 'name="versio"' in h
open(f'{R}/index.html','w').write(h)
json.dump({"v":V},open(f'{R}/versio.json','w'))
# netittä pelaaminen: ydin haetaan heti, muut talteen sitä mukaa kun niitä tarvitaan. Radio ja mainosäänet vaativat netin
tun=lambda p:hashlib.sha256(open(f'{R}/{p}','rb').read()).hexdigest()[:8]
kaikki=[os.path.relpath(f'{a}/{x}',R) for d in('audio','css','fonts','img','js') for a,_,F in os.walk(f'{R}/{d}') for x in F]
ydin=[['',hashlib.sha256(h.encode()).hexdigest()[:8]]]+[[m,tun(m),'?v='+V] for m in re.findall(r'(?:src|href)="((?:js|css)/[^"?]+)\?v=',h)]
yks=[p for p in sorted(kaikki) if p.startswith(('fonts/','audio/sfx/')) or p.startswith('img/') and p.count('/')==1 or p.endswith('.json')]
ydin+=[[p,tun(p)] for p in yks];muut={p:tun(p) for p in sorted(kaikki) if p not in yks and p.startswith(('img/','audio/music/','audio/puhe/','audio/soitto/','js/kpt/'))}
sw=open(f'{S}/tools/sw.js').read()
for k,v in(('__V__',V),('__YDIN__',json.dumps(ydin,separators=(',',':'))),('__MUUT__',json.dumps(muut,separators=(',',':')))):assert sw.count(k)==1,k;sw=sw.replace(k,v)
open(f'{R}/sw.js','w').write(sw);print('versio',V,'ydin',len(ydin),round(sum(os.path.getsize(f'{R}/{q[0]}') for q in ydin if q[0])/1e6,1),'MB, muut',len(muut))
json.dump({"name":"Alajärvi Tycoon","short_name":"Alajärvi","description":"Suomenkielinen idle tycoon Alajärven seudusta","lang":"fi","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","background_color":"#5b2a9d","theme_color":"#26323b","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(f'{R}/manifest.webmanifest','w'),ensure_ascii=False)
