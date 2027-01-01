// Kylän oma kassa Yritykset-sivulla. Yrityksiä kehitetään vain siinä kylässä, jossa ollaan. Palkata ja kouluttaa voi kaikkialta
(function(g){
const D=g.DATA,G=g.GAME,U=g.UI,{A,V,ic}=U,SND=g.SND,MAP=g.MAP,F=G.fmt,S=()=>G.S;
const IL=['Saukonkylään','Kurejoelle','keskustaan','Hoiskoon','Lehtimäelle','Kivijärvelle','Alavudelle','Seinäjoelle'],GE=['Saukonkylän','Kurejoen','Keskustan','Hoiskon','Lehtimäen','Kivijärven','Alavuden','Seinäjoen'];
const muu=U.muuKy=r=>S().reg>1&&r!==S().cur;U.ILL=IL;
// kassarivi: minkä kylän raha, paljonko sitä on nyt ja ollaanko siellä
U.kasRivi=r=>S().reg<2?'':`<div class="kyr ${muu(r.i)?'':'nyt'}" style="--kc:${r.c}">${U.kol(r.i,38)}<span class="g"><small>${GE[r.i]} kassa</small><b>${V(()=>F(S().kas[r.i])+' €')}</b><small class="kyt">${V(()=>'+'+F(G.M().inc[r.i])+' €/s')}</small></span>${muu(r.i)?`<button class="b s bl" data-a="etaM:${r.i}"><span>Mene tänne</span></button>`:`<em>${ic('round-pushpin',20)}Olet täällä</em>`}</div>`;
// toisen kylän nappi on harmaa. Painallus kertoo, minne pitää mennä, ja toinen painallus vie sinne
let ek='',et=0,eT=0;U.etaK=()=>ek+S().cur;
U.etaNap=(t,z,sis,c='')=>ek===t+z.id?`<button class="b bl etn ${c}" data-a="etaG:${z.id}"><span>Mene ensin<small>${IL[z.r]}</small></span></button>`:`<button class="b off etn ${c}" data-a="eta:${t}:${z.id}">${sis}</button>`;
A.eta=(t,id)=>{ek=t+id;et=Date.now();clearTimeout(eT);eT=setTimeout(()=>{ek='';if(U.tab==='biz')U.draw()},4500);U.draw()};
A.etaG=id=>{if(Date.now()-et<380)return;ek='';A.go(id)};
A.etaM=async i=>{i=+i;ek='';while(U.moOpen())U.moClose();await U.travel(i);if(S().cur===i)U.open('biz')};
A.etaP=async i=>{i=+i;while(U.moOpen())U.moClose();await U.travel(i);if(S().cur!==i)return;const r=D.reg[i];MAP.focus(r.site.x,r.site.y);A.proj(i)};
A.etaT=async i=>{i=+i;while(U.moOpen())U.moClose();await U.travel(i);if(S().cur===i)A.tahti(i)};
// varmistus: mikään muu reitti ei kehitä toisen kylän paikkaa
for(const k of['buy','up','uud','uudG']){const f=A[k];A[k]=(id,...q)=>{const z=D.bi[id];if(z&&muu(z.r)&&!(k==='uud'&&G.rem(z))){SND.play('no');U.toast('round-pushpin','Mene ensin '+IL[z.r],z.n+' on siellä.');return}return f(id,...q)}}
const st=document.createElement('style');st.textContent=`.kyr{display:flex;align-items:center;gap:10px;background:#fff;color:#1f2a33;border-radius:8px;border-left:8px solid var(--kc);padding:7px 9px 7px 9px;margin-bottom:9px;min-height:60px}.kyr .g{display:grid;grid-template-columns:auto 1fr;gap:0 9px;align-items:baseline;min-width:0}.kyr small{font:700 13.5px/1.2 Teksti,sans-serif;color:#5d686d}.kyr .g>small:first-child{grid-column:1/-1}.kyr b{font:400 23px/1.15 Kyltti;white-space:nowrap}.kyr .kyt{color:#157a3a;white-space:nowrap}.kyr em{font:400 15px Kyltti;color:#157a3a;display:flex;align-items:center;gap:4px;white-space:nowrap}.kyr .b{flex:none;min-height:44px;padding:0 13px;white-space:nowrap}.tyo1{display:flex;align-items:center;gap:7px;margin:14px 2px 8px;font-size:19px}.tyo1 span{flex:1;line-height:1.34;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tyo1 b{font:400 17px Kyltti;white-space:nowrap}.etn.bl{animation:etnp .28s}@keyframes etnp{0%{transform:scale(.94)}60%{transform:scale(1.03)}}@media(max-width:350px){.kyt{display:none}.kyr .g{display:block}.kyr .g>*{display:block}.kyr .g>.kyt{display:none}.kyr{gap:7px;padding:6px}.kyr b{font-size:20px}.kyr .b{padding:0 9px;font-size:15px}.kyr em{font-size:14px}}`;document.head.append(st);
})(globalThis);
