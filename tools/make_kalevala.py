# Pakkaa opetetun pienen kielimallin puhelimeen: js/kpt/kalevala.js. Malli on opetettu tätä peliä varten Kalevalasta (1849, vapaa teos): tools/opeta_kalevala.py
# python3 tools/make_kalevala.py kalevala.npz kalevala.txt
import numpy as np,sys,re,base64,os,json
z=np.load(sys.argv[1]);o={'v':str(z['V'])}
for k in 'eWUboc':
    m=z[k].astype(np.float32);s=float(np.abs(m).max())/127;o[k]=[list(m.shape),round(s,7),base64.b64encode(np.round(m/s).astype(np.int8).tobytes()).decode()]
S=set(re.findall('[a-zåäö]+',open(sys.argv[2],encoding='latin-1').read().lower()));n=len(S)*12//8*8;B=bytearray(n//8)
def hs(w):
    h=5381;g=52711
    for c in w:h=(h*33^ord(c))&0xffffffff;g=(g*31+ord(c))&0xffffffff
    return [(h+i*g)%n for i in range(6)]
for w in S:
    for h in hs(w):B[h>>3]|=1<<(h&7)
o['b2']=[n,base64.b64encode(bytes(B)).decode()]
T='// Pieni kielimalli (GRU, 256 solua), opetettu Kalevalan teksteillä tätä peliä varten. Tehty koneella: tools/make_kalevala.py\nglobalThis.KPTR='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';\n'
open(os.path.dirname(os.path.abspath(__file__))+'/../js/kpt/kalevala.js','w',encoding='utf8').write(T);print('sanoja',len(S),round(len(T)/1e3),'kt')
