# Alajärvi Tycoon – muistio

Tänne kirjataan, mitä peliin on tehty, missä PR:ssä mikäkin tuli ja mitä ideoita on vielä jonossa.

## Peli lyhyesti
- Suomenkielinen idle tycoon puhelimelle, pelataan pystyasennossa. Tekijä EricStudios.
- Aloitetaan munkkikärrystä Saukonkylässä ja päädytään tekemään Alajärvestä pääkaupunki. 8 kylää, joilla jokaisella oma kassa.
- Toimii selaimessa ilman asennusta. Tallennus on laitteella, siirtokoodilla pelin saa toiselle laitteelle.
- Raha on pelin sisäistä. Oikeaa rahaa, kirjautumista tai seurantaa ei ole.
- Leikkimielinen fanipeli: ei kaupungin, yritysten, koulujen eikä seurojen tekemä.

## PR 1 – testiversio (yhdistetty)
- Uusi ulkoasu, logo, EricStudios-alku, vuodenaikojen kartat, kylien omat kassat ja uusi alku.
- Puhelin sovelluksineen, uutiset, Esson pöytä, kalenteri, pikkupelit, 952 visakysymystä, yli 90 mainosta.
- Käsin käynnistetty mittari maksaa vasta lopussa. 100 kierrosta antaa 5 % bonuksen.
- Kevyempi piirto. Musiikki väistää puhelinta.

## PR 2 – iso radio ja pelaajan palaute (yhdistetty)
Pelaajan palaute testiversiosta, kaikki tehty:
- [x] Harmaa palkki pois alareunasta, peli täyttää näytön
- [x] Peli pysyy pystyssä, vaikka puhelinta kääntää. Ei kääntöruutua, ei liiketunnistinta
- [x] Yläpalkki pienemmäksi, puhelin alapalkkiin
- [x] Muikut selviksi. Joka hinnassa näkyy, paljonko on ja paljonko tarvitaan
- [x] Palkkaus ja muut valikot yksinkertaisemmiksi: työntekijät ja johtajat omilla välilehdillään
- [x] Yrityslista tiiviiksi, taso ja hinta omassa palkissaan sivussa
- [x] Ikkunat sulkeutuvat myös napauttamalla ulkopuolelta
- [x] Paikan voi käynnistää myös tietopalkista ja yrityslistasta
- [x] Rauhallisempi ja palkitsevampi alku: tasokortit, yllätykset, pidemmät mittarit, Maija neuvoo ensimmäiset kierrokset
- [x] Kurejoelle ja radioon noin tasolla 5
- [x] Saukonkylän paikat näkyvissä alusta asti, karttaa voi zoomata ulommas
- [x] Lisää huhunkertojia: fakta vai valhe
- [x] Kohtaamisissa pitää vastata nokkelasti. Omaa paikkaa voi suositella ja saada sinne asiakkaan
- [x] Puhelut puheäänillä: 37 soittajaa, seitsemän erilaista tehtävää, aikarajat
- [x] Ajat yksiköillä: h, min, s
- [x] 21 pitkää soittoääntä ja 22 ilmoitusääntä, uusia avautuu tasoilla
- [x] 14 uutta mainosta, yhteensä 104. Noin 20 minuutin välein tarjous: 1–3 mainosta ja 5–30 min tuotot heti
- [x] Koko peli oikeassa ajassa. Pikakelaus antaa tuotot, mutta ei siirrä kelloa
- [x] Kylätapahtumat harvemmin. Vihjeet People Bookissa, liput myyntiin oikeaan kellonaikaan, minuutti aikaa ostaa
- [x] EricStudios-alku puoli sekuntia pidempi
- [x] Iso radio: 16 kanavaa, 115 kappaletta (5,2 h), 2,5 h puhetta, tietokisa joka tunti vartin yli
- [x] People Book: 80 julkaisua kuvineen päivän mittaan, tarinat, päivän kysely, kaverit, tökkäys ja synttärit
- [x] Repon etusivu kuvineen ja tämä muistio
- [x] Pitkät testit: tuhansia satunnaisia napautuksia kahdeksalla tallennuksella, kaikki mainokset, puhelut, päivämäärät, äänet ja pieni näyttö

