// Suomen taivutus: sanan kolme päämuotoa (heikko vartalo, vahva vartalo, partitiivi) ja niistä kaikki sijat. Säännöt tässä, poikkeukset tiedostossa sanat.js (tools/make_sanat.py)
(function(g){
const T=g.KTAI={px:null,vx:null};
const taka=w=>{if(/kaveri$/.test(w))return 1;if(/(metri|mies|tie|henki|vesi|meri|veli|mieli|eki|retki|hetki|kivi|veri|niemi|pelti|kieli)$/.test(w))return 0;for(let i=w.length-1;i>=0;i--){if('aou'.includes(w[i]))return 1;if('äöy'.includes(w[i]))return 0}return 0},A=w=>taka(w)?'a':'ä',vok=c=>'aeiouyäö'.includes(c);
// astevaihtelu vahvasta heikkoon ja takaisin
const HE=[['ngk','ngk'],['kk','k'],['pp','p'],['tt','t'],['nk','ng'],['nt','nn'],['mp','mm'],['lt','ll'],['rt','rr'],['t','d'],['p','v']];
const heik=s=>{const m=s.match(/^(.*?)([^aeiouyäö]+)([aeiouyäö])$/);if(!m)return s;const[,a,k,v]=m;if(/(sk|st|tk|hk|sp|ts|ht)$/.test(k)&&!/ht$/.test(k))return s;if(k==='ht')return a+'hd'+v;for(const[x,y]of HE)if(k.endsWith(x)&&(x.length>1||k.length===1||/^[lrnh]$/.test(k[0])))return a+k.slice(0,-x.length)+y+v;if(k==='k'&&a){return/^(u|y)$/.test(v)&&a.endsWith(v)?a+'v'+v:a+v}if(/^[lrh]k$/.test(k))return a+k[0]+(v==='e'||v==='i'?'j':'')+v;return s};
const vahv=s=>{const m=s.match(/^(.*?)([^aeiouyäö]+)([aeiouyäö]+)$/);if(!m)return s;const[,a,k,v]=m;for(const[y,x]of[['ng','nk'],['nn','nt'],['mm','mp'],['ll','lt'],['rr','rt'],['d','t'],['v','p']])if(k.endsWith(y))return a+k.slice(0,-y.length)+x+v;if(/^[lrnm]?[kpt]$/.test(k)&&!/^[lrnm]/.test(k))return a+k+k+v;if(/^[lrnm][kpt]$/.test(k))return a+k+k.at(-1)+v;return s};
// sana -> [heikko vartalo, vahva vartalo, partitiivi]
const pm=w=>{const a=A(w),n=w.length,e=w[n-1];if(T.px){let q=T.px.get(w);if(q)return q;for(let i=2;i<n-3;i++){q=T.px.get(w.slice(i));if(q&&n-i>3&&i>2)return q.map(z=>w.slice(0,i)+z)}}
 if(w.endsWith('nen')){const s=w.slice(0,-3);return[s+'se',s+'se',s+'st'+a]}
 if(/(uus|yys|[aeiou]us|[äeiöy]ys)$/.test(w)&&n>4){const s=w.slice(0,-1);return[s+'de',s+'te',s+'tt'+a]}
 if(/[aeiouyäö]s$/.test(w)){const s=w.slice(0,-1);if(e==='s'&&/[aä]s$/.test(w)){const v=vahv(s);return[v+a,v+a,w+'t'+a]}if(/is$/.test(w)){const v=vahv(s);return[v+'i',v+'i',w+'t'+a]}return[s+'kse',s+'kse',w+'t'+a]}
 if(/(in)$/.test(w)){const s=vahv(w.slice(0,-1)+'e').slice(0,-1);return[s+'me',s+'me',w+'t'+a]}
 if(/(t[oö]n)$/.test(w)){const s=w.slice(0,-3);return[s+'tt'+(a==='a'?'om':'öm')+a,s+'tt'+(a==='a'?'om':'öm')+a,w+'t'+a]}
 if(/ut$|yt$/.test(w)){const s=w.slice(0,-2);return[s+'ee',s+'ee',w+'t'+a]}
 if(!vok(e)){return[w+'i',w+'i',w+'i'+a]}
 if(e==='e'&&!vok(w[n-2])){const s=vahv(w);return[s+'e',s+'e',w+'tt'+a]}
 if(/(oi|ai|äi|ei|ui|yi|aa|ää|oo|öö|uu|yy|ee|ie|uo|yö)$/.test(w))return[w,w,w+(n<=3||/(aa|ää|oo|öö|uu|yy|ee)$/.test(w)?'t'+a:/oi|ei|ai|äi|ui/.test(w.slice(-2))?a:'t'+a)];
 if(/[aeiouyäö][oö]$/.test(w))return[w,w,w+'t'+a];return[heik(w),w,w+a]};
T.pm=pm;
const ill=(v,w)=>{const e=v.at(-1),b=v.at(-2);if(v===w&&/(puu|kuu|pää|maa|suu|luu|jää|sää|hää|syy|työ|tie|yö|tee)$/.test(v)&&!/(paluu|makuu|harmaa)$/.test(v))return v+'h'+e+'n';if(b&&vok(b)&&b===e&&v.length>3)return v+'seen';if(b&&vok(b)&&!/([aeiouyäö][aeiouyäö].*[^aeiouyäö]|[aeiouyäö].*[^aeiouyäö])(ia|iä|ea|eä|io|iö|eo|oa|ua|ue|ie|yä|öä)$/.test(v))return v+'h'+e+'n';return v+e+'n'};
// sijat: gen part iness elat illat adess ablat allat transl ess
T.sija=(w,c)=>{w=String(w).toLowerCase();if(w.includes(' ')){const q=w.split(' ');return q.slice(0,-1).join(' ')+' '+T.sija(q.at(-1),c)}if(w.includes('-')&&w.length>4){const i=w.lastIndexOf('-');return w.slice(0,i+1)+T.sija(w.slice(i+1),c)}const[h,v,p]=pm(w),a=taka(w)?'a':'ä';switch(c){case'gen':return h+'n';case'part':return p;case'iness':return h+'ss'+a;case'elat':return h+'st'+a;case'illat':return ill(v,w);case'adess':return h+'ll'+a;case'ablat':return h+'lt'+a;case'allat':return h+'lle';case'transl':return h+'ksi';case'ess':return v+'n'+a;case'mon':return h+'t'}return w};
T.SIJAT=[['nominatiivi','nom'],['genetiivi','gen'],['partitiivi','part'],['essiivi','ess'],['translatiivi','transl'],['inessiivi','iness'],['elatiivi','elat'],['illatiivi','illat'],['adessiivi','adess'],['ablatiivi','ablat'],['allatiivi','allat']];
T.taka=taka;T.heik=heik;
// poikkeukset: sana, montako kirjainta lopusta pois, ja muodot
T.lue=(n,v)=>{const pu=t=>{const M=new Map();for(const r of t.split(' ')){const m=r.match(/^(\D+)(\d+)(.*)$/);if(!m)continue;const k=m[1].slice(0,m[1].length-m[2]);M.set(m[1],m[3].split(',').map(z=>k+z))}return M};T.px=pu(n);T.vx=pu(v)};
// alkukirjain säilyy isona
T.S=(w,c)=>{const r=T.sija(w,c);return/^[A-ZÅÄÖ]/.test(w)?r[0].toUpperCase()+r.slice(1):r};
// tavutus ja riimi
T.tavut=w=>{const o=[];let s='';const c=[...w.toLowerCase()],V2=new Set('ai ei oi ui yi äi öi au eu iu ou ey iy äy öy ie uo yö aa ee ii oo uu yy ää öö'.split(' '));for(let i=0;i<c.length;i++){const k=c[i],n=c[i+1];if(s&&!vok(k)&&n&&vok(n)&&/[aeiouyäö]/.test(s)){o.push(s);s=k;continue}if(s&&vok(k)&&vok(s.at(-1))&&(!V2.has(s.at(-1)+k)||s.length>1&&vok(s.at(-2)))){o.push(s);s=k;continue}s+=k}if(s)o.push(s);return o};
// verbit: [minä-vartalo, hän-muoto, imperfektin minä-vartalo, 2. partisiippi]
T.verbi=w=>{w=w.toLowerCase();const a=A(w);if(T.vx&&T.vx.get(w))return T.vx.get(w);let m;
 if(m=w.match(/^(.*[aeiouyäö])d[aä]$/)){const s=m[1],i=s.replace(/(ie|uo|yö)$/,q=>({ie:'e',uo:'o',yö:'ö'})[q]).replace(/([aeiouyäö])[iaeouyäö]$/,(q,z)=>/(oi|ui|öi|äi|ai)$/.test(s)?q.slice(0,-1):q[0]===q[1]?z:z);return[s,s,i+'i',s+(taka(w)?'nut':'nyt')]}
 if(m=w.match(/^(.*)(st|ll|nn|rr)[aä]$/)){const c=m[2]==='st'?'s':m[2][0],b=(/^.+[^aeiouyäö]e$/.test(m[1])&&c==='l'?vahv(m[1]):m[1])+c;return[b+'e',b+'ee',b+'i',m[1]+c+c+(taka(w)?'ut':'yt')]}
 if(m=w.match(/^(.*)([aäoöuy])t[aä]$/)){const s=vahv(m[1]+m[2])+(/[aä]/.test(m[2])?'':a);const t=vahv(m[1]+m[2]);return/[aä]/.test(m[2])?[t+a,t+a,t.slice(0,-1)+(/[aä]$/.test(t)?a+'s':'s')+'i',m[1]+m[2]+'nn'+(taka(w)?'ut':'yt')]:[s,s+a,t+'si',m[1]+m[2]+'nn'+(taka(w)?'ut':'yt')]}
 if(m=w.match(/^(.*)it[aä]$/))return[m[1]+'itse',m[1]+'itsee',m[1]+'itsi',m[1]+'inn'+(taka(w)?'ut':'yt')];
 if(m=w.match(/^(.*)[aä]$/)){const s=m[1],h=heik(s),ii=s.replace(/(aa|ää)$/,q=>a+'').replace(/[aäei]$/,'');return[h,s+s.at(-1),heik(s).replace(/[aäei]$/,'')+(/^[^aeiouyäö]*a[aiu]?[^aeiouyäö]+a$/.test(s)?'oi':'i'),s+(taka(w)?'nut':'nyt')]}return null};
T.PER=['minä','sinä','hän','me','te','he'];T.persoona=(w,i)=>{const v=T.verbi(w);if(!v)return null;const a=taka(w)?'a':'ä';return[v[0]+'n',v[0]+'t',v[1],v[0]+'mme',v[0]+'tte',null][i]};
})(globalThis);
