// ChatKPT:n osat testejä varten: lähdetiedostot, tai repossa niistä tehdyt niput k1–k4 (näkymä jää pois, koska se tarvitsee selaimen)
const J=__dirname+'/../js/kpt/',fs=require('fs');
module.exports=L=>{if(fs.existsSync(J+'aivot.js'))for(const f of L)require(J+f+'.js');else for(const k of['k1','k2','k3','k4'])try{require(J+k+'.js')}catch(e){if(!globalThis.KPTB)throw e}};