Tahti simulaatiossa: taso 5 noin 10 min, Kurejoki noin 38 min, taso 8 noin 75 min. Voitto noin 50–65 päivässä, kun pelaa 20–50 minuuttia päivässä.

## PR 3 – iPhonen ruutu kuntoon (yhdistetty)

- [x] Kartta ei enää veny, kun puhelinta kääntää
- [x] Yläpalkki ei jää käännettynä kameran alle
- [x] Koti-valikosta avattu peli täyttää ruudun alareunaan asti, eikä sivu vierity
- [x] Jos iPhone ei anna koko ruutua, alapalkin napit näkyvät silti kokonaan ja reuna on samaa väriä

## PR 4 – yksi asia kerrallaan (yhdistetty)

- [x] EricStudios-logo tarkalleen keskelle ruutua
- [x] Kartta keskittyy omiin yrityksiin, kun kylään saapuu. Kartta-napin toinen painallus keskittää uudelleen
- [x] Kolikot, konfetit ja äänet kuuluvat vain siihen näkymään, jossa ne syntyvät
- [x] Pelin omat ilmoitukset odottavat, kunnes ollaan kartalla. Monta ilmoitusta tulee yhtenä koosteena
- [x] Ylhäältä tulevat vain puhelimen ilmoitukset, pelin omat tulevat alas
- [x] Isojen ikkunoiden, puheluiden ja viestien välissä on aina tauko
- [x] Ohi menneet ilmoitukset voi lukea postilaatikosta kohdasta Äskettäin
- [x] Pelin ilmoitukset saa pois päältä asetuksista
- [x] Lyhyempi Odottaa sinua -lista ja rauhallisemmat numeromerkit
- [x] Joka kylällä kolme omaa taustakappaletta, eikä sama soi missään muussa kylässä. Yhdeksän uutta sävellystä
- [x] Puhelimeen 19 suomalaista taustakuvaa: juhannus, savusauna, revontulet, pilkki, löyly, kahvi ja muita. Piirrettyjä ja kevyitä, eivät liiku
- [x] Kylien rahalla on oma kolikko. Kylään saapuessa näkyy hetken, missä raha käy
- [x] Pyyhkäisy näytön sivusta vaihtaa välilehteä tai sulkee päällimmäisen ikkunan, sivun tai sovelluksen. Aivan alareunassa ele ei toimi. Voi peruuttaa kesken ja kytkeä pois
- [x] Ikkunan ohi napauttaminen sulkee sen aina, kun ikkunan saa sulkea
- [x] Työntekijän arvo pienellä tekstillä, uuden ja vanhan vertailu ennen valintaa
- [x] Reppu: koko tavaraluettelo yhdessä paikassa
- [x] Keräilykortit uusiksi. Pussi sulkeutuu sekunti sen jälkeen, kun kaikki on käännetty. Tuplilla saa puuttuvia
- [x] Kartalla harvemmin asiaa ja löytöjä. Jos tehtävä tarvitsee jotain, se tulee heti. Löytö pysyy näkyvissä pidempään ja antaa enemmän
- [x] Tapahtumien tehosteet kartalla pieniksi ja rauhallisiksi
- [x] Opastava sormi ei näy välilehtien läpi. Jos jokin on kohteen päällä, sormi neuvoo ensin sulkemaan sen
- [x] Radiossa kolme keskustelukanavaa vuorokauden ympäri, uutena Kylälanka 102,2. Luettelossa näkyy, mitä kanavalla on juuri nyt
- [x] Muistot-sovellus: isoista hetkistä jää postikortti, jonka voi kääntää ja jakaa kuvana
- [x] Kaikki 110 tehtävää käyty läpi yksitellen: jokainen vie oikeaan paikkaan. Omien paikkojen arvostelu toimii taas
- [x] Uuden pelaajan ensimmäinen palkkio noin 25 sekunnissa

