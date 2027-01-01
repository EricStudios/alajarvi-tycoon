# ChatKPT:n ja Klauden osat (js/kpt/) neljään nippuun ja Kalevala ja kuvantunnistus (silma) omikseen: niputa('<julkaisukansio>') muuttaa julkaistavan kopion, ei lähdettä.
# Selain tekee silloin 4 hakua 19 sijasta, ja testiversio pysyy tiedostorajan alla.
import os,re
NIPUT=(('k1',('sanat','kielioppi','paattely','keskustelut')),('k2',('tieto1','tieto2','tieto3','tieto4','tieto5','tieto6','en')),('k3',('tietopankki',)),('k4',('taidot','arki','tietaja','python','luova','netti','aivot','klaudepelit','klaude','sovellus')))
def niputa(R):
    K=f'{R}/js/kpt';p=f'{R}/js/kpt.js';s=open(p,encoding='utf-8').read();m=re.search(r'/\*OSAT\*/(.*?)/\*OSAT\*/',s,re.S);assert m
    jarj=re.findall(r"\['(\w+)',",m[1]);assert jarj==[o for _,L in NIPUT for o in L],f'kpt.js:n OSAT ja NIPUT eroavat: {jarj}'
    koot=[]
    for n,L in NIPUT:
        b=';\n'.join(open(f'{K}/{o}.js',encoding='utf-8').read() for o in L)
        for o in L:os.remove(f'{K}/{o}.js')
        open(f'{K}/{n}.js','w',encoding='utf-8').write(b);koot.append([n,round(len(b.encode())/1000)])
    jaa=sorted(os.listdir(K));assert jaa==['k1.js','k2.js','k3.js','k4.js','kalevala.js','silma.bin','silma.js'],jaa
    s=s[:m.start()]+'/*OSAT*/'+repr(koot).replace(' ','')+'/*OSAT*/'+s[m.end():];open(p,'w',encoding='utf-8').write(s);return koot
