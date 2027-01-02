// Alajärvi Tycoon – pelin sisältö. Paikat ja koordinaatit: © OpenStreetMap / Overture Maps -aineisto.
(function(g){
const D=g.DATA={};
// ---------- ALUEET ----------
// b = kartan rajat [lon0,lat0,lon1,lat1]; ph = suurhankkeen vaiheet [nimi, minuutit, väkiluku]
D.reg=[
{id:'saukonkyla',n:'Saukonkylä',in:'Saukonkylässä',b:[23.68867,62.92743,23.79933,62.99457],c:'#c44b35',tag:'Kylä, josta kaikki alkaa',
 intro:'Taskussa on muutama euro, rasvakattila kuumenee ja koko kylä tuoksuu munkille. Tästä alkaa matka, jonka päässä Alajärvi on Suomen pääkaupunki.',
 pn:'Saukonkylän sali 2.0',pi:'classical-building',ph:[['Talkoot salin pihalla',1.5,400],['Uusi lava ja äänentoisto',3,700],['Avajaisillat',5,1100]]},
{id:'kurejoki',n:'Kurejoki',in:'Kurejoella',b:[23.61478,62.96644,23.76522,63.05756],c:'#d98b2b',tag:'Peltoja, puutarhoja ja JAMI',
 intro:'Joki virtaa Alajärvestä Lappajärveen, ja sen varrella kasvaa kaikki. Täällä opit, että hevosvoimia on monenlaisia.',
 pn:'Kurejoen suurnavetta',pi:'cow',ph:[['Kaavoitus ja maansiirto',6,900],['Runko pystyyn',15,1500],['Robottilypsy käyntiin',30,2600]]},
{id:'keskusta',n:'Alajärven keskusta',ly:'Keskusta',in:'Alajärven keskustassa',b:[23.77987,62.98252,23.84913,63.02448],c:'#2b8aa8',tag:'Aaltojen kaupunki',
 intro:'Kitro kohisee, Pysäkillä soi ja Järvikadulla paistuu Alajärvi-pizza. Nyt tehdään isoa bisnestä.',
 pn:'Aalto-torni',pi:'tokyo-tower',ph:[['Arkkitehtikilpailu',30,2500],['Perustukset järven rantaan',90,4500],['Torni valmistuu',240,8000]]},
{id:'hoisko',n:'Hoisko ja Luoma-aho',ly:'Hoisko',in:'Hoiskossa ja Luoma-aholla',b:[23.80956,63.01763,23.93644,63.09437],c:'#6a7d8c',tag:'Tehtaita ja tanssilavoja',
 intro:'Pohjoisessa puretaan rekkoja päivät ja tanssitaan illat. Kraatterin reuna häämöttää horisontissa.',
 pn:'Kraatterin luotijuna-asema',pi:'locomotive',ph:[['Ratalinja kartalle',180,6000],['Kiskot ja sillat',480,10000],['Ensimmäinen juna Helsinkiin',900,16000]]},
{id:'lehtimaki',n:'Lehtimäki',in:'Lehtimäellä',b:[23.84231,62.75744,23.99169,62.84856],c:'#4f7fb8',tag:'Lakeuden Lappi',
 intro:'Lumi tulee tänne ensimmäisenä. Valkealammella hiihdetään, saunotaan ja lasketaan rahaa villasukat jalassa.',
 pn:'Lakeuden Lapin hiihtokeskus',pi:'skis',ph:[['Lumitykit ja ladut',300,12000],['Gondolihissi Suokonmäelle',840,20000],['Maailmancupin avaus',1440,32000]]},
{id:'kivijarvi',n:'Kivijärvi',in:'Kivijärvellä',b:[25.01839,63.09083,25.14161,63.16517],c:'#1f7f86',tag:'Kukkoja ja mökkejä',
 intro:'Täällä kirkon paikan päätti kukko. Laiturilla ei ole kiire, mutta mökkikauppa käy.',
 pn:'Kelluva kukkokylpylä',pi:'rooster',ph:[['Ponttonit vesille',480,22000],['Saunalautat ja altaat',1080,34000],['Kukon kiekaisu',1440,52000]]},
{id:'alavus',n:'Alavus ja Tuuri',ly:'Alavus',in:'Alavudella ja Tuurissa',b:[23.59484,62.54844,23.74316,62.63956],c:'#e0a21b',tag:'Leipää ja onnea',
 intro:'Nallenpesän uunista tulee pullaa ja Tuurin kultainen hevosenkenkä kiiltää. Nyt käydään kauppaa isolla vaihteella.',
 pn:'Maailman suurin kyläkauppa',pi:'shopping-bags',ph:[['Parkkipaikka miljoonalle autolle',600,38000],['Hevosenkenkä avaruuteen näkyväksi',1440,56000],['Kaikkien aikojen avajaiset',1800,82000]]},
{id:'seinajoki',n:'Seinäjoki',in:'Seinäjoella',b:[22.78097,62.74763,22.88703,62.81237],c:'#a32d4c',tag:'Lakeuden suurkaupunki',
 intro:'Lakeuden Risti, tango ja rock. Kun Seinäjoki on puolellasi, koko Suomi kuuntelee.',
 pn:'Pääkaupunkihaku',pi:'crown',ph:[['Maakunnan yhteinen rintama',900,75000],['Eduskuntatalo Alajärvelle',1800,125000],['Kansanäänestys',2160,0]]}];
D.goal=700000;D.startPop=9002;
// ---------- YRITYKSET ---------- [id, nimi, lon, lat, ikoni, rakennustyyppi, väri, tuote, johtajan nimi, hahmo]
const B=[
['munkki','Saukon munkkikärry',23.7415,62.9512,'doughnut','cart','#f08a4b','munkkia','Munkki-Maija','maija'],
['sali','Saukonkylän sali',23.7395,62.9463,'musical-notes','hall','#e8c15a','tanssi-iltaa','Sali-Seppo','seppo'],
['mansikka','Mansikkatila',23.7500,62.9862,'strawberry','farm','#c44b35','laatikkoa marjoja','Mansikki Korpi','mansikki'],
['korjaamo','Saukon korjaamo',23.7374,62.9449,'wrench','garage','#5b7fa6','mopoa','Ruuvi-Reiska','reiska'],
['traktori','Järviseudun Traktori',23.7440,62.9735,'tractor','garage','#3f8a55','traktoria','Diesel-Doris','doris'],
['saha1','Koskenvarren saha',23.7600,62.9905,'wood','factory','#b98a55','kuutiota lautaa','Tukki-Topi','topi'],
['tupa','Punaisen Tuvan tila',23.7690,62.9790,'grapes','farm','#a32d4c','pulloa mehua','Marja-Liisa Tupala','marja'],
['puutarha','Kurejoen puutarha',23.7329,62.9951,'tulip','green','#58a55c','kukkalaatikkoa','Kukka Kaalimaa','kukka'],
['mehu','Sillanpään mehuasema',23.6890,63.0025,'beverage-box','shop','#e58a2e','litraa mehua','Pirkko Puristin','pirkko'],
['grilli','Jykän grilli',23.6300,63.0165,'hot-dog','kiosk','#d6452f','makkaraperunaa','Makkara-Masa','masa'],
['alakyla','Alakylän koulu',23.6700,63.0245,'pencil','school','#e9b949','oppituntia','Rehtori Liitutaulu','liitu'],
['talli','Kurejoen hevostalli',23.6985,63.0165,'horse-face','barn','#9a5a3a','ratsastustuntia','Kaviolan Kaisa','kaisa'],
['jami','JAMI Kurejoki',23.7387,62.9978,'graduation-cap','campus','#4a8f7b','ammattilaista','Ope Osmo','osmo'],
['saha2','Alajärven saha',23.6840,63.0340,'carpentry-saw','factory','#c9924e','rekkaa sahatavaraa','Sirkkeli-Sirkka','sirkka'],
['tori','Palotori',23.8135,63.0030,'basket','market','#e8c15a','torikassia','Tori-Tauno','tauno'],
['albert','Pizzeria Albert',23.8158,63.0021,'pizza','pizzeria','#c8372d','pizzaa','Pizza-Pasi','pasi'],
['pysakki','Pysäkki',23.8166,63.0018,'bus-stop','youth','#5b88b5','nuorten iltaa','DJ Dösä','dosa'],
['alareksi','Elokuvateatteri Alareksi',23.8187,62.9995,'clapper-board','cinema','#a32d4c','näytöstä','Popkorni-Pena','pena'],
['kitro','Kitron stadion',23.8066,62.9993,'baseball','stadium','#d9713c','ottelua','Lukkari-Lasse','lasse'],
['koulukeskus','Alajärven koulukeskus',23.8185,63.007,'school','campus','#e09b3d','ylioppilasta','Lukio-Leena','leena'],
['nelimarkka','Nelimarkka-museo',23.8348,63.0152,'framed-picture','museum','#d8cdb4','näyttelyä','Taide-Taavi','taavi'],
['aalto','Aalto-keskus',23.8238,62.9996,'classical-building','aalto','#f3efe4','kaupungintaloa','Viiva-Viivi','viivi'],
['kapy','Käpyniemen lomakylä',23.8420,63.0245,'camping','cabins','#b8643a','mökkiyötä','Käpy-Kalle','kalle'],
['portti','Hoiskonportti',23.8725,63.0345,'fuel-pump','station','#d6452f','kahvikuppia','Bensa-Benjamin','ben'],
['tulivuori','Tulivuorikeskus',23.8860,63.0410,'volcano','dome','#8c4a3a','kivinäytettä','Tohtori Laava','laava'],
['lava','Paalijärven tanssilava',23.9139,63.0519,'accordion','dance','#e8b04b','humppaa','Haitari-Hannu','hannu'],
['elain','Eksun eläintila',23.8960,63.0620,'goat','barn','#7ea35a','silitystä','Vuohi-Venla','venla'],
['clt','Hoiskon hirsitehdas',23.8530,63.0385,'houses','factory','#c79a5b','hirsitaloa','Hirsi-Heikki','heikki'],
['alu','Luoma-ahon alumiinitehdas',23.844,63.0868,'nut-and-bolt','bigfactory','#9fb0ba','tonnia profiilia','Alumiini-Aila','aila'],
['lgrilli','Lehtimäen grilli',23.9500,62.8140,'hamburger','kiosk','#e0873a','lumihampurilaista','Räiskäle-Raija','raija'],
['valkea','Valkealampi',23.8684,62.7759,'skis','lodge','#5f8fb5','hiihtolenkkiä','Suksi-Saku','saku'],
['suokon','Suokonmäen näkötorni',23.9532,62.8392,'telescope','tower','#a5673f','maisemaa','Kiikari-Kirsti','kirsti'],
['taimela','Taimelan koulu',23.9436,62.8204,'open-book','school','#5b9a8b','koulupäivää','Opettaja Pakkanen','pakkanen'],
['opisto','Lehtimäen opisto',23.947,62.825,'guitar','campus','#b5647d','kurssia','Kitara-Kimi','kimi'],
['hirsi','Hirsihuvilat',23.9180,62.8420,'hut','cabins','#9a6b42','huvilaviikkoa','Takka-Tuula','tuula'],
['energia','Energiaosuuskunta',23.9300,62.8050,'high-voltage','power','#e8b93c','megawattia','Voltti-Valtteri','valtteri'],
['paatti','Wanha Paatti',25.0785,63.1185,'sailboat','dock','#d6644a','laiturilounasta','Kippari-Kerttu','kerttu'],
['kukko','Kukkomarkkinat',25.0745,63.1225,'rooster','market','#d6452f','kiekaisua','Kukko-Kaarlo','kaarlo'],
['muikku','Muikkuapaja',25.0560,63.1390,'fish','dock','#3e90b5','verkollista muikkuja','Muikku-Mirja','mirja'],
['linnan','Kivijärven Linnanmäki',25.0640,63.1290,'ferris-wheel','park','#e29a3c','huutoa','Vuoristo-Ville','ville'],
['vietsaari','Vietsaaren näkötorni',25.1200,63.1560,'evergreen-tree','tower','#7f8f45','retkeä','Eräopas Einari','einari'],
['tainio','Tainionmäen koulu',25.0798,63.1197,'books','school','#5e86c0','läksyä','Läksy-Laura','laura'],
['hannunkivi','Hannunkiven lomakylä',25.0345,63.1320,'beach-with-umbrella','resort','#e9c46a','lomaviikkoa','Loma-Lauri','lauri'],
['nalle','Nallenpesän leipomo',23.617,62.5869,'croissant','bakery','#c98a4b','pullapussia','Nalle Pullakäpälä','nalle'],
['harri','Taidekeskus Harri',23.6080,62.5760,'artist-palette','museum','#c55a7c','maalausta','Pensseli-Pinja','pinja'],
['kentta','Alavuden lentokenttä',23.6060,62.5575,'small-airplane','airfield','#7f99ad','lentoa','Kapteeni Pilvi','pilvi'],
['tivoli','Miljoona Tivoli',23.7060,62.6080,'carousel-horse','park','#d94f58','kierrosta','Tivoli-Tiina','tiina'],
['tahti','Hotelli OnnenTähti',23.7222,62.6034,'hotel','tallhotel','#e2b23c','hotelliyötä','Respa-Rauno','rauno'],
['onnela','Karavaanialue Onnela',23.7280,62.6180,'camping','camp','#79a85b','vaunupaikkaa','Vaunu-Veera','veera'],
['tuuri','Veljekset Keskinen',23.7245,62.6029,'shopping-cart','mall','#efc12f','ostoskärryä','Kassa-Kaija','kaija'],
['tango','Tangokatu',22.8415,62.7904,'rose','stage','#a32d4c','tangoa','Tango-Tatu','tatu'],
['provinssi','Provinssi',22.8388,62.7646,'guitar','festival','#4aa58a','keikkaa','Roudari-Ronja','ronja'],
['stadion','Jalkapallostadion',22.8152,62.7788,'soccer-ball','stadium','#3d4144','maalijuhlaa','Maali-Mauri','mauri'],
['duudson','Duudsonit Park',22.8730,62.7890,'skateboard','park','#e8542f','mustelmaa','Temppu-Tommi','tommi'],
['ideapark','Ideapark',22.7935,62.794,'shopping-bags','mall','#4a90c2','shoppailureissua','Ostos-Outi','outi'],
['areena','Seinäjoki Areena',22.8227,62.7848,'microphone','arena','#5d6fb5','suurkonserttia','Valo-Valma','valma'],
['risti','Lakeuden Risti',22.8453,62.7868,'church','church','#f2efe6','vierailijaa','Suntio Sointu','sointu']];
const cnt=[7,7,8,7,7,7,7,7];let k=0;D.biz=[];D.bi={};
// Taloussäädöt (tools/sim.js mittaa näillä pelin keston)
const E=D.eco=Object.assign({c0:[4,60,900,1.5e4,2.5e5,4e6,6e7,1e9],kr:[1,6,150,1e4,2e5,1.5e6,1e7,5e7],vr:.35,ve:.01,v0:9,ta:[10,1.5],ratio:[6,7.5,8.5,9.5,10.5,11.5,12.5,13.5],jump:6,pay0:10,pp:2.2,payG:1.14,g0:1.15,g1:.012,g2:.002,mile:[10,25,50,100,150,200,300,400,500,600,700,800,900,1000],mileX:2,upLv:[5,20,50,100,175],upC:[20,900,9e4,8e7,5e12],upX:2.2,mgr:24,cycle:[[4,8,14,22,35,60,100,150],[8,16,28,45,75,130,240,600],[4,9,18,35,75,180,600,2700],[6,14,30,70,180,480,1800,9000],[8,20,50,130,360,1200,5400,25200],[10,30,80,240,720,2700,10800,50400],[14,45,140,480,1500,5400,21600,93600],[20,70,240,900,3600,14400,50400,144000]],ph:[[1,10,60],[1,8,50],[1.5,80,3e3],[1.5,250,3e4],[1.5,250,6e4]]},g.ECO||{});
D.reg.forEach((r,ri)=>{let c=r.c0=E.c0[ri];r.i=ri;r.biz=[];for(let j=0;j<cnt[ri];j++,k++){const a=B[k];if(j)c*=E.ratio[ri];
 const z={k,id:a[0],n:a[1],lon:a[2],lat:a[3],ic:a[4],t:a[5],c:a[6],pr:a[7],mn:a[8],ma:a[9],r:ri,j,cost:c,g:E.g0+E.g1*(j%4)+E.g2*ri,ips:c/(E.pay0*E.kr[ri]*Math.pow(j+1,E.pp)*Math.pow(E.payG,j)),T:E.cycle[ri][j]};
 z.x=(z.lon-r.b[0])/(r.b[2]-r.b[0]);z.y=(r.b[3]-z.lat)/(r.b[3]-r.b[1]);D.biz.push(z);D.bi[z.id]=z;r.biz.push(z)}
 r.cv=c;r.hr=ri?r.biz[Math.min(3,cnt[ri]-1)].cost/900:0;r.phCost=E.ph[Math.min(E.ph.length-1,ri)].map(q=>q*c);r.phLv=ri?[cnt[ri]*6,cnt[ri]*18,cnt[ri]*32]:[60,130,210]});
const UP={ // päivitysten nimet rakennustyypeittäin
cart:['Isompi rasvakattila','Vaaleanpunainen kuorrute','Kylän paras kahvi','Munkkidrone','Kultainen munkki'],
def:['Kunnon opaste','Uudet työvälineet','Paikallislehden juttu','Automaatio','Maailmanmaine'],
farm:['Kastelujärjestelmä','Itsepoimintapäivä','Uusi traktori','Kasvihuone','Superlajike'],school:['Uudet liitutaulut','Hiekkatekonurmi','Digiluokka','Koulubussi','Neroluokka'],campus:['Uudet työsalit','Opiskelijaruokala','Kansainvälinen vaihto','Tutkimuslabra','Oma yliopisto'],
factory:['Uusi terä','Yövuoro','Vientisopimus','Robottilinja','Älytehdas'],bigfactory:['Toinen uuni','Yövuoro','Vientisopimus','Robottilinja','Avaruusprofiili'],kiosk:['Isompi parila','Salainen kastike','Yöauki','Drive-in','Michelin-tähti'],
pizzeria:['Kiviuuni','Tuplakebab','Kotiinkuljetus','Pizzarobotti','Pizza kuuhun'],stadium:['Uusi pelipaita','Lisäkatsomo','Valotaulu','Vip-aitio','Maailmanennätysyleisö'],museum:['Uudet kehykset','Opastetut kierrokset','Kiertonäyttely','Kadonnut maalaus','Maailmankiertue'],aalto:['Marmorin kiillotus','Aalto-opaskierros','Maailmanperintöhaku','Aalto-tuoli lahjakauppaan','Uusi siipi'],
hall:['Uusi verho','Karaokekone','Kesäteatteri','Savukone','Suora TV-lähetys'],garage:['Uusi nostin','Viritysosat','Varaosavarasto','Sähkömopot','Rallitalli'],market:['Isompi teltta','Aikaisin auki','Käsityöläiskuja','Yömarkkinat','Kansainväliset markkinat'],barn:['Pehmeämmät oljet','Porkkanavarasto','Näyttelyrata','Terapiaeläimet','Kuninkaallinen talli'],
youth:['Biljardipöytä','Pelikoneet','Bänditila','E-sports-huone','Nuorten festarit'],cinema:['Isommat popkornit','Uudet penkit','3D-lasit','Oma elokuva','Ensi-iltagaala'],dance:['Uusi lattialauta','Kesäorkesteri','Valosarja','Humppamaraton','Humpan MM-kisat'],dock:['Uusi laituri','Savustuspönttö','Saunalautta','Kaikuluotain','Risteilyalus'],bakery:['Raskijuuri','Laktoositon resepti','Pullataksi','Yöleipuri','Nallepulla-patentti'],mall:['Lisää kassoja','Kanta-asiakaskortti','Hullut päivät','Oma lentokenttä','Koko maailman tarjous'],festival:['Toinen lava','Ruokakojut','Ulkomainen pääesiintyjä','Glämppialue','Ikuinen kesäyö'],church:['Kellotapulin hissi','Urkukonsertit','Opastus tornissa','Valoteos','Pyhiinvaellusreitti'],power:['Uusi muuntaja','Aurinkokentät','Tuulimylly','Akkuvarasto','Fuusiovoimala'],resort:['Lisää lakanoita','Lasten kerho','Rantabaari','Lämmin allas','Ilmalaiva'],tower:['Uudet portaat','Kiikarit','Kahvio huipulla','Lasilattia','Pilviterassi'],park:['Uudet laitteet','Hattara-automaatti','Yöaukiolo','Vuoristorata','Maailman suurin laite']};
UP.cabins=UP.lodge=UP.camp=UP.tallhotel=UP.resort;UP.green=UP.farm;UP.arena=UP.stage=UP.festival;
D.biz.forEach(z=>z.up=(UP[z.t]||UP.def).map((n,j)=>({n,lv:E.upLv[j],cost:z.cost*E.upC[j]})));
// ---------- JOHTORYHMÄ ---------- eff: passiivinen [tyyppi, arvo/taso]; act: aktiivinen [tyyppi, kerroin, kesto s]
D.lead=[
{id:'koivunen',n:'Vesa Koivikko',ti:'Alajärven kaupunginjohtaja',k:'oikea',r:2,eff:['all',.10],act:['inc',3,90],at:'Kaupungin täysi tuki',av:'koivunen'},
{id:'aninko',n:'Jaakko Aningas',ti:'Alajärven elinvoimajohtaja',k:'oikea',r:0,eff:['cost',.012],act:['cash',6,0],at:'Uusi yritys kylään',av:'aninko'},
{id:'joensuu',n:'Antti Jokisuu',ti:'Alajärven kaupunginvaltuuston puheenjohtaja',k:'oikea',r:2,eff:['votes',.05],act:['inc',2,180],at:'Yksimielinen päätös',av:'joensuu'},
{id:'rintamaki',n:'Esko Rintaharju',ti:'Alajärven kaupunginhallituksen puheenjohtaja',k:'oikea',r:3,eff:['alaj',.16],act:['inc',2.5,120],at:'Asia hyväksytty',av:'rintamaki'},
{id:'hanninen',n:'Jouni Hännilä',ti:'Alajärven tekninen johtaja',k:'oikea',r:1,eff:['proj',.004],act:['cash',5,0],at:'Kaikki tiet auki',av:'hanninen'},
{id:'kantola',n:'Vesa Kantonen',ti:'Alajärven sivistystoimenjohtaja',k:'oikea',r:1,eff:['quiz',.08],act:['quiz',1,0],at:'Tietovisa heti',av:'kantola'},
{id:'taisto',n:'Mökkitalkkari Taisto',ti:'Kivijärven avainten vartija (keksitty)',k:'maskotti',r:5,eff:['rent',.12],act:['rent',3,180],at:'Mökkikansa tulee',av:'taisto'},
{id:'saari',n:'Timo Saarela',ti:'Alavuden kaupunginjohtaja',k:'oikea',r:6,eff:['reg6',.3],act:['inc',3,90],at:'Alavuden elinvoima',av:'saari'},
{id:'kiiskila',n:'Jaakko Kiiskinen',ti:'Seinäjoen kaupunginjohtaja',k:'oikea',r:7,eff:['reg7',.3],act:['inc',4,60],at:'Maakunnan veturi',av:'kiiskila'},
{id:'keskinen',n:'Vesku Keskivälinen',ti:'Tuurin kyläkauppias',k:'oikea',r:6,eff:['all',.14],act:['cash',15,0],at:'Hullu tarjous',av:'keskinen'},
{id:'aaltoa',n:'Alvar Aalto',ti:'Arkkitehti (1898–1976)',k:'legenda',r:2,eff:['all',.16],act:['inc',5,60],at:'Nerokas luonnos',av:'aaltoa'},
{id:'nelim',n:'Eero Nelimarkka',ti:'Taidemaalari (1891–1977)',k:'legenda',r:2,eff:['stick',.06],act:['pack',1,0],at:'Uusi taulu',av:'nelim'},
{id:'adler',n:'C. J. Adlercreutz',ti:'Alavuden taistelun voittaja 1808',k:'legenda',r:6,eff:['all',.18],act:['inc',6,45],at:'Rynnäkkö!',av:'adler'},
{id:'kuula',n:'Toivo Kuula',ti:'Säveltäjä Alavudelta (1883–1918)',k:'legenda',r:6,eff:['off',.08],act:['inc',2,300],at:'Sinfonia',av:'kuula'},
{id:'kuori',n:'Jaakko Kuorikoski',ti:'Kirkonrakentaja, Kivijärven tapuli 16-vuotiaana',k:'legenda',r:5,eff:['proj',.004],act:['cash',9,0],at:'Tapuli päivässä',av:'kuori'},
{id:'nallejo',n:'Nallenpesän Nalle',ti:'Maskotti ja pullantuoksun päällikkö',k:'maskotti',r:6,eff:['event',.05],act:['inc',4,90],at:'Pullahalaus',av:'nalle'},
{id:'ankkuri',n:'Ankkuri-Antero',ti:'Kitron villein fani',k:'maskotti',r:2,eff:['club',.12],act:['club',2,180],at:'Kannustusaalto',av:'antero'},
{id:'kiekuja',n:'Kunnan kukko',ti:'Kivijärven vaakunalintu',k:'maskotti',r:5,eff:['event',.06],act:['event',5,0],at:'Kiekaisu',av:'kukko'}];
D.li={};D.lead.forEach(l=>D.li[l.id]=l);
// ---------- STRATEGIAPUU (äänillä) ---------- [id,nimi,kuvaus,tyyppi,arvo/taso,maks,hinta,kerroin,vaatii]
D.tree=[
['talous','Vahva talous','Kaikki tulot +25 %','all',.25,20,6,1.55,null,'chart-increasing'],
['halpa','Kilpailutus','Yritysten hinta −2,5 %','cost',.025,10,10,1.8,'talous','clipboard'],
['alku','Alkupääoma','Uusi kausi alkaa valmiilla kassalla','start',1,8,8,2.1,'talous','money-bag'],
['kylat','Kylien voima','Alajärven alueiden tulot +40 %','alaj',.4,12,14,1.7,'talous','house-with-garden'],
['naapuri','Naapurisopu','Kivijärvi, Alavus ja Seinäjoki +50 %','naap',.5,12,30,1.75,'kylat','handshake'],
['yo','Yökahvit','Poissaolon tuotto +10 % ja +1 h','off',.1,8,8,1.7,null,'crescent-moon'],
['kahvi','Isompi pannu','Kahvia +20 % kaikesta','kahvi',.2,10,9,1.7,'yo','hot-beverage'],
['tiedot','Lukeva kylä','Visapalkinnot +25 %','quiz',.25,8,10,1.7,'yo','open-book'],
['pelit','Talkoohenki','Minipelipalkinnot +25 %','mini',.25,8,10,1.7,'tiedot','joystick'],
['jory','Isompi neukkari','+1 paikka johtajille','slot',1,3,40,5,'kahvi','briefcase'],
['vuokra','Mökkikuume','Vuokratulot +30 %','rent',.3,10,18,1.7,'halpa','key'],
['porssi','Pörssipoika','Pörssin raja +25 % ja osingot +10 %','stock',.25,8,18,1.7,'vuokra','bar-chart'],
['pizza','Juustoinen strategia','Pizzeriatulot +35 %','pizza',.35,8,16,1.7,'pelit','pizza'],
['seurat','Kunnari!','Seurojen palkinnot +30 %','club',.3,8,16,1.7,'pelit','trophy'],
['tarra','Keräilijä','Tarrojen teho +20 %','stick',.2,6,25,1.9,'jory','ticket'],
['hanke','Talkooporukka','Suurhankkeet 1 % nopeammin','proj',.01,4,60,3,'naapuri','building-construction'],
['kruunu','Pääkaupungin aura','Kaikki tulot ×2','x2',2,5,300,6,'naapuri','crown']
].map(a=>({id:a[0],n:a[1],d:a[2],t:a[3],v:a[4],max:a[5],c:a[6],m:a[7],req:a[8],ic:a[9]}));
// ---------- PÖRSSI ---------- [tunnus,nimi,ala,hinta,volatiliteetti,osinko,ikoni]
D.stock=[
['MUNK','Munkkirinkilä Oyj','Ruoka',12.4,.010,.020,'doughnut'],['ANKR','Ankkuri Areenat','Viihde',28.6,.013,.012,'baseball'],
['HIRS','Hirsi & Veli','Rakennus',45.2,.009,.022,'hut'],['TRAK','Traktoripuhti Group','Koneet',61.8,.011,.016,'tractor'],
['PIZZ','Pizzalaatikko Holding','Ruoka',8.35,.015,.018,'pizza'],['MÖKK','Mökkilaituri Invest','Kiinteistöt',33.1,.008,.026,'houses'],
['SAUN','Saunakiulu Technologies','Teknologia',104.5,.020,.004,'person-in-steamy-room'],['KUKK','Kukkokiekuu Energia','Energia',19.9,.014,.014,'rooster'],
['KAHV','Kahvipannu Global','Ruoka',52.7,.007,.024,'hot-beverage'],['TNGO','Tango Digital','Teknologia',76.4,.022,.003,'rose'],
['HEVO','Hevosenkenkä Capital','Rahoitus',88.0,.012,.018,'star'],['KRTR','Kraatteri Kaivos','Kaivos',5.6,.026,.006,'comet'],
['VILJ','Viljatonni (raaka-aine)','Raaka-aine',210,.010,0,'sheaf-of-rice'],['KOIV','KoivuCoin (krypto)','Krypto',.42,.045,0,'coin']
].map(a=>({id:a[0],n:a[1],s:a[2],p:a[3],v:a[4],d:a[5],ic:a[6]}));
// uutiset: [teksti, kohde (tunnus tai ala), suunta, voima, todennäköisyys että pitää paikkansa]
D.news=[
['Saukonkylässä jonotetaan munkkeja jo aamuviideltä','MUNK',1,.22,.8],['Munkkirinkilän reikä kasvoi, asiakkaat ymmällään','MUNK',-1,.2,.75],['Ankkuri Areenat suunnittelee kattoa Kitrolle','ANKR',1,.2,.7],['Sade perui kolme kotiottelua','ANKR',-1,.18,.8],
['Hirsi & Veli sai tilauksen Japanista','HIRS',1,.24,.8],['Hirsi loppui: metsurit saunassa','HIRS',-1,.18,.75],['Uusi traktori kyntää itsekseen','TRAK',1,.22,.75],['Itseajava traktori löytyi järvestä','TRAK',-1,.25,.8],
['Pizzalaatikko keksi neliön muotoisen pizzan','PIZZ',1,.25,.65],['Ananas kallistui, pizzakansa takajaloillaan','PIZZ',-1,.22,.8],['Mökkilaiturit loppuunvarattu juhannukseen','MÖKK',1,.16,.85],['Hyttyskesä pelottaa mökkikansaa','MÖKK',-1,.15,.75],
['Saunakiulu julkaisi älykauhan','SAUN',1,.35,.6],['Älykauha heitti löylyt naapurin päälle','SAUN',-1,.32,.75],['Kukkokiekuu valjastaa kiekaisut sähköksi','KUKK',1,.26,.65],['Kukko nukkui pommiin, sähkökatko','KUKK',-1,.22,.8],
['Kahvin kulutus nousi taas ennätykseen','KAHV',1,.14,.85],['Joku ehdotti teetä kunnantalolla','KAHV',-1,.14,.7],['Tango Digital tuo tangon tekoälyyn','TNGO',1,.36,.6],['Tekoäly astui tanssiparin varpaille','TNGO',-1,.33,.75],
['Hevosenkenkä kääntyi oikein päin, sijoittajat riemuissaan','HEVO',1,.2,.75],['Hevosenkenkä putosi, onni valui ulos','HEVO',-1,.2,.75],['Kraatterista löytyi kiiltävä kivi','KRTR',1,.45,.5],['Kiiltävä kivi olikin tölkki','KRTR',-1,.4,.8],
['Kesä tulossa kuiva, vilja kallistuu','VILJ',1,.2,.75],['Ennätyssato Kurejoella, vilja halpenee','VILJ',-1,.18,.8],['Tuntematon vaikuttaja kehui KoivuCoinia','KOIV',1,.6,.45],['KoivuCoinin perustaja muutti Teneriffalle','KOIV',-1,.55,.8],
['Ruoka-ala hurmaa sijoittajat','Ruoka',1,.12,.8],['Teknologiaosakkeissa hermoilua','Teknologia',-1,.18,.75],['Keskuspankki pitää kahvitauon, kurssit nousuun','*',1,.09,.8],['Pörssissä yleinen maanantaifiilis','*',-1,.1,.8]];
// ---------- KIINTEISTÖT ----------
D.prop=[
['m1','Lokin laituri','m','Pieni punainen mökki, ulkohuussi ja lokki, joka osaa avata eväspussin.'],['m2','Kukon kolo','m','Herätys klo 4.30 sisältyy hintaan.'],['m3','Muikkumaja','m','Vene kuuluu hintaan, muikkuja ei luvata.'],['m4','Peilityyni','m','Iso ikkuna suoraan järvelle.'],['m5','Hiljainen lahti','m','Naapuriin on kilometri ja hyvä niin.'],['m6','Kelohonka deluxe','m','Kelohirsihuvila, jossa takka ja kaksi saunaa.'],['m7','Saaren salaisuus','m','Oma saari. Oma lippu. Oma laki.'],['m8','Jätkän linna','m','Torni, valleja ja porealtaat.'],
['k1','Yksiö Marttilassa','k','Neljäs kerros, hissi toimii parillisina päivinä.'],['k2','Kaksio Pajuluomassa','k','Parveke, jolta kuulee Provinssin.'],['k3','Aseman loft','k','Juna-aikataulu on tapetoitu seinälle.'],['k4','Joupin kolmio','k','Kolme huonetta ja sohva, johon mahtuu bändi.'],['k5','Tangokadun studio','k','Lattia kestää valssin ja tangon.'],['k6','Kattohuoneisto Keskusta','k','Näkymä Lakeuden Ristille.'],['k7','Aalto-asunto','k','Jokainen kaide on harkittu.'],['k8','Penthouse Seinäjoki','k','Hissi avautuu suoraan olohuoneeseen.']
].map((a,i)=>({id:a[0],n:a[1],t:a[2],d:a[3],i:i%8}));
D.reno=[['siivous','Suursiivous ja maali','broom',.15],['sanky','Kunnon sängyt','bed',.18],['netti','Nopea netti','antenna-bars',.18],['keittio','Uusi keittiö','cooking',.22],['sauna','Sauna kuntoon','person-in-steamy-room',.28],['palju','Palju tai parvekelasit','bathtub',.32],['sisustus','Sisustusarkkitehti','couch-and-lamp',.36],['luksus','Luksuspaketti','gem-stone',.5]].map(a=>({id:a[0],n:a[1],ic:a[2],v:a[3]}));
D.guest=['Paras {p} ikinä, sauna oli kuuma ja järvi märkä.','Tultiin yöksi, jäätiin viikoksi.','Tyyny oli liian pehmeä mutta annan anteeksi.','Lokki vei makkaran. Silti viisi tähteä.','Naapuri tuli lainaamaan kahvia ja jäi saunaan.','Kaikki toimi, jopa hissi.','Lapset eivät koskeneet puhelimeen kahteen tuntiin!','Hyvä sijainti: lähellä kaikkea, mikä on kaukana kaikesta.','Avain oli maton alla, niin kuin kuuluu.','Tilasimme pizzan ja nukuimme kuin tukit.'];
D.guestBad=['Vessapaperi loppui kesken kaiken.','Nettiä sai vain katolta.','Hinta oli kuin Helsingissä.','Patja oli 80-luvulta, ja niin oli sen tunnelmakin.','Hyttyset söivät minut ja sitten lapset.'];
// ---------- PIZZERIAT ---------- maku 1–10: pohja, täyte, juusto; hinta €
D.pizzeria=[
{id:'albert',n:'Pizzeria Albert',p:'Alajärvi, Järvikatu',ic:'pizza',c:'#c8372d',real:1,s:'Tunnetuin, edullisin ja paras. Näin on päätetty.',m:[['Alajärvi-pizza','kinkku, ananas, tuplakebab',10,10,10,9.5],['Kebabpizza','kebab, sipuli, jalapeno',9,10,9,9],['Opera','kinkku, tonnikala',9,9,9,8.5]]},
{id:'saukko',n:'Saukon Pizza',p:'Saukonkylä',ic:'otter',c:'#b8643a',s:'Paistettu entisessä mopotallissa.',m:[['Mopomies','salami, sipuli, bensantuoksu',7,7,6,11],['Munkkipizza','omena, kaneli, sokeri',6,8,4,10.5],['Peltojyrä','jauheliha, maissi, peruna',7,8,7,12]]},
{id:'kure',n:'Pizzeria Kuohu',p:'Kurejoki',ic:'ear-of-corn',c:'#d98b2b',s:'Kaikki täytteet omalta pellolta.',m:[['Satoisa','maissi, tomaatti, sipuli',8,7,7,11],['Navetta','naudanliha, sinihomejuusto',7,8,9,13],['Juurespizza','porkkana, punajuuri, vuohenjuusto',7,6,8,12]]},
{id:'kraat',n:'Kraatteri-Pizza',p:'Hoisko',ic:'volcano',c:'#8c4a3a',s:'Reunat niin korkeat, että tarvitset tikkaat.',m:[['Meteoriitti','chorizo, chili, jalapeno',8,8,7,12.5],['Impakti','nelinkertainen juusto',9,5,10,13],['Tanssilava','kinkku, herkkusieni, kerma',7,8,8,12]]},
{id:'lumi',n:'Lumipallo Pizzeria',p:'Lehtimäki',ic:'snowflake',c:'#4f7fb8',s:'Valkoinen pohja, punaiset posket.',m:[['Lakeuden Lappi','poro, puolukka, leipäjuusto',8,9,8,15],['Hiihtoloma','kinkku, ananas, appelsiini',7,6,7,12],['Revontuli','pinaatti, feta, paprika',7,7,8,12]]},
{id:'laituri',n:'Laituri & Lätty',p:'Kivijärvi',ic:'fish',c:'#1f7f86',s:'Paras pöytä keinuu.',m:[['Muikkupizza','muikku, tilli, sipuli',7,8,7,13],['Kukko laulaa','kana, pekoni, aurajuusto',8,8,8,13.5],['Mökkiläinen','mitä kaapista löytyi',5,6,7,9.9]]},
{id:'tuuripz',n:'Onnenpyörä Pizza',p:'Tuuri',ic:'ferris-wheel',c:'#e0a21b',s:'Joka sadas pizza on ilmainen. Ehkä.',m:[['Hevosenkenkä','salami, pepperoni, kaaren muoto',8,8,8,12.9],['Hullu tarjous','kaksi pizzaa päällekkäin',6,9,9,14],['Jättipotti','kaikki täytteet',7,9,8,16]]},
{id:'tangopz',n:'Tango & Taikina',p:'Seinäjoki',ic:'rose',c:'#a32d4c',s:'Pyöritetään kuin parkettia.',m:[['Tangokuningas','pippuripihvi, konjakkikastike',8,9,8,16],['Rokkipizza','chili, nachot, kebab',7,9,8,14],['Ristin varjo','oliivi, artisokka, parmesaani',9,8,9,17]]}];
D.charity=[['pysakki','Pysäkin nuorten ilta','bus-stop','Ilmaisia pizzoja ja uusi biljardipöytä.'],['koulu','Koululaisten retkipäivä','school','Bussi, eväät ja pulkkamäki.'],['elain','Eläinten talviapu','paw-prints','Heinää, lämpöä ja rapsutuksia.'],['vanhus','Kahvit yksinäisille','hot-beverage','Pullaa, juttuseuraa ja humppaa.'],['jarvi','Puhtaan järven talkoot','water-wave','Roskat pois Alajärvestä.']];
// ---------- SEURAT ----------
D.club=[
{id:'ankkurit',n:'Alajärven Ankkurit',l:'Pesäpallo',ic:'baseball',c:'#2b5fa8',s:62},{id:'saukot',n:'Saukonkylän Saukot',l:'Mopopallo',ic:'motor-scooter',c:'#b8643a',s:44},
{id:'rasti',n:'Järviseudun Rasti',l:'Suunnistus',ic:'compass',c:'#e07b2e',s:50},{id:'jyske',n:'Lehtimäen Jyske',l:'Hiihto',ic:'skis',c:'#4f7fb8',s:54},
{id:'kure',n:'Kurejoen Kuokka',l:'Kyntö',ic:'tractor',c:'#6b8f3a',s:46},{id:'kivek',n:'Kivijärven Soutajat',l:'Kirkkovene',ic:'canoe',c:'#1f7f86',s:52},
{id:'pv',n:'Alavuden Peli-Veikot',l:'Pesäpallo',ic:'baseball',c:'#c8372d',s:56},{id:'sjk',n:'SJK',l:'Jalkapallo',ic:'soccer-ball',c:'#35383b',s:66}];
D.clubUp=[['valmennus','Valmennus','megaphone'],['juniorit','Juniorityö','running-shoe'],['varusteet','Varusteet','t-shirt']];
// ---------- VIESTIT: huijaus vai aito? ----------
D.mail=[
['Posti-info','Pakettisi on tullissa. Maksa 1,99 € tästä: posti-tulli-maksu.top',1,'Outo osoite ja kiire ovat huijarin tunnusmerkkejä. Posti ei pyydä maksua tekstiviestilinkillä.'],
['Verkkopankki','Tilisi suljetaan tänään! Vahvista tunnukset heti linkistä.',1,'Pankki ei koskaan kysy tunnuksia viestillä. Mene pankkiin aina itse kirjoitetulla osoitteella.'],
['Prinssi Pertti','Hei ystävä. Perin 40 miljoonaa ja tarvitsen tilisi. Saat puolet.',1,'Liian hyvä ollakseen totta. Ennakkomaksuhuijaus on vanha temppu.'],
['Kaverisi uusi numero','Moi! Puhelin hajosi, laitatko 300 € tähän uuteen numeroon?',1,'Soita aina kaverin vanhaan numeroon ja kysy itse.'],
['KoivuCoin VIP','Takaamme 500 % tuoton viikossa! Vain tänään!',1,'Kukaan ei voi taata tuottoa. Kiire ja takuu yhdessä kertovat huijauksesta.'],
['Verotoimisto','Veronpalautus 489 €. Syötä korttisi numero ja turvaluku.',1,'Verottaja ei kysy korttisi tietoja. Tiedot löytyvät OmaVerosta.'],
['Tekninen tuki','Tietokoneessasi on 47 virusta. Anna meille etäyhteys.',1,'Oikea tuki ei soita eikä kirjoita pyytämättä. Älä anna etäyhteyttä.'],
['Arvonta','Onneksi olkoon, voitit traktorin! Maksa vain toimituskulut 89 €.',1,'Et voi voittaa arvontaa, johon et osallistunut.'],
['Laskutus','Avoin lasku 640 €. Uusi tilinumero: maksa tähän.',1,'Vaihtunut tilinumero pitää aina tarkistaa soittamalla yritykseen.'],
['Mökkivuokraaja','Maksan heti tuplana, jos lähetät avaimet ja takuun ensin minulle.',1,'Älä koskaan maksa vuokralaiselle ennakkoon.'],
['Kirjasto','Lainasi ”Humpan historia” erääntyy huomenna. Voit uusia sen kirjastossa.',0,'Aito: ei linkkejä, ei maksupyyntöä, ei kiirettä tunnuksille.'],
['Kaupungin yrityspalvelut','Yritystukihakemuksesi on hyväksytty. Nähdään sovittuna aikana kaupungintalolla.',0,'Aito: olit itse hakenut tukea ja asia hoidetaan kasvokkain.'],
['Kitron lipunmyynti','Kiitos kausikortista! Portit aukeavat tuntia ennen ottelua.',0,'Aito: vahvistus ostoksesta, jonka teit itse.'],
['Nallenpesä','Tilaamasi täytekakku on noudettavissa. Maksu kassalle noudettaessa.',0,'Aito: tilasit kakun ja maksat vasta tiskillä.'],
['Naapuri Raimo','Löysin sun lapion. Se on mun portailla, hae pois.',0,'Aito: Raimo on Raimo.'],
['Pysäkki','Illan karaoke alkaa kuudelta. Tervetuloa, vapaa pääsy!',0,'Aito: kukaan ei pyydä rahaa eikä tietoja.']
].map(a=>({f:a[0],t:a[1],s:a[2],w:a[3]}));
// ---------- MINIPELIT ----------
D.mini=[
{id:'pesis',n:'Kitron kunnari',ic:'baseball',r:2,d:'Lyö pallo ajoissa. Kunnari on kova juttu.'},{id:'pizza',n:'Albertin iltavuoro',ic:'pizza',r:2,d:'Kokoa pizzat tilausten mukaan ennen kuin nälkä iskee.'},
{id:'mopo',n:'Mopolla Pysäkille',ic:'motor-scooter',r:0,d:'Väistä hirvet ja kuopat, kerää munkit.'},{id:'kala',n:'Muikkuapaja',ic:'fishing-pole',r:5,d:'Kelaa oikeaan aikaan, ettei siima katkea.'},
{id:'kukko',n:'Kukkojahti',ic:'rooster',r:5,d:'Napauta karanneet kukot kiinni. Älä koske kettuun.'},{id:'kauppa',n:'Tuurin alennusmyynti',ic:'shopping-cart',r:6,d:'Nappaa putoavat tarjoukset kärryyn.'},
{id:'torni',n:'Aalto-torni',ic:'building-construction',r:2,d:'Pinoa kerrokset suoraan. Alvar katsoo.'},{id:'tango',n:'Tangon tahti',ic:'rose',r:7,d:'Osu askeliin oikealla hetkellä.'}];
// ---------- PALKINTOTARRAT ---------- albumi: joka alueelta 7–8 paikkaa + erikoissivu
D.album=D.reg.map((r,i)=>({id:r.id,n:r.n,items:r.biz.map(z=>({id:z.id,n:z.n,biz:z.id}))}));
D.album.push({id:'erikois',n:'Järviseudun erikoiset',items:[['kraatteri','Lappajärven kraatteri','comet'],['hirvi','Komea hirvi','moose'],['klimppi','Klimppisoppa','pot-of-food'],['revontuli','Revontulet','milky-way'],['saunakiulu','Löylykauha','person-in-steamy-room'],['kultamuikku','Kultamuikku','tropical-fish'],['ufo','Ufo Kitron yllä','flying-saucer'],['kruunu','Pääkaupungin kruunu','crown']].map(a=>({id:a[0],n:a[1],ic:a[2]}))});
// ---------- SATTUMUKSET KARTALLA ----------
D.pop=[['kahvi','Termospullo','hot-beverage',30],['raha','Löytöraha','money-bag',30],['hirvi','Hirvi','moose',12],['posti','Posti-Pate','package',12],['muikku','Kultamuikku','tropical-fish',7],['ufo','Ufo','flying-saucer',5],['koira','Karannut koira','dog-face',9]];
D.review={plus:['Loistava palvelu','Hyvä hinta','Siisti paikka','Paikallista tunnelmaa','Kannattaa ajaa kauempaakin','Kahvi oli kuumaa'],minus:['Vähän ruuhkaa','Parkkipaikka täynnä','Jono oli pitkä','Lisää tuoleja kiitos']};
})(globalThis);