## PR 5 – kylän kello ja kauppiaat

**Osta parhaat puolestani**
- Avautuu tasolla 10. Nappi näkyy harmaana tasolta 7 alkaen.
- 10 käyttökertaa päivässä, uudet keskiyöllä. Nappi kertoo, montako on jäljellä. Turha painallus ei vie kertaa, eikä puhelimen kellon siirto tuo lisää.

**Kylän kello** (tasolta 4, avautuu yläreunan kellonajasta tai Lisää-valikosta)
- Kolme tehtävää päivässä: aamu 5–10, päivä 10–16, ilta 16–22. Vain siinä ajassa tehty lasketaan.
- Kellokortti: 12 leimaa = arkku ja muikkuja. Koko päivä = tarrapussi.
- Ruuhka-ajat: jokainen paikka tuottaa +25 % omina tunteinaan, esimerkiksi lounaspaikat keskipäivällä.
- Viikon tavat, esimerkiksi hernekeittotorstai ja lauantain tanssit: niiden paikat tuottavat +50 %.
- Aurinko nousee ja laskee Alajärven oikeisiin aikoihin.

**Kyläläiset kartalla**
- Kartalla kävelijä on sama henkilö, joka puhuu. Sisältö arvotaan jo, kun kävelijä tulee kartalle.
- Kävelevät teitä pitkin. Myöhään yöllä liikkuvat vain yövirkut.

**Kauppiaat** (tasolta 6)
- 12 keksittyä kauppiasta. Jokaisella on oma maine, joka on eri pelaajilla erilainen ja muuttuu lainojen mukaan.
- Viisi kauppaa: laina (taustat), osuus (laske riski), tavaraerä (laske), vanha esine (tutki aitous), kausitavara (katso kalenteri).
- Vastaus on aina pääteltävissä. Ainoa arpa on lainan ja osuuden toteutuminen, ja sen todennäköisyys näkyy.
- Laina maksetaan takaisin oikeaan kellonaikaan, ei koskaan yöllä. Maksusta tulee tekstiviesti.
- Kahvia saa oikeasta päätöksestä, myös kun kieltäytyy. Aina kyllä tai aina ei ei kannata.
- Puhelimen Vihko näyttää avoimet lainat, historian ja kauppiaiden maineen.

**Korjattu samalla**
- Peli käynnistyy aina, vaikka jokin sivu jäi auki. Jos sivua ei voi palauttaa, avautuu kartta.
- Puuttuneita kuvakkeita lisätty. Yrityslistan kaksi rinnakkaista nappia mahtuvat myös isoilla summilla.

## Ideat jonossa
- Postikortin voi lähettää kyläläiselle, joka vastaa
- Oma radiokanava, jonka soittolistan pelaaja kokoaa
- Kylien välinen talkoohaaste yhteistä tavoitetta varten
- Lisää puhelintehtäviä, joissa kaksi soittajaa on eri mieltä
- Kesän ja syksyn omat tapahtumat, kun vuodenaika vaihtuu

## Pidettiin hyvänä, ei muuteta
- Kartan ulkoasu, valikkojen ääniefektit, mainosten ilme, huhunkertojat

## Kehittäjälle
- Ei rakennusvaihetta: `index.html` lataa tiedostot `js/`-kansiosta järjestyksessä.
- Äänet: `audio/music` pelin kappaleet, `audio/radio` radion musiikki ja puhe, `audio/puhe` puhelut, `audio/soitto` soitto- ja ilmoitusäänet, `audio/ads` mainokset.
- Oikeita uutisia ja faktoja on vain ALE Uutisissa, tietovisassa ja Lakeus-sovelluksessa, ja niissä näkyy lähde. Kaikki muu on keksittyä.
