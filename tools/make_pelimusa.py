# Puhelinpelien omat musiikit: kahdeksan sävellystä, kaikki silmukoita. python3 tools/make_pelimusa.py [nimi...]
import sys,os,json
from concurrent.futures import ThreadPoolExecutor
import make_soitot as M
from compose import Song
from make_soitot import mus,C
T={}
def t(f):T[f.__name__]=f;return f
@t
def p_mato():
    # hiipivä pizzicato: muikkua vaanitaan
    s=Song(126,4,16,2);mus(s,[(0,45,112,56,40),(1,12,72,84,40),(2,32,104,64,10),(3,71,84,70,50),(9,0,92,64,20)]);c='Am Am Dm E7 Am F E7 Am'.split();d='C G Am E7 F C Dm E7'.split()
    s.mel(0,0,"a4/.5 r/.5 c5/.5 r/.5 e5/.5 d5/.5 c5/.5 b4/.5 | a4/.5 r/.5 e5 r/.5 d#5/.5 e5 | f5/.5 e5/.5 d5 r a4/.5 d5/.5 | g#4/.5 b4/.5 e5 r/2 | a4/.5 r/.5 c5/.5 r/.5 e5/.5 f5/.5 e5/.5 c5/.5 | a5 f5/.5 c5/.5 a4 c5 | b4/.5 c5/.5 b4/.5 g#4/.5 e4 g#4 | a4/2 r/2",102,0,.5)
    s.mel(3,8,"g5/1.5 e5/.5 c5 e5 | d5/1.5 b4/.5 g4 b4 | c5/.5 d5/.5 e5 a5 e5 | g#5/2 b5 e5 | a5/1.5 g5/.5 f5 c5 | e5/1.5 d5/.5 c5 g4 | f5/.5 e5/.5 d5 a4 d5 | e5/.5 f5/.5 e5/.5 d5/.5 b4 g#4",92)
    s.arp(1,8,d,.5,[0,2,1,3],62,57,.3)
    for k,x in enumerate([c,d]):s.bass(2,8*k,x,[(0,'1',.5),(1.5,'1',.3),(2,'5',.5),(3,'1',.3),(3.5,'3',.3)],92)
    s.dr(0,16,[(76,[0,1.5,3],66),(77,[2.5],58),(70,[.5,1.5,2.5,3.5],46)]);s.dr(4,12,[(36,[0,2],78),(37,[1,3],58)]);s.dr(7,1,[(61,[2,2.5,3,3.25,3.5],70)]);return s
@t
def p_kukko():
    # vihellys ja ukulele, taputukset mukana
    s=Song(138,4,16,4);mus(s,[(0,78,92,60,50),(1,24,104,78,30),(2,32,100,64,10),(3,22,84,48,40),(4,105,74,40,20),(9,0,96,64,20)]);c='G D Em C G D C D'.split();d='Em C G D Em C A7 D7'.split()
    s.mel(0,0,"d6/.5 b5/.5 g5 b5/.5 d6/.5 g6 | f#6/.5 d6/.5 a5 d6/2 | e6/.5 b5/.5 g5 b5/.5 e6/.5 g6 | e6/.5 c6/.5 g5 c6/2 | d6/.5 b5/.5 g5 b5/.5 d6/.5 g6 | a6/.5 f#6/.5 d6 f#6/2 | g6/.5 e6/.5 c6 e6 d6/.5 c6/.5 | d6/2 a5 r",94,-12)
    s.mel(3,8,"b5/1.5 e6/.5 g6 e6 | e6/1.5 c6/.5 g5/2 | b5/1.5 d6/.5 g6 d6 | f#6/3 r | b5/1.5 e6/.5 g6 b6 | a6/.5 g6/.5 e6 c6/2 | c#6/.5 e6/.5 g6 e6 c#6 | d6/.5 e6/.5 f#6/.5 a6/.5 d6 r",90,-12)
    for k,x in enumerate([c,d]):s.comp(1,8*k,x,[(0,.4),(1,.3),(1.5,.25),(2.5,.3),(3,.3),(3.5,.25)],78,60);s.bass(2,8*k,x,[(0,'1',.9),(2,'5',.9)],94);s.arp(4,8*k,x,.5,[0,2,1,3,2,4,1,3],52,55,.3)
    s.dr(0,16,[(39,[1,3],74),(36,[0,2],92),(54,[.5,1.5,2.5,3.5],50)]);s.dr(7,1,[(39,[2,2.5,3,3.5],84)]);return s
