// Seudun maamerkit itse piirrettyinä: värikuva, viivapiirros kortin selkään ja varjokuva taustalle
(function(g){
const D=g.DATA,K='#1f2a33',W='#f7f4ea',G='#5b8f4c',S='#8d9aa3',Y='#f6d98a',R='#b5412f',V='#2f6fa8',P='#d9b382';
const p=(d,f='none',w=2.4)=>`<path d="${d}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`,r=(x,y,w,h,f,s=2.4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`,c=(x,y,q,f,s=2.4)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`,rr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const kuusi=(x,y,h=26)=>p(`M${x} ${y-h}l${h*.2} ${h*.36}h-${h*.08}l${h*.17} ${h*.32}h-${h*.09}l${h*.14} ${h*.26}h-${h*.68}l${h*.14}-${h*.26}h-${h*.09}l${h*.17}-${h*.32}h-${h*.08}z`,'#3f7a4a',2)+r(x-1.500,y-1,3,4,'#6b4a2f',0),ikk=(x,y,w,h,f='#2f4a5c')=>r(x,y,w,h,f,1.4),kaari=(x,y,w,h,f='#2f4a5c')=>p(`M${x} ${y+h}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`,f,1.4);
// kaikki kuvat 120×90, maanpinta y=84
const T={
kirkko:['Alajärven kirkko','C. L. Engel piirsi, kylä rakensi. Valmistui 1836.',()=>
 p('M8 84V56l14-9 14 9v28z','#f1dc9c')+p('M112 84V56l-14-9-14 9v28z','#f1dc9c')+p('M5 58l17-12 17 12z','#5a6670')+p('M115 58L98 46 81 58z','#5a6670')
 +p('M34 84V50h52v34z','#f7e6ae')+p('M29 52l31-15 31 15z','#5a6670')+r(43,30,34,12,'#f7e6ae')+rr(4,i=>ikk(47+i*7.4,33,3.600,6))+p('M39 31c1-15 11-21 21-21s20 6 21 21z','#6d7a84')+r(55,3.500,10,8,W,2)+p('M53 4l7-5 7 5z','#5a6670',1.8)+p('M60-1v-7M57-5h6','none',2)
 +kaari(54,62,12,22,'#7a4a2c')+p('M50 60h20','none',2)+kaari(41,58,7,13)+kaari(72,58,7,13)+kaari(18.500,60,7,13)+kaari(94.500,60,7,13)],
kaupungintalo:['Kaupungintalo','Alvar Aalto piirsi tämänkin. Kalusteet kuuluvat samaan sarjaan.',()=>
 p('M4 84V62h34v22z',W)+p('M34 84V44l40-12v52z','#fffdf5')+p('M74 84V54h42v30z',W)+p('M31 45l45-14v5L31 50z','#4b5a63',1.8)+p('M72 54h46v-4H72z','#4b5a63',1.8)+p('M2 62h36v-4H2z','#4b5a63',1.8)
 +rr(7,i=>r(39+i*4.700,58-i*1.300,2.200,18+i*1.300,'#2f4a5c',0))+rr(5,i=>ikk(79+i*7,60,5,7))+ikk(79,72,33,5)+rr(4,i=>ikk(8+i*7,67,5,7))+p('M50 84v-3h20v3z',S,1.6)+p('M108 50V22','none',2.2)+p('M108 23h13v9h-13z','#fff',1.6)+p('M108 27.500h13M112.500 23v9','none',0)+`<path d="M108 27.500h13M112.800 23v9" stroke="#2b62ad" stroke-width="2.600"/>`],
vainola:['Villa Väinölä','Alvar Aalto suunnitteli talon Väinö-veljelleen.',()=>
 kuusi(12,84,40)+kuusi(109,84,34)+p('M26 84V46h68v38z','#f3d58f')+p('M20 47l14-16h52l14 16z','#a5442f')+r(66,20,8,13,'#b86a4a',2)+p('M46 84V44h28v40z',W)+p('M42 45l18-13 18 13z',W)+c(60,39,2.800,'#2f4a5c',1.4)+rr(4,i=>r(47.500+i*7.600,48,2.600,36,'#e5dfcc',1))+kaari(56.500,66,7.500,18,'#6b4226')+ikk(30,52,9,11)+ikk(81,52,9,11)+ikk(30,69,9,11)+ikk(81,69,9,11)],
pyhavuori:['Pyhävuori','Kraatterin reunaa. Sisällä luolia, päällä hiihtohissi.',()=>
 p('M2 84C18 72 30 34 50 26c10-4 18 4 26 16 9 14 22 32 42 42z','#5f8a57')+p('M46 28c10-6 19 2 25 12-6 4-9 0-13 5s-8-2-12 1-6-3-10-1c3-7 6-14 10-17z','#fff',2)+p('M52 46c6 12 2 22 12 38h22C76 70 68 56 64 43z','#eef6fa',2)+p('M20 84c0-13 5-20 12-20s13 7 13 20z','#3a332f')+p('M25 84c0-8 3-13 7-13s8 5 8 13z','#17120f',0)
 +p('M84 84l-1-27M66 48l-1-16M64 33l42 44','none',2)+rr(3,i=>r(74+i*10,46+i*10.500,6,6,R,1.6))+kuusi(98,82,20)+kuusi(108,85,17)+kuusi(12,85,16)],
saarikentta:['Vimpelin Saarikenttä','Pesäpalloa saaressa. Joki pitää osan palloista.',()=>
 p('M2 62c0-16 28-26 58-26s58 10 58 26-28 24-58 24S2 78 2 62z','#5aa7c9')+p('M14 61c0-11 22-18 46-18s46 7 46 18-22 17-46 17-46-6-46-17z','#6da455')+p('M60 74L30 56c8-6 18-9 30-9s22 3 30 9z',P,2)+p('M60 74L46 58h28z','none',1.8)+c(60,73,3,'#fff',1.6)+c(46,58,2,'#fff',1.2)+c(74,58,2,'#fff',1.2)
 +p('M20 42V26h36v14z','#c8402f')+p('M16 27l42-6v5l-42 6z','#39464f',1.8)+rr(8,i=>c(24+i*4.200,34-i*.3,1.700,['#ffe08a','#fff','#8fc1e8'][i%3],.8))+c(88,18,8,'#fff')+`<path d="M83 13c3 3 3 7 0 10M93 13c-3 3-3 7 0 10" stroke="#d2382e" stroke-width="1.800" fill="none"/>`+p('M104 34c-4-5-7-8-10-11','none',1.6)],
kenka:['Tuurin OnnenKenkä','Kullanvärinen ja iso. Pystytetty vuonna 2000.',()=>
 p('M40 84V72h40v12z',S)+p('M47 73V64h26v9z','#b8c2c8')+p('M60 66C40 66 30 50 30 34c0-12 4-22 9-28l12 6c-5 6-8 13-8 21 0 11 7 20 17 20s17-9 17-20c0-8-3-15-8-21l12-6c5 6 9 16 9 28 0 16-10 32-30 32z','#f3bb1c',2.8)+p('M36 5l17 8M84 5l-17 8','none',2.6)
 +[[37,22],[36.500,36],[42,50],[53,58.500],[67,58.500],[78,50],[83.500,36],[83,22]].map(q=>c(q[0],q[1],2,'#8a5a00',0)).join('')+p('M34 30c0-6 1-11 3-15','none',0)+`<path d="M34.500 31c0-5 .8-9 2.400-13" stroke="#fff3bf" stroke-width="2.400" fill="none"/>`+p('M100 84V60M100 62l12 3-12 4z',R,2)+p('M18 84V64M18 66L6 69l12 3z',V,2)],
risti:['Lakeuden Risti','Alvar Aallon kirkko. Torni on 65 metriä.',()=>
 p('M50 84V60l54-9v33z',W)+p('M48 61l58-10v5L48 66z','#4b5a63',1.8)+rr(6,i=>r(60+i*7,66-i*1.100,3,14+i*1.100,'#2f4a5c',0))+p('M22 84V-2h16v86z','#fffdf5')+p('M14 26V6h8v20zM38 26V6h8v20z',W)+p('M27 84V-2M33 84V-2','none',1.4)+p('M18 6v20M42 6v20','none',1.2)+kuusi(112,84,20)],
torni:['Suokonmäen näkötorni','132 askelmaa, ja maisema palkitsee.',()=>
 p('M46 84L52 26h16l6 58z','none',2.8)+rr(4,i=>{const y=72-i*12,a=46+(84-y)*.104,b=74-(84-y)*.104;return p(`M${a} ${y}H${b}M${a} ${y}L${b-1.200} ${y-12}M${b} ${y}L${a+1.200} ${y-12}`,'none',1.8)})+r(44,12,32,15,'#a4633a')+ikk(47,15,7.500,8,'#bfe3f2')+ikk(56.300,15,7.500,8,'#bfe3f2')+ikk(65.500,15,7.500,8,'#bfe3f2')+p('M40 13L60 1l20 12z','#5a3a24')+kuusi(26,84,32)+kuusi(94,84,36)+kuusi(12,85,22)+kuusi(108,85,24)],
lava:['Paalijärven tanssilava','Lattia on kiillotettu askelilla.',()=>
 p('M14 84V58h92v26z','#e8c48b')+p('M6 60L30 36h60l24 24z','#b5412f')+p('M44 37l16-14 16 14z','#b5412f')+r(56,16,8,9,W,2)+rr(6,i=>kaari(19+i*14.500,64,9,16,'#6b2a1f'))+rr(9,i=>c(14+i*11.500,62+Math.sin(i*1.3)*1.500,1.900,['#f7bd16','#fff','#5aa7c9'][i%3],.8))+p('M10 84h100','none',2.8)],
sali:['Saukonkylän sali','Täällä kokoonnutaan, kun on asiaa.',()=>
 kuusi(10,84,30)+kuusi(111,84,34)+p('M20 84V50l40-24 40 24v34z','#eac06a')+p('M14 52l46-28 46 28-3 5-43-26-43 26z','#5a6670')+c(60,45,6,W)+p('M60 40l1.500 3.300 3.500.4-2.600 2.400.7 3.500-3.100-1.800-3.100 1.800.7-3.500-2.600-2.400 3.500-.4z','#f3bb1c',0)+r(48,62,24,22,'#7a4a2c')+p('M60 62v22','none',1.8)+ikk(27,60,13,13)+ikk(80,60,13,13)],
navetta:['Kurejoen pellot','Lehmä tietää säästä enemmän kuin ennuste.',()=>
 p('M8 84V54l8-14 18-9 18 9 8 14v30z',R)+p('M4 55l9-16 21-11 21 11 9 16-5 1-8-14-17-8-17 8-8 14z','#39464f',2)+r(26,62,16,22,W,2)+p('M26 62l16 22M42 62L26 84','none',1.6)+r(30,45,8,8,W,1.6)
 +p('M72 84V34c0-8 16-8 16 0v50z','#c3ccd1')+p('M72 44h16M72 56h16M72 68h16','none',1.4)+p('M84 70h22l5-5 6 2-1 6-6 1v10h-4v-7H94v7h-4v-8z',W,2)+p('M94 70h8c0 5-8 6-8 0z',K,0)],
kukko:['Kivijärven kukko','Herättää mökkiläiset, halusivat tai eivät.',()=>
 p('M60 84V62','none',3.4)+p('M36 72h48M36 72l5-3M36 72l5 3M84 72l-5-3M84 72l-5 3','none',2.4)+p('M30 32c-8-10-4-22 6-24-1 5 1 8 4 10-2-6 2-12 8-13 0 8 4 17 13 20 8 2 13-3 14-11 1-7 6-11 12-10 5 1 8 4 8 8l6 4-7 3c0 14-5 40-30 43C40 65 28 50 30 32z','#f7f1e2')+p('M30 32c-8-10-4-22 6-24-1 5 1 8 4 10-2-6 2-12 8-13 0 8 4 17 13 20-6 12-20 16-31 7z','#1f7f86',2.2)+p('M77 5c1-6 5-7 6-3 2-5 6-4 6 0 3-2 6 0 4 5-5-3-11-4-16-2z','#c8402f',1.8)+p('M89 16c4 2 5 7 1 9-3-1-4-5-1-9z','#c8402f',1.6)+c(86,10,1.600,K,0)+p('M44 38c6 10 20 11 26 0-2 12-20 18-26 0z','#d9a53a',2)],
};
const M={},U={};const kuva=(id,f)=>M[id]||(M[id]=T[id][2]()),svg=(s,c='')=>`<svg class="${c}" viewBox="-2 -10 124 97" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
// värikuva
const k=g.MAAM={T,k:(id,c='')=>svg(kuva(id),c),
// varjokuva yhdellä värillä: täytöt ja viivat samaa sävyä
v:(id,vari,c='',ikk)=>{let s=kuva(id);if(ikk)s=s.replace(/fill="#2f4a5c"/g,'fill="@"');s=s.replace(/(fill|stroke)="#[0-9a-fA-F]+"/g,`$1="${vari}"`);return svg(ikk?s.replace(/"@"/g,`"${ikk}"`):s,c)},
// viivapiirros: täytöt pohjavärillä, viivat vaaleina
l:(id,poh,vari,c='')=>svg(kuva(id).replace(/fill="#[0-9a-fA-F]+"/g,`fill="${poh}"`).replace(/stroke="#[0-9a-fA-F]+"/g,`stroke="${vari}"`),c),
// sama taustakuvaksi: selain piirtää sen kerran eikä sivulle tule satoja viivoja
url:(t,id,a,b)=>{const n=[t,id,a,b].join();return U[n]||(U[n]=`url("data:image/svg+xml,${encodeURIComponent(k[t](id,a,b).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')).replace(/'/g,'%27')}")`)},
// jokaisen kylän oma merkki
kyla:['sali','navetta','kirkko','lava','torni','kukko','kenka','risti'],r:i=>k.kyla[i]||'kirkko',
sivu:['kirkko','kaupungintalo','vainola','pyhavuori','saarikentta','kenka']};
D.album.push({id:'maamerkit',n:'Maamerkit',items:k.sivu.map(i=>({id:i,n:T[i][0],mm:i}))});
})(globalThis);
