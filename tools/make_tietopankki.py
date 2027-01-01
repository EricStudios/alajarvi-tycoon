# ChatKPT:n tietopankki: henkilöt, tapahtumat, luettelot, väitteet, maat ja alkuaineet yhteen tiedostoon js/kpt/tietopankki.js
# python3 -I tools/make_tietopankki.py <pantheon.csv.bz2> <muu-kansio>   (person_2025_update.csv.bz2, CC BY-SA 4.0; world-countries, ODbL; CLDR, Unicode; World Bank, CC BY 4.0)
import csv,bz2,sys,re,json,os,datetime
T=os.path.dirname(os.path.abspath(__file__));J=f'{T}/../js/kpt';P,M=sys.argv[1:3]
AMM=dict(l.split('=') for l in 'SOCCER PLAYER=jp;POLITICIAN=po;ACTOR=na;ATHLETE=yl;WRITER=ki;SINGER=la;MUSICIAN=mu;RELIGIOUS FIGURE=us;MILITARY PERSONNEL=so;FILM DIRECTOR=oh;PAINTER=ma;BASKETBALL PLAYER=ko;CYCLIST=pi;TENNIS PLAYER=te;COMPOSER=sa;NOBLEMAN=ku;SWIMMER=ui;PHILOSOPHER=fi;WRESTLER=pn;BIOLOGIST=bi;RACING DRIVER=aj;MATHEMATICIAN=mt;SOCIAL ACTIVIST=ak;BUSINESSPERSON=li;PHYSICIST=fy;SKIER=hi;COMPANION=pu;PHYSICIAN=le;HOCKEY PLAYER=jk;ASTRONOMER=ta;CHEMIST=ke;BOXER=ny;HISTORIAN=hs;ASTRONAUT=as;GYMNAST=vo;ARCHITECT=ar;HANDBALL PLAYER=kp;EXPLORER=tu;SKATER=lu;COACH=va;CHESS PLAYER=sh;INVENTOR=kk;FENCER=mi;ECONOMIST=ta2;ENGINEER=in;MODEL=ml;CELEBRITY=ju;VOLLEYBALL PLAYER=lp;SCULPTOR=kv;COMPUTER SCIENTIST=tt;BADMINTON PLAYER=su;PSYCHOLOGIST=ps;COMIC ARTIST=sr;LINGUIST=kt;MARTIAL ARTS=km;JOURNALIST=to;ARCHAEOLOGIST=ao;PRESENTER=jn;PHOTOGRAPHER=vk;REFEREE=er;RUGBY PLAYER=rg;PRODUCER=tk;CRICKETER=kr;LAWYER=lk;CONDUCTOR=kj;TABLE TENNIS PLAYER=pt;ARTIST=ti;DANCER=ts;BASEBALL PLAYER=bb;DESIGNER=mo;COMEDIAN=kd;ANTHROPOLOGIST=an;DIPLOMAT=di;GEOLOGIST=ge;GEOGRAPHER=gg;GOLFER=go;SOCIOLOGIST=si;GAME DESIGNER=ps2;PILOT=le2;SNOOKER=sn;AMERICAN FOOTBALL PLAYER=af;YOUTUBER=yt;JUDGE=tm;MOUNTAINEER=vu;FASHION DESIGNER=mu2;POLITICAL SCIENTIST=pl;OCCULTIST=oc;PIRATE=me;CHEF=kc;MAGICIAN=tr;EXTREMIST=hl;MAFIOSO=ri'.split(';'))
KO={'extra':1}
L=[p for p in csv.DictReader(bz2.open(P,'rt',encoding='utf8')) if p['occupation'] in AMM and p['hpi']]
for p in L:p['h']=float(p['hpi'])
wc=json.load(open(f'{M}/wc.json',encoding='utf8'));terr=json.load(open(f'{M}/terr.json',encoding='utf8'))['main']['fi']['localeDisplayNames']['territories']
EN={c['name']['common']:c['cca2'] for c in wc};EN.update({'United States':'US','United Kingdom':'GB','Czechia':'CZ','Czech Republic':'CZ','Turkey':'TR','Türkiye':'TR','Russia':'RU','South Korea':'KR','North Korea':'KP','Congo, Dem. Rep.':'CD','Iran, Islamic Rep.':'IR','Republic of Macedonia':'MK','North Macedonia':'MK','Ivory Coast':'CI',"Côte d'Ivoire":'CI','Palestine':'PS','The Gambia':'GM','Gambia':'GM','Cape Verde':'CV','Burma':'MM','Myanmar (Burma)':'MM','Swaziland':'SZ','Macedonia':'MK','Democratic Republic of the Congo':'CD','Syrian Arab Republic':'SY','Viet Nam':'VN'})
h,n=open(f'{T}/tieto/henkilot.txt',encoding='utf8').read().split('@nimet\n');OMA=[l.split('|') for l in h.split('\n') if l and l[0]!='#'];NI={}
for q in n.strip().split(';'):
    a,b=q.split('>');b=b.split('+');NI[a]=(b[0],b[1:])
