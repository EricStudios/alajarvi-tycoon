// Kysyy samat asiat tyhjässä keskustelussa ja eri aiheiden jälkeen. Uusi kysymys ei saa sekoittua edelliseen aiheeseen.
// Erot, joissa on pronomini (se, hän, he) tai muistettu sääpaikka, ovat oikein. node tools/testaa_konteksti.js [osa] [osia]
process.env.TZ='Europe/Helsinki'; // kellokysymykset olettavat Suomen ajan
require('./lataa_kpt.js')(['sanat','kielioppi','paattely','keskustelut','tieto1','tieto2','tieto3','tieto4','tieto5','tieto6','en','taidot','arki','netti','tietopankki','tietaja','python','luova','aivot']);const B=globalThis.KPTB;globalThis.KPTV=1;
// pelin tilalla on tekaistu ympäristö, kello seisoo 1.1.2027 klo 12.30
let M={};const nollaa=()=>{M={l:[],n:0,op:{},loy:{},j:{}};B.nollaa()};nollaa();const Y={kp:()=>M,pvm:()=>new Date(2027,0,1,12),now:()=>+new Date(2027,0,1,12,30),HYV:Array.from({length:9},(_,i)=>['h'+i,()=>['(vinkki '+i+')','go:x']]),aani(){},loysi(){},auki:()=>true,dayInfo:()=>[['Uudenvuodenpäivä','l']],isLippu:()=>false,aurinko:()=>({a:+new Date(2027,0,1,10,5),l:+new Date(2027,0,1,14,45)}),saa:e=>e?'snowing':'lumisadetta',oikea:()=>0,nimi:()=>'',peli:x=>'(peli '+x+')',arvoitus(){}};
const t00=Date.now();let pisin=0,ed=t00;for(const _ of B.lataa(Y)){const n=Date.now();pisin=Math.max(pisin,n-ed);ed=n}console.log('lataus',Date.now()-t00,'ms, pisin pala',pisin,'ms',JSON.stringify(B.n()));
const fs=require('fs');const T=__dirname+'/tieto/';
const L=[...new Set((fs.readFileSync(T+'testit.txt','utf8')+'\n'+fs.readFileSync(T+'arki.txt','utf8')).split('\n').filter(x=>x&&!/^#/.test(x)).map(x=>x.split(' | ')[0].split(' > ')[0].trim()))].filter(q=>q.split(' ').length>1&&!/^(entä|ja|no|and|what about|how about)\b/i.test(q));
const osa=+process.argv[2]||0,N=+process.argv[3]||1;
const tyh=()=>{for(const k of Object.keys(M))if(!['l','n','op','loy','j'].includes(k))delete M[k];M.l=[];M.n++;if(B.nollaa)B.nollaa()};
const sano=q=>{M.n++;const r=B.ajattele(q);M.od=r.od||null;return r},tunnus=r=>(r.netti?r.netti.ty+':'+(r.netti.q||r.netti.a||''):r.src==='kys'||r.src==='haku'?'kys:'+(r.q??''):r.src||'-');
const KON={wiki:()=>{sano('mikä on marimekko');B.nettiKirjaa({t:'Marimekko on yritys.',wi:{q:'Marimekko',i:0,kl:'fi'}},'mikä on marimekko',{ty:'wiki'})},henkilo:()=>sano('kuka on sauli niinistö'),maa:()=>sano('kerro ruotsista'),lasku:()=>sano('paljonko on 5 x 5'),saa:()=>{sano('alajärven sää');M.sv={q:'Alajärvi',m:'nyt',n:M.n}},juna:()=>{M.jn={a:'seinäjoki',b:'helsinki',n:M.n};M.rh={a:'USD',b:'EUR',l:100,n:M.n};M.ety='netti';M.ekt='100 dollaria euroina';M.evt='100 dollaria on 92 euroa.'}};
let n=0,v=0;L.filter((_,i)=>i%N===osa).forEach(q=>{tyh();const a=tunnus(sano(q));for(const k in KON){tyh();KON[k]();const b=tunnus(sano(q));n++;if(a!==b){v++;console.log(k.padEnd(8),q.slice(0,90),'|',a,'→',b)}}});console.log('kysymyksiä',n,'eroja',v)
