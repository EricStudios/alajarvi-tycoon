# Kokoaa artifact-version: lyhyet äänet paketteihin, muut sellaisinaan. python3 tools/build_artifact.py <kohde>
import os,sys,json,shutil
from niputa_kpt import niputa
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=sys.argv[1];shutil.rmtree(R,ignore_errors=True)
PK=[];X={}
for d in('audio','css','fonts','img','js'):
    for r,_,fs in os.walk(f'{S}/{d}'):
        if '__pycache__' in r:continue
        for f in sorted(fs):
            p=os.path.join(r,f);u=os.path.relpath(p,S)
            if u.startswith(('audio/radio/p/','audio/puhe/','audio/soitto/','audio/ads/')) and f.endswith('.mp3'):PK.append(u);continue
            os.makedirs(os.path.dirname(f'{R}/{u}'),exist_ok=True);shutil.copy(p,f'{R}/{u}')
niputa(R);os.makedirs(f'{R}/audio/pak');n=0;b=b''
def ulos():
    global n,b
    if b:open(f'{R}/audio/pak/{n}.mp3','wb').write(b);n+=1;b=b''
last='';PK.sort(key=lambda u:(u.startswith('audio/soitto/p_'),u.startswith('audio/ads/'),u.startswith('audio/puhe/k') and u[12:-4].isdigit())) # mainokset, kylän puheet ja puhelinpelien kappaleet viimeisiin paketteihin, jotta vanhat paketit eivät muutu. Versiossa saa olla enintään 512 tiedostoa
for u in PK:
    k='kyla' if u.startswith('audio/puhe/k') and u[12:-4].isdigit() else u.split('/')[1];q=open(f'{S}/{u}','rb').read()
    if b and(len(b)+len(q)>(900000 if k in('ads','kyla') else 1700000) or k!=last):ulos()
    last=k;X[u]=[n,len(b),len(q)];b+=q
ulos();open(f'{R}/js/pakit.js','w').write('window.PAKIT='+json.dumps(X,separators=(',',':')))
h=open(f'{S}/index.html').read();
# peräkkäisiä pieniä osia yhteen, koska versiossa saa olla enintään 512 tiedostoa. Järjestys ei muutu, ja kpt.js pysyy omana (se lukee oman osoitteensa)
for uusi,osat in(('tiedot',('quiz','local','quiz2','quiz3','society','satire','betadata')),('kylaosat',('kylat','selkea','vaatekaappi','kortit','tavara','pussi'))):
    rivit=[f'<script src="js/{o}.js"></script>' for o in osat];i=h.index(rivit[0]);j=h.index(rivit[-1])+len(rivit[-1]);assert h[i:j].split()==' '.join(rivit).split(),h[i:j]
    h=h[:i]+f'<script src="js/{uusi}.js"></script>'+h[j:];t=''
    for o in osat:t+=open(f'{R}/js/{o}.js').read().rstrip()+'\n;\n';os.remove(f'{R}/js/{o}.js')
    open(f'{R}/js/{uusi}.js','w').write(t)
a='<script src="js/audio.js"></script>';assert h.count(a)==1
open(f'{R}/index.html','w').write(h.replace(a,'<script src="js/pakit.js"></script>\n'+a));print(n,'pakettia',len(X),'ääntä')
# versio saa olla enintään 256 Mt: pelin taustamusiikki 88 kbit/s vain tähän versioon. Luuppikohdat pysyvät, koska koodaajan viive merkitään tiedostoon samalla tavalla
import subprocess
from concurrent.futures import ThreadPoolExecutor
M=f'{R}/audio/music/'
def kevyt(f):
    t=M+f+'.tmp.mp3';subprocess.run(['ffmpeg','-v','error','-y','-threads','1','-i',M+f,'-map','0:a','-map_metadata','-1','-c:a','libmp3lame','-b:a','88k',t],check=True);os.replace(t,M+f) if os.path.getsize(t)<os.path.getsize(M+f) else os.remove(t)
with ThreadPoolExecutor(4) as e:list(e.map(kevyt,sorted(f for f in os.listdir(M) if f.endswith('.mp3'))))
koko=sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(R) for f in fs);print(koko,'tavua');assert koko<256<<20
maara=sum(len(f) for _,_,f in os.walk(R));print(maara,'tiedostoa');assert maara<=512
