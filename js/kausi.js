// Oikea vuodenaika: kartat, puut, katot, järvet ja päivän pituus seuraavat puhelimen päivää. Pelaaja voi valita kauden myös itse
(function(g){
const G=g.GAME,K=G.KA={t:['Talvi','snowflake','Lumi satoi. Järvet jäätyivät ja autot eivät lähteneet.'],k:['Kevät','tulip','Lumi suli. Alta löytyi hanskoja, pullanpala ja yksi lapio.'],s:['Kesä','sun','Yö jäi pois. Niin jäi naapurin uni, kun nurmikkoa leikataan kello 23.'],h:['Syksy','maple-leaf','Ruska tuli, ja hirvikahvit alkavat kuudelta.']},J='tksh';
// Järviseudun vuosi: lunta marraskuun puolivälistä maaliskuun loppuun, kesä kesäkuun alusta elokuun loppuun
const oik=d=>{const n=(d.getMonth()+1)*100+d.getDate();return n>=1115||n<401?'t':n<601?'k':n<901?'s':'h'};G.kausiOik=()=>oik(new Date(G.now()));
G.kausi=()=>{const v=G.S&&G.S.set&&G.S.set.vk;return v&&K[v]?v:G.kausiOik()};G.kUrl=id=>id+'-'+G.kausi();
// päivän pituus: keskikesällä ei tule kunnolla pimeää, jouluna on hämärää jo iltapäivällä
G.valo=()=>({t:-.12,k:.18,s:.5,h:.05})[G.kausi()];
const css=()=>document.documentElement.style.setProperty('--wm',`url(${new URL(`img/maps/${G.kUrl('maailma')}.webp`,location.href)})`);
let nyt=null;const vaihda=()=>{const k=G.kausi();if(k===nyt)return false;const eka=nyt===null;nyt=k;css();if(!eka){g.SCN.nollaa();g.ART.tyhja();g.MAP.kausi()}return true};G.kausiNyt=()=>nyt||G.kausi();
// kauden vaihtuminen näkyy pelaajalle kerran: kartta vaihtuu ja siitä saa pienen lahjan
G.kausiUusi=()=>{const x=G.S.x,o=G.kausiOik();vaihda();if(!x.ka){x.ka=o;return null}if(x.ka===o)return null;x.ka=o;const r=G.give({k:30,m:4,pk:1});return{k:o,r}};G.kausiVaihda=vaihda;
if(g.document){const e=setInterval(()=>{if(G.S&&g.UI&&g.UI.started){clearInterval(e);vaihda();css()}},700)}
if(g.document)setInterval(()=>{if(G.S&&g.UI&&g.UI.started)vaihda()},3e4);
})(globalThis);
