# Etsii saman nimen törmäykset: U.x=, A.x=, P.x= tai G.x= määritelty kahdessa tiedostossa niin, ettei jälkimmäinen kutsu edellistä.
# Käyttö: python3 tools/nimet.py   Tyhjä tulos = kunnossa. Tarkoitetut korvaukset luetellaan kohdassa SAA.
import re,glob,os,collections
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');J=re.findall(r'src="(js/[^"?]+)',open(R+'/index.html').read())
SAA=set(open(R+'/tools/nimet_ok.txt').read().split()) if os.path.exists(R+'/tools/nimet_ok.txt') else set()
D=collections.defaultdict(list);T={}
for f in J:
    s=T[f]=open(R+'/'+f).read()
    for m in re.finditer(r'(?<![\w.$])(U|A|P|G|V|M|MAP|SND|AVA)\.([A-Za-z_]\w*)=(?!=)',s):
        k=m.group(1)
        if k in('V','M') : k={'V':'AVA','M':'MAP'}[k] if re.search(r'\b'+k+r'=g\.'+{'V':'AVA','M':'MAP'}[k],s) else None
        if k:D[(k,m.group(2))].append((f,m.start()))
n=0
for (k,x),L in sorted(D.items()):
    F=[]
    for f,i in L:
        if f not in F:F.append(f)
    if len(F)<2 or k+'.'+x in SAA:continue
    for f in F[1:]:
        s=T[f];i=min(i for g,i in L if g==f);alk=s[:i]
        lk={'AVA':'(?:V|AVA|g\\.AVA)','MAP':'(?:M|MAP|g\\.MAP)'}.get(k,k)
        if not re.search(r'=\s*'+lk+r'\.'+x+r'\b(?!=)',alk[-1500:]) and not re.search(r'=\s*'+lk+r'\.'+x+r'\b(?!=)',s):
            # tila-arvot (true/0/null/numero) eivät ole määritelmiä
            v=re.sub(r'\s+',' ',s[i:i+90]);r=v.split('=',1)[1]
            if re.match(r'(async )?(\(|[a-zA-Z_$][\w$]*=>|function|\{t:)',r):print(f'{k}.{x}: {F[0]} -> {f}: {v}');n+=1
# moduulia ei saa napata latausvaiheessa muuttujaan ennen kuin sen tiedosto on ladattu (puhe jäi kerran mykäksi tästä)
H=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html')).read();L=re.findall(r'src="(js/[^"]+)"',H)
for k,d in {'SND':'js/audio.js','MAP':'js/map.js','UI':'js/ui.js'}.items():
    for f in L[:L.index(d)]:
        for r in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',f)):
            if re.match(r'\s*(const|let|var)\b[^;]*=\s*g\.'+k+r'\s*[;,]',r):print(f'{f}: g.{k} napataan ennen kuin {d} on ladattu');n+=1
# latauksen lopuksi (load) asetettu nimi pyyhkii yli myöhemmän tiedoston heti tekemän lisäyksen, ellei se kutsu edellistä
LA=collections.defaultdict(list);HE=collections.defaultdict(list);SI={}
for x,f in enumerate(L):
    t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',f)).read();A=[]
    for m in re.finditer(r"addEventListener\('load',\(\)=>\{",t):
        d,i=1,m.end()
        while d and i<len(t):d+=(t[i]=='{')-(t[i]=='}');i+=1
        A.append((m.end(),i))
    for m in re.finditer(r'\b([UAPG])\.(\w+)\s*=(?!=)',t):
        k=m[1]+'.'+m[2];q=next((a for a in A if a[0]<=m.start()<a[1]),None)
        if not q:HE[k].append((x,f))
        elif not re.search(r'=\s*'+re.escape(k)+r'\b(?!\s*=)',t[q[0]:m.start()]):LA[k].append((x,f))
for k in LA:
    for x,f in LA[k]:
        for y,h in HE[k]:
            if y>x and h!='js/main.js' and k!='U.started' and k+'<'+h not in SAA:print(f'{k}: {f} asettaa latauksen lopuksi ja pyyhkii yli tiedoston {h} lisäyksen');n+=1
print('KAIKKI OK' if not n else f'{n} kpl')