# hallitsijoiden ja paavien nimet suomalaisittain
ET=dict(x.split('=') for x in 'Charles=Kaarle;Louis=Ludvig;Henry=Henrik;Frederick=Fredrik;William=Vilhelm;George=Yrjö;John=Juhana;Nicholas=Nikolai;Alexander=Aleksanteri;Catherine=Katariina;Peter=Pietari;Paul=Paavali;Philip=Filip;Gustav=Kustaa;Christian=Kristian;Elizabeth=Elisabet;Mary=Maria;Edward=Edvard;Richard=Rikhard;Francis=Frans;Ferdinand=Ferdinand;Joseph=Joosef;Maximilian=Maximilian;Leopold=Leopold;Baldwin=Balduin;Eric=Eerik;Magnus=Maunu;Oscar=Oskar'.split(';'));PA=dict(x.split('=') for x in 'Benedict=Benedictus;Pius=Pius;Leo=Leo;Gregory=Gregorius;Clement=Clemens;Innocent=Innocentius;Urban=Urbanus;Alexander=Aleksanteri;John=Johannes;Paul=Paavali;Julius=Julius;Sixtus=Sixtus;Celestine=Celestinus;Adrian=Hadrianus;Stephen=Stefanus;Boniface=Bonifatius;Martin=Martinus;Eugene=Eugenius;Nicholas=Nikolaus;Honorius=Honorius;Callixtus=Calixtus;Sylvester=Sylvester;Marcellus=Marcellus'.split(';'))
def fi(a):
    if a in NI:return NI[a]
    m=re.match(r'Pope (\w+)(?: ([IVX]+))?$',a)
    if m:return f'Paavi {PA.get(m[1],m[1])}'+(f' {m[2]}' if m[2] else ''),[]
    m=re.match(r'(\w+)((?: \w+)?) ([IVX]+)(,.*| of .*)?$',a)
    if m and m[1] in ET:return f'{ET[m[1]]}{m[2]} {m[3]}'+(f' ({m[4].strip(" ,")})' if 0 else ''),[]
    return re.sub(r',.*','',a) if re.search(r', (Queen|King|Duke|Prince|Crown|Holy|German)',a) else a,[]
E36='0123456789abcdefghijklmnopqrstuvwxyz'
def b36(n):
    s=''
    while n:s=E36[n%36]+s;n//=36
    return s or '0'
NOL=datetime.date(1,1,1).toordinal()
def pv(d,y=''):
    if d.endswith(' BC'):return '-'+str(int(d[:4]))
    if re.fullmatch(r'\d{4}-\d\d-\d\d',d):
        # epävarmat päivät ovat aineistossa usein 1.1.: silloin pelkkä vuosi
        if d.endswith('-01-01') and d[:4]<'1850':return '='+str(int(d[:4]))
        return b36(datetime.date.fromisoformat(d).toordinal())
    if re.fullmatch(r'\d{1,4}',d):return '='+str(int(d))
    y=y.split('.')[0]
    if re.fullmatch(r'-\d+',y):return y
    return '='+y if re.fullmatch(r'\d+',y) else ''
POH={'Finland':0,'Sweden':58,'Norway':60,'Estonia':56,'Denmark':61}
KULT={'YOUTUBER':40,'GAME DESIGNER':45,'SINGER':58,'MUSICIAN':58,'ACTOR':60,'POLITICIAN':63.5,'WRITER':62,'INVENTOR':58,'PHYSICIST':61,'ASTRONAUT':57,'HOCKEY PLAYER':54,'RACING DRIVER':56,'SKIER':57,'COMPUTER SCIENTIST':57,'BUSINESSPERSON':59,'FILM DIRECTOR':62,'SOCCER PLAYER':65,'COMPOSER':63,'PAINTER':63,'EXPLORER':60,'COMEDIAN':55,'SOCIAL ACTIVIST':60,'PHOTOGRAPHER':60}
ok=[]
for p in L:
    if p['h']<POH.get(p['bplace_country'],KULT.get(p['occupation'],65)):continue
    if p['occupation'] in('EXTREMIST','MAFIOSO') and not p['deathdate']:continue
    if not p['birthdate'] and not p['birthyear'] and not p['deathdate']:continue
    ok.append(p)
ok.sort(key=lambda p:-p['h']);O=[];nimet={}
def rivi(a,s,k,amm,maa,pk):
    f,al=fi(a);x=[q for q in al]
    if f!=a and not(len(a)>3 and a in f):x.insert(0,a)
    O.append('|'.join([f+(''.join('+'+q for q in x)),s,k,amm+maa,pk]))
omat={q[0]:q for q in OMA}
for p in ok:
    a=p['name']
    if a in nimet:continue
    nimet[a]=1;maa=EN.get(p['bplace_country'],'');s=pv(p['birthdate'],p['birthyear']);k=pv(p['deathdate'],p['deathyear']);amm=AMM[p['occupation']]
    if a in omat:q=omat.pop(a);s=pv(q[1]);k=pv(q[2]);amm=AMM[q[3]];maa=q[4]
    rivi(a,s,k,amm+':',maa,p['bplace_name'] if (len(O)<5000 or maa=='FI') and p['bplace_name'] else '')
