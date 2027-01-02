# Luokkanimien törmäykset (myös vasta avattaessa ladattavat js/kpt-tiedostot): sama lyhyt luokka määritelty kahdessa tiedostossa ilman rajausta. python3 tools/luokat.py [tiedosto...]
import re,glob,sys,collections
L=re.findall(r'(?:css|js)/[\w.]+\.(?:css|js)',open('index.html').read())+sorted(glob.glob('js/kpt/*.js'));vain=set(sys.argv[1:])
D=collections.defaultdict(list)
def saannot(t):
    t=re.sub(r'/\*.*?\*/','',t,flags=re.S);out=[];i=0
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',t):
        s=m.group(1).strip()
        if s.startswith('@') or re.fullmatch(r'[\d.%, a-z]+',s) and '.' not in s:continue
        out.append((s,m.group(2)))
    return out
for f in dict.fromkeys(L):
    if 'three' in f:continue
    t=open(f).read()
    if f.endswith('.js'):t='\n'.join(re.findall(r'textContent\s*\+?=\s*`(.*?)`',t,flags=re.S))
    for s,b in saannot(t):
        for q in s.split(','):
            q=q.strip();m=re.fullmatch(r'\.([a-zA-Z][\w-]*)(:[\w-]+(\([^)]*\))?)*',q)   # pelkkä yksi luokka: osuu kaikkialle
            if m:D[m.group(1)].append((f,b))
H=collections.defaultdict(set)   # missä luokkaa käytetään
for f in dict.fromkeys(L):
    if f.endswith('.js') and 'three' not in f:
        t=open(f).read()
        for m in re.finditer(r'class="([^"]*)"|className\s*=\s*[\'"`]([^\'"`]*)|classList\.\w+\(\'([\w-]+)',t):
            for c in re.findall(r'(?<![\w$.{-])[a-zA-Z][\w-]*',re.sub(r'\$\{[^}]*\}',' ',(m.group(1) or m.group(2) or m.group(3) or ''))):H[c].add(f)
n=0
for c,v in sorted(D.items()):
    F=sorted({f for f,_ in v});muut=H[c]-set(F)
    if vain and not (set(F)&vain):continue
    js=[f for f in F if f.endswith('.js')]
    if js and (len(F)>1 or muut):
        n+=1;print('.'+c,'| tyyli:',', '.join(F),'| käyttö muualla:',', '.join(sorted(muut)) or '-')
print(n,'epäilyttävää')