@t
def p_torni():
    # jokainen neljä tahtia puoli askelta ylemmäs, niin kuin torni
    s=Song(132,4,16,5,.1);mus(s,[(0,11,110,56,50),(1,26,70,84,40),(2,32,102,64,10),(3,71,88,70,40),(4,59,80,46,40),(9,0,84,64,20)])
    K=[['C6','A7','Dm7','G7'],['Db6','Bb7','Ebm7','Ab7'],['D6','B7','Em7','A7'],['Eb6','C7','Fm7','G7']];f="e5/.5 g5/.5 a5 g5/.5 e5/.5 c5 | c#5/.5 e5/.5 g5 e5 a4 | f5/.5 a5/.5 c6 a5/.5 f5/.5 d5"
    for k,x in enumerate(K):
        s.comp(1,4*k,x,[(0,.3),(1,.3),(2,.3),(3,.3)],58,52);s.bass(2,4*k,x,[(0,'1',.9),(1,'3',.9),(2,'5',.9),(3,'3',.9)],88)
        s.mel([0,3,4,0][k],4*k,f,94,k);s.mel([0,3,4,0][k],4*k+3,["b4/.5 d5/.5 f5/.5 a5/.5 g5/2","b4/.5 d5/.5 f5/.5 a5/.5 g5/2","b4/.5 d5/.5 f5/.5 a5/.5 g5/2","b4/.5 d5/.5 f5/.5 g5/.5 b5/2"][k],94,[0,1,2,0][k])
    s.mel(3,12,f,70,3);s.dr(0,16,[(51,[0,1,1.66,2,3,3.66],58),(44,[1,3],58),(36,[0,2],60)]);s.dr(3,13,[(38,[2.66,3,3.33,3.66],66)],4);return s
@t
def p_hirvi():
    # surffikitara ja laukka
    s=Song(168,4,16,6);mus(s,[(0,27,108,50,70),(1,30,58,84,30),(2,34,108,64,10),(3,56,88,66,60),(9,0,106,64,20)]);c='Em Em C D Em Em C B7'.split();d='G D Am Em C G Am B7'.split()
    s.mel(0,0,"e5/.5 e5/.5 g5/.5 e5/.5 f#5/.5 g5/.5 a5/.5 f#5/.5 | e5/.5 b4/.5 e5 r b4/.5 d5/.5 | c5/.5 c5/.5 e5/.5 c5/.5 g5/.5 e5/.5 c5 | d5/.5 f#5/.5 a5 f#5 d5 | e5/.5 e5/.5 g5/.5 e5/.5 a5/.5 g5/.5 f#5/.5 g5/.5 | b5 g5/.5 e5/.5 b5/2 | c6/.5 b5/.5 g5 e5 c5 | d#5/.5 f#5/.5 a5/.5 b5/.5 a5 f#5",100,-12,.6)
    s.mel(3,8,"b5/1.5 a5/.5 g5 d5 | f#5/1.5 g5/.5 a5/2 | c6/1.5 b5/.5 a5 e5 | g5/3 e5 | e5/1.5 g5/.5 c6 e6 | d6/1.5 b5/.5 g5/2 | a5/.5 b5/.5 c6 b5 a5 | b5/2 f#5 b5",92,-12)
    for k,x in enumerate([c,d]):s.bass(2,8*k,x,[(i*.5,'1' if i%4<3 else '5',.35) for i in range(8)],98);s.comp(1,8*k,x,[(0,.8),(2.5,.4),(3.5,.3)],62,47)
    s.arp(0,8,d,.5,[0,1,2,3,2,1,2,1],58,52,.3);s.dr(0,16,[(36,[0,.75,1,2,2.75,3],88),(38,[1,3],104),(42,[0,.5,1,1.5,2,2.5,3,3.5],58)]);s.dr(0,16,[(49,[0],88)],8);s.dr(7,9,[(48,[2,2.5],96),(45,[3],96),(43,[3.5],98)],8);return s
