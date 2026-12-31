// Opas: Munkki-Maija kulmassa. Ei peitä karttaa, ei pysäytä peliä, väistää kohdetta ja lähtee, kun pelaaja pärjää
(function(g){
const G=g.GAME,U=g.UI,SND=g.SND,MAP=g.MAP,D=g.DATA,$=s=>document.querySelector(s),S=()=>G.S;
const oli={};let el=null,key='',n=0,tx='',ix=0,tm=0,pi=0,alku=0;const calm=()=>S().set.fx===0,mk=()=>S().biz.munkki,tyh=()=>{const b=mk();return b&&b.n&&G.rah(D.bi.munkki)<G.cost(D.bi.munkki,1)};
// [tunnus, ehto, asento, repliikki, minne osoittaa]
const O=[
['moi',()=>S().quest===0&&!S().tut,'wave','Päivää! Olen Munkki-Maija. Tästä kylästä tehdään Suomen pääkaupunki.'],
['kar',()=>S().quest===0&&!G.questOk()&&!(U.sel&&U.sel.id==='munkki'),'point','Aloitetaan munkeista. Napauta kärryä.'],
['pai0',()=>S().quest===0&&!G.questOk()&&tyh()&&mk().n<2&&!oli.odo&&!mk().run,'point','Paistetaan munkkeja! Napauta Aloita. Yksi napautus riittää.'],
['odo',()=>S().quest===0&&!G.questOk()&&tyh()&&mk().n<2&&mk().run&&!oli.ryt,'think','Mittari täyttyy itsekseen. Kun se on täynnä, raha on sinun.'],
['ryt',()=>S().quest===0&&!G.questOk()&&mk()?.n,'talk','Näin se käy: paista, osta taso, paista lisää. Viidestä tasosta saat palkkion.'],
['ost',()=>S().quest===0&&!G.questOk(),'talk','Osta viisi tasoa vihreästä napista. Kyllä se rasva siitä lämpenee.'],
['kuit',()=>S().quest<3&&G.questOk(),'cheer','Hyvä! Hae palkkio yläreunan tehtävästä.'],
['pal',()=>S().quest===1,'hips','Palkkaa minut, niin kärry pyörii itsestään. Olen halpa ja kovaääninen.'],
['sali',()=>S().quest===2,'point','Raha tulee nyt itsestään. Avaa seuraavaksi sali tuosta vierestä.'],
['pai',()=>S().quest===3,'think','Päivitys nostaa tuloja kerralla. Löydät ne Yrityksistä.'],
['kor',()=>S().quest>3&&G.quest()?.go==='kortit'&&G.ilo().k>0,'cheer','Uusi taso! Oikealla odottaa kortteja. Valitse niistä yksi.'],
['han',()=>G.quest()?.go==='proj','talk','Suurhanke avaa seuraavan kylän. Se rakentuu itsestään, kun rahat ja tasot riittävät.'],
['nap',()=>G.quest()?.m==='pops','point','Kartalla liikkuu kaikenlaista. Napauta kiinni!'],
['huh',()=>G.quest()?.go==='huhu','think','Kylällä puhutaan. Kaikki siitä ei ole totta.'],
['hei',()=>S().quest>=9,'wave','Pärjäät jo ilman minua. Huutele, jos munkit loppuvat.']];
const make=()=>{el=document.createElement('div');el.id='opas';el.innerHTML='<button class="oph" aria-label="Maijan neuvo"><span class="opk"></span></button><button class="opt"><b>Maija</b><span></span></button>';$('#app').append(el);el.querySelector('.oph').onclick=()=>{if(el.classList.contains('pie')){el.classList.remove('pie');n=0;SND.play('pop',{v:.5});hyppy()}else seur()};el.querySelector('.opt').onclick=seur};
const seur=()=>{if(ix<tx.length){ix=tx.length;kirj();return}if(key==='moi'){S().tut=1;U.save();return}if(key==='hei')return pois();el.classList.add('pie');SND.play('tab',{v:.4})};
const hyppy=()=>{const h=el.querySelector('.opk');if(calm()||!h.animate)return;h.animate([{transform:'translateY(0) scale(1,1)'},{transform:'translateY(3px) scale(1.07,.9)',offset:.18},{transform:'translateY(-22px) scale(.95,1.08)',offset:.5},{transform:'translateY(0) scale(1.06,.93)',offset:.8},{transform:'translateY(0) scale(1,1)'}],{duration:460,easing:'ease-out'})};
const asento=p=>{const k=el.querySelector('.opk');k.dataset.p=p;k.innerHTML=g.AVA.full('maija',p,'')};
const kirj=()=>{el.querySelector('.opt span').innerHTML=tx.slice(0,ix)+`<i>${tx.slice(ix)}</i>`};
const pois=()=>{if(!el)return;const e=el;el=null;key='';S().opas=1;e.classList.add('ulos');SND.play('whoosh2',{v:.35});setTimeout(()=>e.remove(),600)};
const puhu=o=>{key=o[0];oli[key]=1;tx=o[3];ix=0;n=0;pi=0;el.classList.remove('pie');asento(o[2]);hyppy();kirj()};
// paikka: alhaalla vasemmalla, kortin yläpuolella. Jos osoitettava kohde jää alle, siirrytään ylös
const paik=()=>{const app=$('#app'),H=app.clientHeight,dk=$('#dock'),nv=$('#nav').offsetHeight,dh=dk&&dk.classList.contains('on')?dk.offsetHeight+12:0;let b=nv+dh+6;const w=el.offsetWidth,h=el.offsetHeight||110,hd=$('#hand');let y=H-b-h;const ha=hd&&hd.style.display!=='none'?[parseFloat(hd.style.left),parseFloat(hd.style.top)]:null;if(ha&&ha[0]<w+30&&ha[1]>y-26&&ha[1]<y+h+14)y=Math.max($('#hud').offsetHeight+$('#quest').offsetHeight+20,ha[1]-h-92);el.style.transform=`translateY(${Math.round(y)}px)`};
const tick=()=>{if(!U.started||!S()||S().opas||S().quest>10){if(el)pois();return}const pii=U.tab||U.moOpen()||U.stOn&&U.stOn()||U.phOn&&U.phOn()||U.adOn&&U.adOn()||U.trav||$('#mini').classList.contains('on');if(!el){if(pii)return;if(!alku)alku=Date.now();if(Date.now()-alku<500)return;make();SND.play('pop2',{v:.6})}
 el.classList.toggle('piil',!!pii);if(pii)return;const o=O.find(o=>o[1]());if(!o){el.classList.add('piil');return}if(o[0]!==key)puhu(o);if(ix<tx.length){ix=Math.min(tx.length,ix+3);kirj();if(ix%6<3)SND.blip&&SND.blip(300+Math.random()*60,.035)}else{n++;if(key==='moi'&&n>42){S().tut=1;U.save()}else if(key==='hei'&&n>75)pois();else if(n>120&&!el.classList.contains('pie'))el.classList.add('pie')}
 if(++pi%46===0&&!el.classList.contains('pie')&&ix>=tx.length&&n<70)hyppy();paik()};
setInterval(()=>{try{tick()}catch(e){console.warn(e)}},90);
})(globalThis);
