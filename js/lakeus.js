// Lakeus-sovellus: oikeaa tietoa paikoista, ihmisistä, ruuasta ja tavoista sekä sanontoja ja vitsejä. Vitsit ja "tuoreet" sanonnat ovat pelin omia.
(function(g){
const O=g.LAKEUS={};
O.os=[['paikat','Paikat','world-map'],['ihmiset','Ihmiset','busts-in-silhouette'],['tavat','Tavat ja tarinat','accordion'],['ruoka','Ruoka','pot-of-food'],['vanhat','Vanhat sanonnat','open-book'],['uudet','Tuoreet sanonnat','speech-balloon'],['vitsit','Vitsit','face-with-tears-of-joy']];
// [otsikko, teksti, kuva]
O.paikat=[
['Alajärven keskusta','Sama kylä, neljä Aallon taloa kävelymatkan päässä toisistaan. Ensimmäinen valmistui 1920-luvun taitteessa ja viimeinen vasta 1991, joten Aaltoa on rakennettu täällä yli 70 vuoden aikana.','taulut'],
['Kaupungintalo','Alajärven kaupungintalo valmistui 1960-luvun lopulla. Valkoinen talo nousee portaittain kuin se katselisi, kuka torilla kulkee.','kokous'],
['Nuorisoseurantalo','Suojeluskuntataloksi piirretty rakennus oli yksi nuoren Alvar Aallon ensimmäisistä töistä. Vihkiäiset pidettiin marraskuussa 1920. Tulipalon jälkeen talo korjattiin 1970-luvulla.','lava'],
['Nelimarkka-museo','Taidemaalari rakensi museon keskelle peltomaisemaa vuonna 1964. Vuodesta 1995 se on ollut maakunnan taidemuseo.','taulut'],
['Kitro','Hiekkakenttä, jossa on nähty kaksi mestaruutta, 6 240 katsojaa yhdessä pelissä ja loputon määrä oikeassa olevia katsojia.','pesis'],
['Palotori','Tori, jolla avataan joulu, myydään muikut ja selvitetään, kenen auto on väärin pysäköity.','tori'],
['Pyhävuori','Kraatterin reunaa, louhikkoa ja luolia. Vuorella asui aikoinaan myös kuuluisa erakko.','kivi'],
['Kurejoki','Joki kulkee Alajärvestä Lappajärveen, ja kylä kulkee joen mukana. Täällä opiskellaan puutarhasta autokoreihin.','jarvi'],
['Saukonkylä','Iso kylä keskustasta lounaaseen. Oma koulu, oma sali, oma pääsiäiskokko ja oma elokuva. Muuta ei tarvita.','kokko'],
['Luoma-aho','Pieni kylä, josta lähtee alumiinia maailmalle. Kapu Kapasen Kuja löytyy oikeasti kartalta.','tyomaa'],
['Hoisko','Hirsitaloja, pitkiä suoria ja lokakuussa 2025 epäilty karhu, jota ei koskaan löydetty.','metsa'],
['Paalijärven lava','Tanssilava järven rannalla. Lattia on kestänyt tangot, humpat ja kesän 2026 kasaribileet.','yleiso'],
['Menkijärvi','Kenttä, jolta nousee purjelentokoneita. Lakeus näyttää ylhäältä juuri niin suoralta kuin alhaalta.','lato'],
['Lehtimäki','Mäkinen naapuri, joka liittyi Alajärveen 2009. Täällä on erityiskansanopisto, Valkealampi ja Suokonmäen torni.','torni'],
['Suokonmäki','Näkötornissa on 132 porrasta. Ylhäällä näkee kauas, alhaalla tuntee pohkeissa.','torni'],
['Valkealampi','Hiekka hohtaa vaaleana veden läpi. Talvella hiihdetään, kesällä uidaan ja syksyllä kävellään uutta luontopolkua.','jarvi'],
['Lappajärvi','Euroopan suurin kraatterijärvi syntyi noin 76 miljoonaa vuotta sitten. Saaresta löytyy kärnäiittiä, iskussa sulanutta kiveä.','kivi'],
['Vimpeli','Suksia, pesäpalloa ja kalkkia. Kylä, josta Alajärvellä puhutaan hiljaa ja silmää iskien.','lumitie'],
['Kivijärvi','Noin tuhannen asukkaan kunta, jonka markkinoilla kiekuu kukko ja juhannuksena moottori.','kukko'],
['Kivijärven kellotapuli','Rakentaja Jaakko Kuorikoski oli tarinan mukaan alaikäinen, kun hän urakan sai. Tapuli seisoo yhä.','kirkko'],
['Alavus','Taistelu 1808, kaupunginoikeudet 1977 ja säveltäjä Toivo Kuula. Lisäksi munkkeja.','talo'],
['Tuuri','Noin 500 asukasta ja miljoonia kävijöitä. Kylän parkkipaikka on isompi kuin monen kaupungin keskusta.','kauppa'],
['OnnenKenkä','Kultainen hevosenkenkä pystytettiin vuonna 2000. Matkasivusto valitsi sen 2008 maailman kolmanneksi rumimmaksi monumentiksi, ja kävijämäärä kasvoi.','kenka'],
['Seinäjoki','Kasvoi rautatien risteyksestä kaupungiksi. Nykyään tangon, rokin ja vaihtopysäkin pääkaupunki.','juna'],
['Lakeuden Risti','Noin 65 metriä kellotornia ja laaja näkymä: peltoa, peltoa ja hyvällä säällä lisää peltoa.','kirkko'],
['Törnävä','Vanha ruutitehtaan ja kartanon alue, jonka puistossa Provinssi on soinut vuodesta 1979.','lava'],
['Härmä','Häjyjen, häiden ja nykyään vuoristoratojen pitäjä. Vauhti on siis säilynyt.','ratas'],
['Kauhava','Puukkojen kaupunki. Aidossa on hevosenpää, ja sillä leikataan nykyään makkaraa.','kala'],
['Ilmajoki','Nuijamies Jaakko Ilkan kotipitäjä. Kesäisin joen rannassa kuullaan oopperaa taivasalla.','keihaat'],
['Kuortane','Alvar Aalto syntyi täällä 3. helmikuuta 1898. Nyt samalla järvellä harjoittelevat olympiaurheilijat.','jarvi']];
O.ihmiset=[
['Alvar Aalto','Syntyi Kuortaneella, vietti kesiä Alajärvellä ja piirsi tänne ensimmäiset työnsä. Kesähuvila Villa Flora rakennettiin Alajärven rannalle.','taulut'],
['Aino Aalto','Arkkitehti ja muotoilija, jonka nimiin Villa Flora luetaan. Hänen juomalasinsa ovat yhä kaupoissa, ja niin on hänen jälkensä.','jarvi'],
['Eero Nelimarkka','Maalasi lakeutta niin hiljaisesti, että tauluissa kuulee tuulen. Syntyi Vaasassa 1891, suku Alajärveltä.','lato'],
['Eino Kaila','Alajärvellä 1890 syntynyt filosofi ja psykologi, yksi Suomen tunnetuimmista ajattelijoista. Kylillä ajatellaan yhä, mutta vähemmän kirjallisesti.','kirjasto'],
['Toivo Kuula','Alavudella 1883 syntynyt säveltäjä keräsi Pohjanmaan kansanlauluja ja teki niistä suurta musiikkia.','haitari'],
['Marko Maunuksela','Alajärveläinen, joka kruunattiin tangokuninkaaksi 2010. Kesällä 2026 hän johti saman kisan tuomaristoa.','mikki'],
['Toivo Keskinen','Aloitti kaupan tupansa komerossa 1946. Komerosta kasvoi tavaratalo, jota tullaan katsomaan bussilla.','kauppa'],
['Vesa Keskinen','Kauppias, jonka lempilause tuntuu olevan ”tehdään isompi”. Lopputulos näkyy valtatielle.','kenka'],
['Antti Isotalo','Härmän häjyistä kuuluisin (1831–1911). Laulussa hän juttelee Rannanjärven kanssa kahden kesken, ja koko maa kuuntelee.','keihaat'],
['Antti Rannanjärvi','Toinen laulun Anteista (1828–1882). Pidätettiin yhdessä Isotalon kanssa lokakuussa 1867.','keihaat'],
['Adolf Hägglund','Kauhavan nimismies, joka laittoi häjyt kuriin. Laulussa hän on ”Kauhavan ruma vallesmanni”. Laulu ei ole riippumaton lähde.','poliisi'],
['Jaakko Ilkka','Ilmajoen suurtalollinen ja nuijasodan johtaja. Pohjanmaan ensimmäinen, joka antoi palautetta verotoimistolle.','keihaat'],
['Artturi Järviluoma','Alavutelainen kirjailija, jonka Pohjalaisia-näytelmästä jussipaita sai nimensä.','lava'],
['Lauri ”Tahko” Pihkala','Pesäpallon isä. Ei ollut täältä, mutta puhuttaessa Kitrosta hänet lasketaan sukuun.','pesis'],
['Duudsonit','Seinäjokinen temppuryhmä, joka kaatui, nousi ja kaatui uudelleen ympäri maailmaa televisioissa.','oja'],
['Antti Tuuri','Kauhavalla 1944 syntynyt kirjailija, joka kirjoitti kirjan nimeltä Pohjanmaa. Siinä tapahtuu yhden päivän aikana kaikki.','kirjasto'],
['Jorma Panula','Kauhajoella syntynyt kapellimestari, jonka oppilaat johtavat orkestereita ympäri maailmaa. Maestrojen maestro.','mikki']];
O.tavat=[
['Jussipaita','Punamusta villapaita, jonka malli tunnetaan kaikkialla. Nimi tulee Pohjalaisia-näytelmän Jussi Harrista. Mies jussipaidassa ei palele eikä peräänny.','lato'],
['Kaksfooninkinen','Kaksikerroksinen pohjalaistalo. Yläkertaa ei aina lämmitetty, mutta naapuri näki sen.','talo'],
['Härmän häät','Juhlittiin useita päiviä. Vieraita saattoi olla satoja, ja puhemies oli tärkeämpi kuin sulhanen.','juhla'],
['Puukko','Kauhavalainen puukko kuului vyölle, lahjaksi ja lauluihin. Helavyö ja puukko olivat miehen käyntikortti.','kala'],
['Körtit','Herännäisyys on ollut Etelä-Pohjanmaalla vahva jo 1800-luvulta. Seuroissa veisataan hitaasti ja juodaan kahvia nopeasti.','kirkko'],
['Tanssilavat','Naistenhaku ja miestenhaku vuorotellen. Kaksi kappaletta kerrallaan, sitten kiitos ja takaisin seinälle miettimään.','haitari'],
['Talkoot','Naapuri auttaa, kun aitta kaatuu. Palkka maksetaan pullana, ja se on indeksiin sidottu.','tyomaa'],
['Latomeri','Peltoaukeat olivat täynnä harmaita latoja, laskijasta riippuen jopa kymmeniätuhansia. Osa seisoo yhä, vähän vinossa mutta periaatteesta.','lato'],
['Kokko pääsiäisenä','Pohjanmaalla kokko sytytetään pääsiäisenä, muualla juhannuksena. Savun piti pitää noidat loitolla. Toiminut hyvin.','kokko'],
['Rokuli','Vapaapäivä, juhla ja lupa laiskotella. Sanasta kasvoi Alajärven kesän suurin tapahtuma.','ratas'],
['Paikallispeli','Alajärvi–Vimpeli ei ole ottelu vaan sukukokous, jossa pidetään pisteitä.','pesis'],
['Puhumisen mitta','Lakeudella ei puhuta paljon, paitsi jos puhutaan. Silloin puhutaan kaikki kerralla.','kahvi'],
['Komia','Sana, joka tarkoittaa komeaa, isoa, hyvää ja valmista. Vastakohta on ”no onhan se”.','talo'],
['Tervehtiminen','Traktorista nostetaan yksi sormi, henkilöautosta kaksi. Koko käsi tarkoittaa, että jotain on irronnut.','traktori'],
['Kahville kutsu','Ensimmäiseen kutsuun vastataan ”ei tässä nyt”. Toiseen ”no jos kupin”. Kolmatta ei tarvita, kuppi on jo pöydässä.','kahvi']];
O.ruoka=[
['Klimppisoppa','Lihakeitto, johon pudotellaan jauhotaikinasta klimppejä. Kun klimppi nousee pintaan, soppa on valmis ja väki pöydässä.','keitto'],
['Kropsu','Paksu uunipannukakku. Hilloa päälle, toinen pala käteen.','munkki'],
['Leipäjuusto','Narskuu hampaissa. Jos ei narsku, se on väärä juusto. Lakkahillo sopii, mutta ei ole pakko.','kahvi'],
['Nisu','Vehnänen eli pulla. Pullaa saa kahvin kanssa, nisua saa mummolta.','munkki'],
['Kalakukko?','Se on savolaisten. Kysymme siitä vain kohteliaisuudesta.','kala'],
['Muikku','Pieni kala, iso maine. Paistetaan voissa ja ruisjauhoissa, ja syödään ruotoineen.','kala'],
['Pitopöytä','Häissä ja hautajaisissa syödään samalla järjestyksellä. Rosolli, liha, perunat ja hiljaisuus.','juhla'],
['Munkit','Alavudella leivotaan maidottomia ja gluteenittomia herkkuja, Alajärvellä syödään ne.','munkki'],
['Pizza','Jokaisessa kylässä on paras pizzeria. Pelissä se on Albert, ja sillä on puolellaan sekä hinta että maku.','pizza'],
['Kahvi','Suomalainen juo noin 10 kiloa kahvia vuodessa. Lakeudella lasketaan pannuissa.','kahvi'],
['Koskenkorva','Ilmajoen Koskenkorvalla ohrasta tehdään tuotetta, jonka nimen osaa sanoa koko maailma jossain vaiheessa iltaa.','lato'],
['Makkara','Markkinoiden mitta. Jos makkara loppuu, tapahtuma onnistui.','kokko']];
O.vanhat=[
['”Härmäs heiluu häjyt ja Kauhavalla komiat.”','Kansanlaulusta. Kummassa pitäjässä kannattaa asua, riippuu siitä, kumpi on.'],
['”Minoon meiltä ja muut on meirän krannista.”','Minä olen kotoa ja muut ovat naapurista. Kertoo, missä maailman keskipiste sijaitsee.'],
['”Komiaa tuloo oltua, ku tiätää miston kotoosin.”','Itsetunto kulkee mukana, vaikka muuttaisi Helsinkiin.'],
['”Meitä oli kolome komiaa samois keisiis.”','Meitä oli kolme komeaa samoissa kieseissä. Kieseissä oli ahdasta, komeutta riitti.'],
['”Eheroon taharoon.”','Ehdoin tahdoin eli tahallaan. Naapurin lempiselitys.'],
['”Ei lisä pahoota.”','Käy ruokaan, rahaan ja lumeen. Viimeiseen heikoiten.'],
['”Ei kysyvä tieltä eksy.”','Paitsi Väärämäentiellä.'],
['”Hätä ei lue lakia.”','Mutta naapuri lukee ja kertoo perästä.'],
['”Oma kehu haisee.”','Lakeudella tuuletetaan hyvin.'],
['”Ei oppi ojaan kaada.”','Se on yleensä liukkaus.'],
['”Tapa sinä Kauhavan ruma vallesmanni, niin mä nain sen komian lesken.”','Isontalon Antin ja Rannanjärven laulu. Suunnitelma jäi puolitiehen: vallesmanni voitti.'],
['”Aamu on iltaa viisaampi.”','Siksi kokoukset pidetään illalla.'],
['”Vahinko ei tule kello kaulassa.”','Mutta kissa tulee. Molemmista on ilmoitettu.'],
['”Niin metsä vastaa kuin sinne huudetaan.”','Hoiskossa metsä vastasi: ”Reijo tässä.”']];
O.uudet=['Ei lumi kolaamalla lopu, mutta naapuri näkee että yritettiin.','Joka pannun tyhjentää, se pannun täyttää. Teoriassa.','Hyvä tie on suora, hyvä tarina ei.','Lainatut tikkaat eivät tunne kotia.','Kuka traktorin omistaa, se väistää kun ehtii.','Jos on kiire, lähde eilen.','Räntä on lunta, joka ei osannut päättää.','Vieras tulee kutsumatta, sade kutsuttuna.','Ei kukko kiekumalla muni, mutta tunnelma on hyvä.','Peltoa voi katsoa pitkään, eikä se katso takaisin.','Hiljaisuus on lakeuden puhelinyhteys.','Joka munkin puolittaa, ottaa silti molemmat.','Sauna ei kysy sukunimeä.','Mopo menee niin lujaa kuin kaveri kertoo.','Kokous on tauko, jossa ei saa levätä.','Kun makkara loppuu, alkavat juhlapuheet.','Oikea mies ei eksy. Hän katselee paikkoja.','Kaivinkone houkuttelee viisaita kuin hunaja ampiaisia.','Paras vakuutus on naapuri, joka katsoo ikkunasta.','Laituri on valmis, kun siltä putoaa.','Ei kannata lyödä vetoa hauen painosta, hauki valehtelee.','Tuuri käy kaikilla, mutta Tuurissa käydään itse.','Vääräänkin suuntaan voi ajaa komiasti.','Pesäpallo on yksinkertaista, kunnes joku alkaa selittää.','Puhelin on viisas, mutta ei osaa kantaa puita.','Mitä isompi parkkipaikka, sitä kadonneempi auto.','Uni on hyvä, mutta kuka katsoo kylää sillä välin.','Kravatti kiristää, jussipaita kannattelee.','Elokuussa pimenee, mutta juoruissa ei.','Jos ei tiedä, kannattaa nyökätä hitaasti.'].map(s=>[s,'']);
O.vitsit=[
['Turisti pysähtyy kysymään tietä.','”Pääseekö tästä Vimpeliin?” Isäntä miettii pitkään. ”Pääsee. Mutta miksi?”'],
['Mitä eteläpohjalainen tekee, kun on väärässä?','Kukaan ei tiedä. Sitä ei ole vielä nähty.'],
['Lääkäri: ”Teidän pitäisi vähentää kahvia.”','Potilas: ”Kumpaa kuppia?” Lääkäri: ”Pannua.”'],
['Mies tulee kotiin Tuurista kahdeksan tunnin reissulta.','Vaimo: ”Saitko sen ruuvin?” Mies: ”Sain. Autosta sitä ei saa ulos, kun trampoliini on edessä.”'],
['Miksi lakeudella ei pelata piilosta?','Sinut löydetään jo naapuripitäjästä katsomalla.'],
['Poika kysyy isältä, onko maailma pyöreä.','Isä katsoo peltoa. ”Ei ainakaan täällä.”'],
['Alajärveläinen ja vimpeliläinen istuvat veneessä.','Kumpikaan ei soutanut. Kumpikaan ei halunnut mennä sinne, minne toinen soutaa.'],
['Miten tunnistaa vieraan saunassa?','Hän kysyy, onko nyt sopiva lämpö.'],
['Isäntä osti kellon, joka näyttää askeleet.','Ensimmäisenä päivänä 214. ”Ei huono traktorilla.”'],
['Mummo soittaa poliisille: ”Pihalla kävelee joku.”','Poliisi: ”Tuntomerkit?” Mummo: ”Ei se ole täältä. Se tervehti.”'],
['Mitä häjy sanoi hammaslääkärille?','”Vie sinä kaksi, niin minä vien loput.”'],
['Naapuri lainasi tikkaat.','Nyt hänellä on yläkerta.'],
['Tuomari: ”Miksi ajoitte ylinopeutta?”','Syytetty: ”Tie oli suora ja asia kesken.”'],
['Koululainen kirjoitti aineen aiheesta ”Meren ranta”.','”Isä sanoi, että se on siinä missä pelto loppuu. Ei olla löydetty vielä.”'],
['Miksi kokous kesti neljä tuntia?','Kolme tuntia odotettiin, että joku lopettaa.'],
['Kaksi isäntää tapaa kaupassa.','”Mitä kuuluu?” ”No en valita.” ”Jaa, niin huonosti.”'],
['Mies kävi uutta kuntosalia kokeilemassa.','”Hyvä paikka. Penkistä näkee parkkipaikalle.”'],
['Kuinka monta pohjalaista tarvitaan vaihtamaan lamppu?','Yksi. Ja kahdeksan sanomaan, että ennen lamput kestivät.'],
['Lapsi: ”Mummo, mikä on salasana?”','”Se on lapussa ovessa.” ”Eikö se ole sitten julkinen?” ”Ei. Lapussa lukee SALAINEN.”'],
['Pappi kysyi, miksi Antti nukkuu kirkossa.','”En minä nuku. Mietin silmät kiinni ja kuorsaan mukana.”'],
['Hirvi kävelee baariin.','Baarimikko: ”Meille ei tule usein hirviä.” Hirvi: ”Näillä hinnoilla en ihmettele.”'],
['Miksi jussipaidassa ei ole taskuja?','Kädet on tarkoitus pitää lanteilla.'],
['Vaimo: ”Puhu minulle tunteista.”','Mies miettii viikon. ”Peruna on noussut hyvin.” Vaimo itkee. Kaunein mitä hän on kuullut.'],
['Kesäasukas valittaa, että kukko kiekuu viideltä.','Isäntä: ”Se on tottunut. Kyllä sinäkin totut.” Kukko valitti seuraavana aamuna kesäasukkaasta.'],
['Bussi on 40 minuuttia myöhässä.','Kuljettaja: ”Ei tämä ole myöhässä. Tämä on eilinen.”'],
['Mitä eroa on pitopöydällä ja noutopöydällä?','Pitopöydästä ei pääse noutamaan. Siihen jäädään.'],
['Mies meni kampaajalle: ”Lyhennä vähän sivuilta.”','Kampaaja leikkasi. Mies katsoi peiliin. ”Hyvä. Mitä päälaelle tapahtui?” ”Se oli sellainen jo tullessa.”'],
['Lakeuden pilviennuste:','Näkyy huomenna. Tänään ne ovat vielä Ylistarossa, mutta tulossa.'],
['Ankkurit ja Veto tekevät yhteistyötä.','Ensimmäinen yhteinen päätös: kumpikaan ei kerro siitä kotona.'],
['”Miksi sinulla on kaksi peräkärryä?”','”Toinen on lainassa.” ”Kenellä?” ”Minulla. Se on sinun.”']];
// ---------- sovellus ----------
const G=g.GAME,U=g.UI,Q=g.PHN;if(!Q)return;const{ic}=U,{K,N,PU,scr,bar}=Q,SND=g.SND;let os=null;
const kaikki=()=>O.os.slice(0,5).flatMap(([k])=>O[k].map(v=>[k,v])),pvn=()=>Math.floor((G.now()-new Date(G.now()).getTimezoneOffset()*6e4)/864e5);
const pva=()=>{const L=kaikki();return L[(pvn()*37)%L.length]},vit=()=>O.vitsit[pvn()%O.vitsit.length],san=()=>O.uudet[(pvn()*7)%O.uudet.length];
const kort=(v,k)=>`<div class="lkj">${v[2]?`<img src="img/kuvat/u_${v[2]}.webp" alt="" loading="lazy">`:''}<div><b>${v[0]}</b>${v[1]?`<p>${v[1]}</p>`:''}</div></div>`;
const nay=()=>{Q.app='lk';if(os){const o=O.os.find(q=>q[0]===os);return scr('app lke',()=>bar(o[1],'#8a5a12','lkb')+`<div class="psc">${O[os].map(v=>kort(v)).join('')}</div>`)}
 const h=Q.H(),d=G.day(),p=pva();if(h.lkd!==d){h.lkd=d;const r=G.give({k:2});setTimeout(()=>Q.pay(r,'Päivän lakeus'),500)}
 scr('app lke',()=>bar('Lakeus','#8a5a12')+`<div class="psc"><h4>Päivän lakeus</h4>${kort(p[1])}<h4>Päivän vitsi</h4>${kort(vit())}<h4>Päivän mietelause</h4>${kort(san())}<div class="lkh">${O.os.map(o=>`<button data-ph="lko:${o[0]}">${ic(o[2],34)}<b>${o[1]}</b><small>${O[o[0]].length}</small></button>`).join('')}</div></div>`)};
PU.lk=['Lakeus','sheaf-of-rice','#f3e0b0','local',()=>{os=null;SND.play('open',{v:.5});nay()}];N.lk=()=>Q.H().lkd===G.day()?0:1;
K.lko=k=>{os=k;SND.play('page',{v:.5});nay()};K.lkb=()=>{os=null;SND.play('page',{v:.4});nay()};
// julkisuudesta tuttuja hahmoja naamioituina: nimet ja puheet ovat pelin omia
if(g.SAT)g.SAT.meet.push(
['aallokko',2,['Piirsin tämän viivan vapaalla kädellä.','Kysyttiin, miksi se aaltoilee. Kahvi oli kuumaa.'],[['Saako siitä talon?','Saa. Ja maljakon, jos mittakaava pettää.',{k:9}],['Suora olisi halvempi','Halpa kestää viikon. Aalto kestää sukupolvia.',{m:4}]]],
['aallokko',2,['Tämän kylän taloissa on yksi yhteinen asia.','Jokaisen katto ajattelee jotain.'],[['Mitä katto ajattelee?','Että räystäs saisi olla pidempi.',{k:8}],['Vuotaako se?','Sitä ajattelua kutsutaan luovuudeksi.',{k:8}]]],
['nelikulma',2,['Maalasin tänään lakeuden.','Siinä on taivasta kolme neljäsosaa. Loppu on hiljaisuutta.'],[['Mihin laitoit talon?','Vasempaan laitaan. Se sai jäädä yksin, niin kuin halusi.',{k:9}],['Ostan sen!','Hyvä. Se tarvitsee seinän, jolla ei ole kelloa.',{b:[2,150]}]]],
['keskinen',6,['Mietin tässä, mitä kaupasta puuttuu.','Hylly loppui, joten tehdään uusi talo hyllylle.'],[['Onko se liian iso?','Ei ole sellaista sanaa. Tarkistin, myytiin loppuun.',{m:5}],['Ämpäri, kiitos','Siinä. Jono alkaa Töysästä.',{k:10}]]],
['tangoset',7,['Tangossa on kolme asiaa: katse, askel ja kaipaus.','Neljäs on parkkipaikka, se kannattaa varata ajoissa.'],[['Opeta askel','Hidas, hidas, nopea, nopea. Kaipaus tulee itsestään.',{b:[2,150]}],['Laula jotain','Laulan. Naapurin koirakin itki.',{k:9}]]],
['toppays',7,['Meillä on idea. Siinä on ostoskärry, mäki ja vakuutus.','Vakuutus sanoi jo ei.'],[['Kuka menee ensin?','Se, joka kysyy.',{k:10}],['Kypärä päähän','Hyvä huomio. Laitetaan kärryllekin.',{m:4}]]],
['isotalo',-1,['Moon Ison talon Anttoni. Musta on tehty laulu.','Kaikki muistaa kaks ensimmäistä säkeistöä ja sitten hyräälöö.'],[['Mitä teet nykyään?','Järjestyksenvalvojana häissä. Tiedän, mitä kattella.',{k:9}],['Missä puukko?','Leipälaukussa. Se on nykyään juustoa varten.',{k:9}]]],
['tahko',2,['Pesäpallon sääntö mahtuu yhteen lauseeseen.','Lause on 74 sivua pitkä.'],[['Mikä on tärkein sääntö?','Tuomari on väärässä, mutta hän päättää.',{b:[2,150]}],['Kumpi voittaa, Alajärvi vai Vimpeli?','Järviseutu. Lähden nyt nopeasti.',{k:10}]]],
['filosofi',2,['Istuin eilen laiturilla ja mietin, onko järvi olemassa, jos kukaan ei katso.','Putosin. On se.'],[['Mitä opit?','Että todiste voi olla märkä.',{k:9}],['Entä jos se olikin vain mielikuva?','Sitten myös sukat ovat mielikuvia. Kylmiä sellaisia.',{k:9}]]],
['komiak',2,['Meidän uusi kappale tarttuu.','Lääkäri sanoi, että siihen auttaa vain toinen kappale.'],[['Lulula-mitä?','Juuri niin! Osaat jo kertosäkeen.',{b:[2,150]}],['Hiljempaa, mummo nukkuu','Mummo on kuorossa.',{k:9}]]],
['kuulas',6,['Kerään kansanlauluja. Mitä teillä lauletaan?','Eilinen talo lauloi mikron ääntä kahdessa stemmassa.'],[['Laulan saunassa','Kirjoitan nuotteihin: löylyä, forte.',{k:9}],['Meillä hyräillään mainoksia','Siitä tulee sinfonia. Surullinen, mutta lyhyt.',{m:4}]]]);
// osa vinkeistä latausruudulle
if(g.SAT)g.SAT.tip.push(...O.uudet.map(v=>v[0]),...O.vanhat.filter(v=>v[0].length+v[1].length<100).map(v=>v[0]+' '+v[1]),...O.tavat.filter(v=>v[1].length<108).map(v=>v[1]));
})(globalThis);