@t
def p_pari():
    # mummon soittorasia ja haitari
    s=Song(138,3,24,3);mus(s,[(0,10,116,60,70),(1,21,86,76,40),(2,32,86,64,20),(3,46,78,44,60),(9,0,60,64,30)]);c='F C7 F Dm Gm C7 F C7'.split();d='Bb F C7 F Bb F G7 C7'.split();e='Dm A7 Dm F Gm C7 F F'.split()
    a="c6 a5 f5 | e5 g5 bb5 | a5/2 c6 | d6 a5 f5 | g5 bb5 d6 | c6/.5 bb5/.5 g5 e5 | f5/2 a5 | g5/3";b="d6/2 bb5 | c6 a5 f5 | g5 bb5 g5 | a5/3 | d6 f6 d6 | c6/2 a5 | b5/.5 a5/.5 g5 d5 | c6/3";x="a5 d6 f6 | e6/2 c#6 | d6 a5 f5 | c6/3 | bb5 d6 g6 | e6/.5 d6/.5 c6 bb5 | a5 c6 f6 | f6/2 r"
    s.mel(0,0,a,98);s.mel(1,8,b,88);s.mel(0,16,x,98);s.mel(1,16,x,64,-12);s.arp(3,0,c,1,[0,2,1],56,53,1.2);s.arp(3,8,d+e,1,[0,2,3],58,53,1.2);s.bass(2,0,c+d+e,[(0,'1',1.4)],82,36);s.comp(1,0,c,[(1,.3),(2,.3)],42,55);s.comp(3,8,d+e,[(1,.3),(2,.3)],44,60);s.dr(8,16,[(37,[1,2],34),(36,[0],56)]);return s
@t
def p_koira():
    # funkia: häntä heiluu
    s=Song(112,4,16,7);mus(s,[(0,65,96,58,40),(1,7,80,84,20),(2,36,108,64,5),(3,78,84,64,50),(4,61,80,46,30),(9,0,104,64,15)]);c='C7 C7 F7 C7 C7 C7 F7 G7'.split();d='Am7 D7 G7 C6 Am7 D7 F7 G7'.split()
    s.mel(0,0,"e5/.5 g5/.5 r/.5 g5/.5 a5/.5 g5/.5 e5 | r/.5 c5/.5 d#5/.5 e5/.5 g5 r | a5/.5 c6/.5 r/.5 a5/.5 d#5/.5 f5/.5 a5 | g5/.5 e5/.5 c5 r/2 | e5/.5 g5/.5 r/.5 g5/.5 bb5/.5 a5/.5 g5 | r/.5 c6/.5 bb5/.5 g5/.5 e5 r | f5/.5 a5/.5 c6/.5 d#6/.5 c6 a5 | b5/.5 g5/.5 f5/.5 d5/.5 g5 r",98,-12,.7)
    s.mel(3,8,"c6/1.5 b5/.5 a5 e5 | f#5/.5 a5/.5 c6 d6/2 | b5/1.5 a5/.5 g5 d5 | e5/.5 g5/.5 a5 c6/2 | c6/1.5 b5/.5 a5 c6 | d6/.5 c6/.5 a5 f#5/2 | a5/.5 c6/.5 d#6 c6 a5 | b5/.5 d6/.5 f6/.5 d6/.5 g6 r",92)
    for k,x in enumerate([c,d]):s.comp(1,8*k,x,[(0,.18),(.75,.15),(1.5,.18),(2.25,.15),(3,.18),(3.5,.15)],76,55);s.bass(2,8*k,x,[(0,'1',.35),(.75,'8',.2),(1.5,'1',.25),(2,'5',.3),(2.75,'1',.2),(3.5,'8',.2)],104)
    s.comp(4,8,d,[(1.5,.3),(3.5,.2)],78,57);s.dr(0,16,[(36,[0,.75,2,2.5],104),(38,[1,3],100),(42,[i*.25 for i in range(16)],44),(56,[0,1,2,3],34)]);s.dr(7,9,[(38,[2.5,3,3.25,3.5,3.75],92)],8);return s