yli=[]
for q in omat.values():
    p=next((x for x in L if x['name']==q[0]),None);rivi(q[0],pv(q[1]),pv(q[2]),AMM[q[3]]+':',q[4],'');yli.append(q[0])
# omat lisäykset tuntuvat suomalaiselle tutummilta: nostetaan ne alkupäähän
u=O[-len(yli):];O=O[:-len(yli)];O=O[:2500]+u+O[2500:]
print('henkilöitä',len(O),'kuolleita',sum(1 for l in O if l.split('|')[2]),round(len('\n'.join(O).encode())/1e3),'kt','lisätty',len(yli))
# ---------- maat ----------
pop={}
for r in csv.DictReader(open(f'{M}/pop.csv',encoding='utf8')):
    c=r['Country Code'];y=int(r['Year'])
    if c not in pop or y>pop[c][0]:pop[c]=(y,float(r['Value']))
val=json.load(open(f'{M}/val.json',encoding='utf8'))['main']['fi']['numbers']['currencies'];kiel=json.load(open(f'{M}/kiel.json',encoding='utf8'))['main']['fi']['localeDisplayNames']['languages']
cc=json.load(open(f'{M}/iso3.json')) if os.path.exists(f'{M}/iso3.json') else {}
PK=dict(x.split('=') for x in open(f'{T}/tieto/paakaupungit.txt',encoding='utf8').read().strip().replace('\n',';').split(';'))
MO={'Europe':'Eurooppa','Asia':'Aasia','Africa':'Afrikka','Oceania':'Oseania'};C=[]
KI3=json.load(open(f'{T}/tieto/kielet.json',encoding='utf8'))
for c in wc:
    k=c['cca2']
    if not(c['unMember'] or k in('VA','PS','TW','XK','GL','FO')):continue
    mo=MO.get(c['region'],'Etelä-Amerikka' if c['subregion']=='South America' else 'Pohjois-Amerikka')
    y,v=pop.get(c['cca3'],(0,0));cu=next(iter(c['currencies']),'');cn=val.get(cu,{}).get('displayName',cu)
    la=[KI3.get(x,'') for x in list(c['languages'])[:3]]
    f=terr.get(k,c['name']['common'])
    pk=PK.get(k) or (c['capital'][0] if c['capital'] else '')
    C.append('|'.join([k,f,c['name']['common'],pk,(c['capital'] or [''])[0] if pk!=(c['capital'] or [''])[0] else '','1' if k=='VA' else str(round(v/1e3)),'0.49' if k=='VA' else str(round(c['area'])),cn,mo,','.join(filter(None,la)),','.join(next((z['cca2'] for z in wc if z['cca3']==b),'') for b in c['borders']),f"{c['latlng'][0]:.0f},{c['latlng'][1]:.0f}"]))
C.sort();print('maita',len(C),max(p[0] for p in pop.values()),C[50])
# ---------- alkuaineet ----------
al=json.load(open(f'{M}/alku.json',encoding='utf8'))['elements'];FN=open(f'{T}/tieto/alkuaineet.txt',encoding='utf8').read().split();assert len(FN)==118,len(FN)
A=[f"{e['symbol']}|{FN[i]}|{e['name']}|{round(e['atomic_mass'],3)}|{e['phase'][0]}|{round(e['melt']-273.15) if e.get('melt') else ''}|{round(e['boil']-273.15) if e.get('boil') else ''}" for i,e in enumerate(al[:118])]
lue=lambda f:'\n'.join(l for l in open(f'{T}/tieto/{f}',encoding='utf8').read().split('\n') if l and l[0]!='#')
js=lambda s:'`'+s.replace('\\','\\\\').replace('`','\\`').replace('${','\\${')+'`'
lis=lue('listat.txt');osat={x.split('\n',1)[0]:x.split('\n',1)[1] for x in lis.split('@')[1:]}
S='// ChatKPT:n tietopankki, tehty koneella: tools/make_tietopankki.py. Lähteet: Pantheon 2025 (CC BY-SA 4.0), world-countries (ODbL), World Bank (CC BY 4.0), Unicode CLDR, omat luettelot kansiossa tools/tieto\n(function(g){g.KPTP={\n'+',\n'.join(f'{k}:{js(v.strip())}' for k,v in [('h','\n'.join(O)),('t',lue('tapahtumat.txt')),('v',lue('vaitteet.txt')),('m','\n'.join(C)),('a','\n'.join(A)),('e',lue('elaimet.txt')),('pl',lue('planeetat.txt')),('virat',osat['virat']),('voi',osat['voittajat']),('teo',osat['teokset']),('kek',osat['keksinnot'])])+'\n}})(globalThis);\n'
open(f'{J}/tietopankki.js','w',encoding='utf8').write(S);import gzip;print('tiedosto',round(len(S.encode())/1e3),'kt, pakattuna',round(len(gzip.compress(S.encode()))/1e3))
