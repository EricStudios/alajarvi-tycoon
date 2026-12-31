# staattinen: data-a-nimet, joilla ei ole toimintoa, ja toiminnot, joissa on enemmän parametreja kuin napissa argumentteja
import re,glob,collections
src={f:open(f).read() for f in glob.glob('js/*.js')+['index.html']}
use=collections.defaultdict(set)
for f,s in src.items():
    for m in re.finditer(r'data-a="([^"]*)"|btn\((?:`[^`]*`|\'[^\']*\'|[^,`\']*),\s*[\'`]([^\'`]*)[\'`]|dataset\.a=[\'`]([^\'`]*)[\'`]',s):
        a=next(x for x in m.groups() if x is not None);n=re.sub(r'\$\{[^}]*\}','X',a).split(':');use[n[0]].add((len(n)-1,a[:50],f))
defs=collections.defaultdict(list)
for f,s in src.items():
    for m in re.finditer(r'(?<![\w.])A\.(\w+)=(?:async ?)?(?:\(([^)]*)\)|(\w+))=>',s):
        defs[m[1]].append((f,[p.strip() for p in ((m[2] if m[2] is not None else m[3]) or '').split(',') if p.strip()]))
print('EI TOIMINTOA:',[ (k,sorted(v)[:2]) for k,v in use.items() if k not in defs and not k.startswith('$') and k!='X'])
print()
for k,v in sorted(use.items()):
    if k not in defs:continue
    f,ps=defs[k][-1];mi=min(n for n,_,_ in v)
    if len(ps)>mi and not all(re.match(r'^(el|e|ev|_|b|\.\.\.\w+)\b',p) for p in ps[mi:]):print(k,ps,f,'| napit:',sorted({a for n,a,_ in v if n<len(ps)})[:5])