@t
def p_pigs():
    # pikku sotilaan marssi possuille: tuuba, fagotti ja piccolo
    s=Song(126,4,16,8);mus(s,[(0,70,112,56,40),(1,58,104,70,25),(2,45,92,84,40),(3,72,84,60,50),(4,61,84,46,40),(9,0,96,64,30)]);c='Cm Cm Fm G7 Cm Ab G7 Cm'.split();d='Eb Bb Cm G7 Ab Eb Fm G7'.split()
    a="c4/.5 d4/.5 eb4 c4 g4 | f#4/.5 g4/.5 eb4 c4 r | f4/.5 g4/.5 ab4 f4 c5 | b4/.5 c5/.5 b4 g4 r | c4/.5 d4/.5 eb4 g4 c5 | eb5 c5/.5 ab4/.5 eb4 ab4 | g4/.5 ab4/.5 g4/.5 f4/.5 d4 b3 | c4/2 r c5/.5 c5/.5"
    s.mel(0,0,a,104,0,.6);s.mel(3,8,"bb5/1.5 g5/.5 eb5 g5 | f5/1.5 d5/.5 bb4/2 | c6/1.5 g5/.5 eb5 g5 | b5/.5 c6/.5 d6 g5/2 | c6/1.5 ab5/.5 eb5 ab5 | g5/1.5 eb5/.5 bb4/2 | ab5/.5 c6/.5 f6 c6 ab5 | g5/.5 f5/.5 d5/.5 b4/.5 g5 g5",94)
    for k,x in enumerate([c,d]):s.bass(1,8*k,x,[(0,'1',.5),(1,'5',.4),(2,'1',.5),(3,'5',.4)],100,34);s.comp(2,8*k,x,[(.5,.2),(1.5,.2),(2.5,.2),(3.5,.2)],78,58)
    s.comp(4,8,d,[(0,.4),(2,.3)],66,53);s.dr(0,16,[(36,[0,2],96),(38,[1,1.5,1.75,3],70)]);s.dr(3,13,[(38,[2,2.25,2.5,2.75,3,3.25,3.5,3.75],66)],4);s.dr(0,16,[(49,[0],76)],8);return s
@t
def p_pulla():
    # bossa nova kahvilassa, kun taikina nousee
    s=Song(118,4,16,9);mus(s,[(0,73,94,58,50),(1,24,104,80,30),(2,32,100,64,10),(3,11,98,50,50),(4,4,64,70,40),(9,0,76,64,20)]);c='Fmaj7 D7 Gm7 C7 Am7 D7 Gm7 C7'.split();d='Bbmaj7 Bbm6 Am7 D7 Gm7 C7 Fmaj7 C7'.split()
    s.mel(0,0,"a5/1.5 c6/.5 e6 c6 | a5/.5 f#5/.5 d5 f#5 a5 | bb5/1.5 a5/.5 g5 d5 | e5/.5 g5/.5 bb5/3 | c6/1.5 b5/.5 a5 e5 | f#5/.5 a5/.5 c6 eb6/2 | d6/1.5 bb5/.5 g5 bb5 | c6/.5 bb5/.5 g5/3",90)
    s.mel(3,8,"d6/1.5 a5/.5 f5 a5 | db6/1.5 bb5/.5 g5/2 | c6/.5 e6/.5 g6 e6 c6 | a5/.5 c6/.5 f#6/3 | f6/1.5 d6/.5 bb5 d6 | e6/.5 d6/.5 c6 bb5/2 | a5/.5 c6/.5 e6 a6/2 | g6/.5 e6/.5 c6/3",92)
    for k,x in enumerate([c,d]):s.comp(1,8*k,x,[(0,.8),(1,.4),(2.5,.7),(3.5,.4)],74,53);s.bass(2,8*k,x,[(0,'1',1.3),(1.5,'5',.4),(2,'5',1.3),(3.5,'1',.4)],90);s.pad(4,8*k,x,44,55)
    s.dr(0,16,[(75,[0,1.5,3],50),(42,[i*.5 for i in range(8)],40),(36,[0,1.5,2,3.5],62)]);s.dr(1,15,[(75,[1,2],50)],2);return s
def go(n):
    try:return T[n]().render(n,72,.95)
    except Exception as e:return n,'VIRHE',repr(e)[:260]
if __name__=='__main__':
    nm=sys.argv[1:]or list(T)
    with ThreadPoolExecutor(3) as ex:R=list(ex.map(go,[n for n in nm if n in T]))
    for r in R:print(*r)
    p=C.OUT+'/pelit.json';d=json.load(open(p)) if os.path.exists(p) else {};d.update({n:L for n,L,_ in R if L!='VIRHE'});json.dump(d,open(p,'w'))
