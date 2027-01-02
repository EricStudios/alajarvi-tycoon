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

## PR 5 – kylän kello ja kauppiaat (yhdistetty)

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

## PR 6 – vaatekaappi, oikeat yritykset ja korjaukset (yhdistetty)

**Tarrapussi ja muut nimitörmäykset**
- Tarrapussi hajosi PR 5:ssä, koska kylän kello käytti samaa tyyliluokan nimeä kuin pussin kortit. Avaus on tehty kokonaan uusiksi.
- Samasta syystä rikki olivat olleet tasokortin valinta, puhelimen kansiot, keskustelun kirjoituskenttä ja kaupan muikkumäärä. Kaikki korjattu.
- Pörssin 10/25/50/100 % -napit toimivat taas. Niillä oli sama nimi kuin yrityslistan kylävalinnalla.

**Maamerkit piirrettyinä**
- 12 tunnistettavaa kohdetta, muun muassa kirkko, näkötorni, lava ja kukko. Näkyvät korttien taustalla, kellossa, kellokortissa ja tarra-albumissa.
- Kuvat ovat omia piirroksia. Kuntien virallisia vaakunoita tai logoja ei käytetä.

**Safarin palkit**
- Selaimessa yläpalkki saa kylän värin ja alapalkki valikon tummanharmaan. Koti-valikon koko näyttöön ei koskettu.
- Safari 26 lukee värin reunaan kiinnitetystä elementistä, vanhemmat `theme-color`-tiedosta. Molemmat on tehty.

**Vaatekaappi** (tasolta 3, Lisää-valikosta tai omasta kuvasta; työntekijöiden osalta katso PR 7)
- 5 päähinettä ja 8 paitaa tai takkia, kolme väriä, merkki rinnassa ja iskulause selässä. Omat paikat, kylät ja oikeat yritykset.
- Voi pukea oman hahmon, jokaisen työntekijän ja johtajat. Yksi nappi pukee kaikki oman paikan vaatteisiin.
- Vaate mainostaa: oma hahmo +6 % per vaate, työntekijä +2 %. Yrityksen ja kylän vaate antaa neljäsosan siitä, mutta kaikille niiden paikoille. Yhteensä käytännössä noin +5–10 %.
- Kyläläiset alkavat itse käyttää suosittujen paikkojen vaatteita, kun paikka on tasolla 100.
- Sponsorisopimus: pidä yrityksen vaate päällä 1, 3 tai 8 tuntia oikeaa aikaa. Kaksi päivässä.
- Mainosjuliste omasta hahmosta. Sen voi tallentaa tai jakaa, ja se seisoo tauluna kartalla tien varressa.

**Oikeat yritykset mainoksissa**
- 20 paikallista yritystä ja paikkaa sekä 10 suomalaista tuotetta. Mainoksen katsomisesta saa yrityksen vaatteet.
- Pienet paikalliset yritykset ovat omalla nimellään. Teksteissä on vain julkisista lähteistä tarkistettuja asioita, ei hintoja, arvosteluja eikä logoja. Kauppasivulla lukee, ettei yritys ole tilannut eikä maksanut mainosta.
- Isot merkit on nimetty vähän uudestaan (Nakia, Faser, Fiskarsi). Alkoholiyrityksiä ei ole.
- Jos yritys haluaa pois, poista sen rivi tiedostosta `js/oikeat.js`.

**Muuta**
- Osta parhaat puolestani näyttää kuitin ostoista. Kauppiaan ikkuna, kylän kello ja muistikuvat siistitty.
- Jokainen ikkuna on katsottu kuvina myös Safarin moottorilla (WebKit).

## PR 7 – napit oikeisiin paikkoihin, työasut ja henkilökuntakuva (yhdistetty)

**Miksi Pue-nappi vei väärään paikkaan**
- Kaksi omaa virhettä PR 6:ssa. Nappi avasi naaman muokkauksen vaatteiden sijaan, ja ikkuna jäi jonoon työntekijän ikkunan taakse. Siksi nappi näytti kuolleelta.
- Nyt ikkunasta avattu ikkuna tulee heti päälle, ja sulkeminen palauttaa edelliseen samaan kohtaan. Pelin itse avaamat ikkunat odottavat yhä vuoroaan.

**Työasut** (tasolta 15)
- Työasu kuuluu paikalle, ei ihmiselle. Uusi työntekijä saa sen heti päälleen, ja penkille siirtyvä saa omat vaatteensa takaisin.
- Työntekijän ja johtajan naamaan ei voi koskea. Naaman voi muuttaa vain omalta hahmolta.
- Kaikille-nappi laittaa saman mallin joka paikkaan paikan omissa väreissä.
- PR 6:ssa vahingossa muutetut naamat palautuvat, ja vaatteet siirtyvät paikan työasuksi.

**Napit käyty läpi koneella**
- Jokainen nappi, sivu, ikkuna ja puhelimen sovellus painettiin viidellä eri tallennuksella. Raportoitiin, mihin nappi vei, kuinka nopeasti ja tuliko virhe.
- Lisää-nappi avaa aina Lisää-valikon. Ennen se avasi viimeksi katsotun alasivun.
- Kauppa alkaa aina arkuista ja mökit aina listasta, joten muistutuslista vie oikeaan kohtaan.
- Jos peli avaa ikkunan juuri sormen alle, ensimmäinen osuma ei paina siinä olevaa nappia.
- Puhelun vastausnappi ei enää kaadu, jos puhelu ehti loppua.
- Toinen lataus Kuukkeli Playssa, jo luettu pikkupräntti ja tyhjä viesti ChatKPT:lle vastaavat nyt jotain.

**Henkilökuntakuva** (Väki-sivulta tai vaatekaapista, kun työntekijöitä on kolme)
- Kylän väki, johtajat ja oma hahmo samaan kuvaan maamerkin eteen, työasut päällä. Joku räpäyttää aina.
- Kylän väki tai koko väki, enimmillään noin 50 hahmoa. Kuvan voi tallentaa tai jakaa.
- Ensimmäinen kuva jokaisesta kylästä antaa 10 kahvia, ja joku kyläläinen kommentoi sitä tekstarilla.

**Muuta**
- Lukitut ruudut Lisää-valikossa olivat valkoista harmaalla, koska uutisilla oli sama tyyliluokka. Nyt ne lukee kunnolla.
- Rahapussissa, pankissa ja kaaviossa oli dollari ja jeni. Nyt niissä on euro.
- Kunnan palvelut kertovat, milloin työryhmä vapautuu, ja työn alla olevat ovat listan alussa.

## PR 8 – selkeät symbolit, Sininen tie, yhteiskuva ja kahdeksan uutta sovellusta (yhdistetty)

**Symbolit**
- Noin 60 merkkiä piirretty uudestaan: kahvikuppi ensin, sitten muikku, sauna, munkki, tuli, postilaatikko, puhelin, kilpi, kaaviot ja rakennukset.
- "Valkoinen tekstuuri" johtui siitä, että merkin ääriviiva vaihtui valkoiseksi värillisellä pohjalla. Nyt ääriviiva on aina tumma, ja värillisellä pohjalla on ohut vaalea reuna.

**Sininen tie** (Blå vägen, taso 9 ja Kurejoki auki)
- Kartalla on oikeat tienumerot oikeilla teillä: valtatiet 16 ja 18 punaisella, kantatiet 58, 66, 67 ja 68 keltaisella, seututiet valkoisella. Saukonkylässä katkoviivainen 16 tarkoittaa, että tie vie valtatielle 16.
- Valtatie 16 on kartalla maalattu siniseksi ja sen varrella on SINISEN TIEN kyltti. Kylttiä voi napauttaa.
- Isännän traktorimatka: 13 etappia Lapualta Mo i Ranaan ja takaisin itään Tohmajärvelle. Matka kestää oikeaa aikaa, traktori ajaa 40 km/h.
- Joka etapilta tulee piirretty postikortti, jossa on oikea fakta ja isännän terveiset. Kortti antaa pysyvästi +1 % Kurejoelle, Alajärven keskustaan ja Hoiskoon.
- Neljä tehtävää, kymmenen visakysymystä, huhuja, latausnäytön vihjeitä ja kolme kohtaamista kartalla.

**Yhteiskuva**
- Ennen kuvaa näkyy heti, ketkä siinä ovat ja missä järjestyksessä. Ennen siinä oli pelkkä harmaa ruutu.
- Kylän väki tai kaikki kylät, järjestyksen voi arpoa uudestaan, ja nappi kertoo ihmisten määrän.
- Safarissa kuva näytetään vasta, kun se on purettu valmiiksi. Muuten ruutu ehti näkyä tyhjänä.

**Latausnäyttö** kestää aina vähintään kolme sekuntia tekijäruudun jälkeen, ja palkki täyttyy tasaisesti.

**Uudet sovellukset Kuukkeli Playssa**

| Taso | Sovellus | Mitä tekee |
|---|---|---|
| 10 | Murrekone | kääntää oman lauseen eteläpohjalaiseksi |
| 13 | Taskukantele | viisi kieltä, kaksi sävelmää opeteltavaksi |
| 16 | Päivän sana | viisikirjaiminen sana, joka päivä uusi |
| 20 | Mummon reseptit | määrät lasketaan syöjien mukaan |
| 24 | Hiljaisuus | kuusi luonnon ja kylän ääntä päällekkäin, pelin musiikki vaikenee |
| 26 | Neljän suora | mummo pelaa vastaan |
| 30 | Tähtitaivas | viisi tähtikuviota viivoitettavaksi |
| 33 | Yli vai ali | kirpputorin hintojen arvausta |

Lukitut näkyvät harmaina tason kanssa, ja palkkion saa kerran päivässä.

**Muut huomiot, jotka korjattiin**
- Valmiit tehtävät nostetaan yhdellä napautuksella.
- Lukitut johtajat ja paikat olivat kapeana pinona, koska uutisilla oli sama tyyliluokka.
- Kahvi-ikkuna näyttää, mistä kahvia saa juuri nyt, ja vie sinne.
- Tyhjä työntekijäsivu neuvoo avaamaan ensimmäisen paikan.
- Repun numerot eivät peitä kuvia. Haasteiden kuukausirata erottuu ja näyttää pisteet.
- Valitun välilehden painike vieritetään aina näkyviin. Pitkä otsikko pienenee yhdelle riville.
- Onnenpyörän osoitin ei peitä otsikkoa. Voimat-ikkuna kertoo, mitä voimat ovat.
- Prosenttimerkki pysyy luvun kanssa samalla rivillä.

## PR 9 – pienempi kyltti ja viisi arjen parannusta (yhdistetty)

**Kyltit kartalla**
- Sinisen tien kyltti on noin kolmasosa entisestä, ja tienumerot pienenivät samassa suhteessa. Napautusalue on yhä sormen kokoinen.
- Aaltokuvio tulee kylttiin vasta, kun karttaa lähennetään.

**Viisi uutta asiaa**
1. **Nosta kaikki.** Postilaatikossa on yksi nappi, joka nostaa päiväputken, tehtävät, päivän tehtävät, viikkohaasteet, kuukausijuhlan ja juhlapäivän lahjan. Lopuksi näkyy, mitä tuli.
2. **Varmuuskopiot.** Peli ottaa kopion joka päivä: tänään, edellinen pelipäivä ja noin viikko sitten. Asetuksista voi palauttaa kopion tai tallentaa pelin tiedostoon. Jos tallennus rikkoutuu, peli jatkuu kopiosta eikä ala alusta.
3. **Toimii ilman nettiä.** Kun peli on avattu kerran netissä, se aukeaa myös ilman yhteyttä. Radio ja mainosten äänet tarvitsevat netin.
4. **Uusi versio yhdellä napilla.** Peli huomaa itse, kun sivulla on uudempi versio, ja kertoo siitä postilaatikossa. Peliä ei tarvitse enää sulkea ja avata uudelleen.
5. **Rauhallisemmat merkit.** Puhelimen numero laskee vain oman postin ja muistutukset, muu uusi näkyy pienenä pisteenä. Lisää-napin numero kertoo, montako kohtaa sivulla odottaa.

**Pienet korjaukset**
- Yläpalkissa lukee koko kylän nimi: Keskusta, Hoisko ja Alavus.
- Teksti "käy vain keskustassa" ei mene rahasumman päälle.
- Pelin alusta aloittaminen jättää vanhan pelin varmuuskopioihin.

## PR 10 – minipelit osuvat ja punaiset merkit lähtevät (yhdistetty)

**Minipelit**
- Napit toimivat siinä, missä ne näkyvät. Pelialue mitattiin ennen kesken avautumisanimaation, joten peli luuli ruutua pienemmäksi kuin se oli. Vika koski kaikkia kahdeksaa minipeliä, pahiten pizzaa ja kukkojahtia.
- Pelialue mitataan uudelleen, jos ruudun koko muuttuu kesken pelin.
- Pizzan täytenapit ovat leveämmät, niissä lukee täytteen nimi, ja valittu täyte muuttuu vihreäksi.
- Alimmat napit ovat iPhonen kotipalkin yläpuolella.
- Pienellä ruudulla pizzan kyltti, kupla ja aikapalkki eivät mene päällekkäin.
- Hirvihyppy: lyhytkin napautus vie esteen yli.
- Puhelinpelien nimi ja pisteet erottuvat yläpalkissa. Ennen ne olivat valkoista vaalealla.

**Punaiset merkit**
- Merkki tarkoittaa uutta, ja se lähtee, kun sivun on katsonut. Sama sääntö on alapalkissa, Lisää-sivulla, kylien välilehdissä ja postilaatikossa.
- Väki-napin ykkönen tuli johtajista, jotka saattoi palkata jo ennen kuin Johtajat-sivu aukesi. Nyt merkki syttyy vasta, kun sivu on auki, ja numero näkyy myös Johtajat-välilehdessä. Uuden johtajan kortissa lukee Uusi.
- Yritykset-sivulla numero näkyy sen kylän välilehdessä, jossa uusi parannus on.
- Lisää-sivun huutomerkki jää ruutuun, kunnes palkinto on nostettu, mutta alapalkin numero lähtee heti.
- Tarrakorttien tuplat näkyvät muodossa ×3 eivätkä näytä ilmoituksilta.

## PR 11 – sisätilat, kovat kelit, varkaat, ChatKPT ja puhelinpelien maailmat (yhdistetty)

**ChatKPT: oma pieni tekoäly puhelimeen**
- Kaikki lasketaan pelaajan puhelimessa. Sovellus ladataan vasta, kun se avataan (latausruutu, alle kaksi sekuntia), ja suljettuna se ei tee mitään eikä varaa muistia.
- Ymmärtää suomea, puhekieltä, kirjoitusvirheitä, englantia ja niiden sekoitusta (finglish). Vastaa samalla kielellä.
- Kysymyspankki: 877 kysymystä suomeksi ja englanniksi ja tuhansia tapoja kysyä ne. Sanojen merkitykset verrataan vektoreina, joten myös ennen näkemätön lause voi löytää vastauksen.
- Tietopankki: 27 297 ihmistä syntymä- ja kuolinvuosineen, 599 tapahtumaa (sodat, onnettomuudet, keksinnöt, isot uutiset vuoden 2026 loppuun), 199 maata, alkuaineet, planeetat, eläimet ja 171 yleistä väitettä.
- Tarkistaa väitteitä: ”onko totta, että…”, väärin muistettu vuosi, maa, virka tai ennätys. Kertoo oikean tiedon ja varmuutensa.
- Kun sovellus on epävarma, se kysyy: ”Tarkoititko tätä?”, ”Kumpaa tarkoitit?” tai ehdottaa lähintä aihetta. Näppäimistön hakkaamiseen se vastaa ”Vai niin”, ”Jaahas” tai ”En osaa vastata tuohon”.
- Muistaa keskustelun (”milloin hän kuoli?”, ”entä Ruotsi?”) ja asiat, jotka pyydetään muistamaan. ”Unohda kaikki” tyhjentää muistin.
- Taidot: laskut, yhtälöt, lainat, yksiköt, päivät, tiivistäminen, oikoluku, sähköpostit, CV, kutsut, runot (oma runokone oppi Kalevalasta), tarinat, budjetti, treeniohjelma, kaaviot, piirrokset, sävellykset, Python-koodin kirjoitus ja ajo, tiedostojen ja kuvien pienennys.
- Nettihaku: PR 11:ssä kysyttiin lupa joka kerta. PR 12 muutti tämän, katso alta.
- Rehellisyys: sovellus kertoo, mitä se ei osaa (ostaa, lähettää, tunnistaa kuvia), eikä väitä olevansa varma. Terveys-, laki- ja raha-asioissa se ohjaa ammattilaiselle, ja hädän merkeistä se antaa auttavan numeron: kriisipuhelin 09 2525 0111, Nollalinja 080 005 005, hätänumero 112.
- Ristinolla, kivi-paperi-sakset, luvun arvaus, arvoitukset, vitsit ja löydettyjen kysymysten palkinnot.
- Tiedot ja lisenssit on lueteltu pelin sivulla Tietoa pelistä. Omat luettelot ovat kansiossa tools/tieto.

**Puhelinpelit: kuusi maailmaa**
- Kaikissa kahdeksassa pelissä on kuusi tasoa: kesä, ruska, talvi, juhannusyö, tivoli ja kuu. Taivas, maasto, esteet, hahmon päähine ja pelin sääntö vaihtuvat. Kuudennen jälkeen alkaa nopeampi kierros.
- Muikkumato: herkut avaavat kolon, sitten puunrunkoja, jäätä, kaivoja ja karusellihevosia. Kukkolento: heiluvat rungot ja kuun kevyt painovoima. Munkkitorni: munkit, piirakat, lumi, täytekakku, paketit ja juusto, kaikki liikkuvat eri tavalla. Hirvihyppy: uudet esteet ja trampoliini.
- Pullapari: kuusi korttipakkaa, jäisiä kortteja, kokkopari ja paikkaa vaihtavat kortit. Koiraspotti: uusi taso antaa lisää aikaa. Angry Pigs: tuuli, liukas jää, pallolla lentävä lintu. Pulla 2048: uusi pöytä ja uusi peruutus.
- Saavutetun tason voi valita aloitukseksi, ja siitä saa puhelimeen maailman taustakuvan.
- Kylän ennätykset: joka pelissä kuusi kyläläistä on edellä. Ohitettu kyläläinen voi ottaa paikkansa takaisin enintään kerran päivässä ja laittaa siitä viestin.
- Tauko, tähdet, päivän peli tuplapalkinnolla ja jokaisella pelillä oma kappale, jonka kolme tähteä tuo soittoääneksi.

**Sisätilat (taso 7, paikka tasolla 10)**
- Rakennuksen kortissa on nappi Sisätilat. Huoneessa työntekijä seisoo tiskin takana, ja asiakkaat tulevat ovesta, jonottavat, ostavat ja käyttävät esineitä: istuvat sohvalla, laulavat lavalla, lämmittelevät uunilla.
- Erilaisia huoneita on 8 ja esineitä 42. Jokaisessa huoneessa on kolme paikkaa: pieni, keskikokoinen ja iso.
- Muokkaa-nappi tyhjentää huoneen ja näyttää paikat. Jokaiseen sopii neljä esinettä: yksi on asiakkaiden toive, yksi kelpaa, yksi on turha ja yksi haittaa myyntiä. Sama esine voi olla toisessa paikassa oikea ja toisessa väärä.
- Hinnat kirpaisevat. Pieni maksaa noin puolen tunnin tulot ja iso puolen päivän poissaolotulot. Ensimmäinen pieni esine on halvempi, jotta alkuun pääsee.
- Ennen kauppaa työntekijä sanoo mielipiteensä. Iso esine asennetaan puolessa tunnissa, ja sitten tulevat avajaiset: peite pois, väki katsomaan ja tulos näkyviin.
- Huone kertoo, paljonko sisustus on maksanut takaisin. Jokaisessa huoneessa yksi kolmesta paikasta on lempikohta, joka tuottaa enemmän, ja kolme osumaa samassa huoneessa antaa vielä lisän.
- Väärän esineen voi myydä, mutta rahasta saa vain osan. Mikään valinta ei jumita peliä.

**Vihjeet**
- Toiveen kuulee harvoin: sähköpostista (5–9 tunnin välein), kyläläiseltä kartalla, asiakkaalta huoneessa tai varkaalta, jolle antaa pullan. Kuultu toive jää paikan muistilistaan.
- Vihje ei sano esineen nimeä. ”Varpaat jäätyivät siellä” tarkoittaa takkaa.

**Kovat kelit (taso 8)**
- Päivän sää vaihtuu kolmen tunnin välein ja näkyy kellon vieressä, kartalla ja huoneen ikkunassa. Se muuttaa tuloja vähän.
- Joskus tulee kova keli: ukkonen, rakeet, helle, myrsky, rankkasade, lumimyrsky tai pakkanen vuodenajan mukaan. Radio varoittaa, ja pelaaja valitsee: riski, talkoot kahvilla tai ammattilaiset rahalla.
- Huonokuntoinen paikka voi mennä hetkeksi kiinni. Pahimmassa tapauksessa se syttyy, ja palo sammutetaan napauttamalla.
- Keli etenee vain, kun kartta on auki. Poissa ollessa ei tapahdu mitään.

**Varkaat (taso 9)**
- Varas juoksee tietä pitkin säkki selässä. Kolme napautusta, ja rahat palaavat. Sitten päätetään: Sakarille, pulla ja juttutuokio vai torin siivous.
- Lisää-sivulla on Sää ja vartiointi: katot, lukot ja kamerat kylittäin, paikkojen kunto ja ennuste.

**Luontevat kysymykset ja puhe**
- Kyläläisillä on 32 uutta laskemiseen ja riskiin liittyvää kysymystä, jotka kuulostavat oikeilta ihmisiltä: ehtiikö kakku, riittääkö maali, kannattaako halpa auto.
- Kauppiaat puhuvat omalla tavallaan. Luvut ovat erillisellä lapulla, ja välilehdet ovat pelaajan kysymyksiä: Kuka olet? Annas kun lasken.
- Repliikit kuuluvat ääneen noin 40 eri äänellä, ja teksti kirjoittuu puheen tahdissa. Säätö on asetuksissa kohdassa Puhe.

**Kylien kassat selviksi**
- Yritykset-sivulla näkyy katsotun kylän oma kassa: kolikko, rahat ja tulot. Yläpalkissa on edelleen sen kylän raha, jossa pelaaja on.
- Yrityksiä kehitetään paikan päällä. Toisen kylän napit ovat harmaita, ja painallus kertoo ”Mene ensin Kurejoelle”. Toinen painallus vie suoraan paikan kortille. Sama koskee hankkeita ja uutta alkua.
- Mene tänne -nappi vie kylään ja avaa saman listan uudelleen.
- Työntekijöitä voi palkata ja kouluttaa mistä vain. Väki-sivu on ryhmitelty kylittäin, ja otsikossa on kassa, josta palkka lähtee.

**Korjauksia**
- Minne matka -ikkunan kartta oli tyhjä, jos sen avasi puolen minuutin sisällä pelin alusta. Nyt kartta näkyy heti, ja kylien kohdalla on niiden omat kolikot.
- Yritykset aukeaa aina siihen kylään, jossa ollaan, ja valittu välilehti vieritetään näkyviin.
- Pyyhkäise sivusta -vihje ja työntekijän arvo näkyvät taas oikein.

## PR 12 – ChatKPT, joka tietää, ja oikean Alajärven sää (yhdistetty)

**Vastaa suoraan**
- Kun kysymys on selvä, vastaus tulee heti. Lupakysymykset ovat poissa. Jos jokin jää auki, sovellus kysyy luontevasti: ”Alajärven sää vai jonkin muun paikan?”, ”Haluatko, että selvitän?”
- Tuoreet tiedot: sää missä vain (nyt, huomenna, viikonloppu, koko viikko), junat asemalta toiselle, valuutat, revontulien näkyvyys ja Wikipedian aiheet, myös ”kerro lisää”.
- Lähde on pienellä harmaalla vastauksen alla, koska lisenssit vaativat sen. Keskustelussa siitä ei puhuta.
- ”Päivän katsaus” tai päivän ensimmäinen ”huomenta” aamulla kokoaa päivän: päivämäärä ja juhla, sää, revontulet ja oman pelin seuraava tehtävä.
- Turva: haetaan vain kiinteältä listalta avoimia palveluja. Ulos lähtee hakusana tai paikan nimi, ei koskaan keskustelua, pelaajan nimeä eikä pelin tietoja. Puhelinnumerot, sähköpostit ja muut henkilötiedot pysäytetään. Jos palvelu on ruuhkautunut, sovellus odottaa hetken ja vastaa omilla tiedoillaan.

**Laskut, kello ja päivät omin sanoin**
- ”Paljonko on 1+1”, ”what's 7 times 8 minus 6”, ”paljonko is kakskyt plus kolkyt”, ”takki 80 euroa, alennus 25 prosenttia” ja ”montako 20 cm palaa saa 3 metrin laudasta” toimivat. Myös alv, palkka, keskinopeus, prosentit, murtoluvut, yksiköt, lukujonot ja yhtälöt.
- Kello, viikko, kuun vaihe, auringonnousu, koulujen loma-ajat ja ”kauanko on aikaa” mihin tahansa päivään tai kellonaikaan.
- Kun lause on monitulkintainen, vastauksessa näkyy laskun muoto ja ”Luin tehtävän näin. Korjaa, jos jokin meni väärin.”

**Oman pelin tilanne ilman paljastuksia**
- Kertoo rahat, tulot, tason, väen, parhaan ja heikoimman paikan, sään ja mitä kannattaa tehdä seuraavaksi.
- Ei kerro tulevia kyliä, loppua, kätköjä, vihjeiden oikeita vastauksia eikä visojen ratkaisuja. Silloin se sanoo, että yllätys pysyy yllätyksenä.

**Keskustelun jatko**
- ”Mitä?” kertoo edellisen uudestaan, ”en tajuu” yksinkertaistaa, ”entä Ouluun?”, ”entä 250?”, ”entä huomenna?” ja ”entä jaettuna kahdella?” jatkavat siitä, mihin jäätiin.

**Yllätys: oikean Alajärven sää**
- Kytkin sivulla Sää ja vartiointi. Kartalla sataa, kun Alajärvellä sataa, kellon vieressä on oikea lämpötila ja yöllä kuu.
- Revontulet piirtyvät kartan taivaalle silloin, kun ne oikeasti voivat näkyä Alajärvellä. Ilmoitus tulee enintään kerran yössä.
- Oikea sää haetaan enintään kahden tunnin välein. Se vaikuttaa tuloihin yhtä vähän kuin pelin oma sää eikä muuta kovien kelien sääntöjä.

**Testattu**
- Tuhansia satunnaisia laskuja ja aikakysymyksiä kahdella kielellä, satoja keskusteluja ja kaikki 275 puhekielistä viestiä: ei yhtään väärää vastausta.
- Yli 10 000 sekoitettua ja väärin kirjoitettua viestiä: mikään ei kaadu. 940 kysymystä kuuden eri aiheen jälkeen: uusi kysymys ei sekoitu vanhaan.
- Valuutat, junat ja revontulet kokeiltiin oikeilla palveluilla selaimessa. Sää ja Wikipedia kokeiltiin mallivastauksilla, koska ne rajoittivat testikonetta.

## PR 13 – etusivu puhelimelle, ChatKPT:n keskustelut, Klaude ja oma kotinäyttö (yhdistetty)

**GitHubin etusivu**
- Tehty puhelimelle: iso Pelaa-nappi heti alussa, oikeat kuvat pelin alusta ja vähän tekstiä. Ei paljasta pelin loppupuolta.

**ChatKPT**
- Sivupalkissa on kymmenen viimeisintä keskustelua. Niitä voi avata ja poistaa, ja poiston voi kumota. Yli kolmen tunnin tauon jälkeen alkaa itsestään uusi, ja vanhaa voi jatkaa napista.
- Ymmärtää keskustelun hallinnan omin sanoin: ”aloita uusi”, ”unohda tämä”, ”avaa se missä puhuttiin Kekkosesta”, ”nimeä tämä”, ”mitä viimeksi kysyin”, ”miten tätä käytetään”. Myös englanniksi ja väärin kirjoitettuna.
- Näkymä uusiksi: vastaukset ilman laatikkoa, kopioi-, kuuntele- ja uudestaan-napit, pysäytysnappi vastauksen aikana ja yksi selvä kirjoituskenttä.
- Kuvista tunnistetaan ihminen, kasvot, käsi, pystyssä olevat sormet, peukku ja voitonmerkki sekä kymmeniä tavallisia asioita. Löydöt merkitään kuvaan. Kuvat eivät lähde puhelimesta, eikä sovellus sano, kuka ihminen on.

**Klaude (taso 15)**
- Toinen tekoäly samoilla aivoilla ja omalla muistilla. Myöntää olevansa Klaude, mutta valehtelee noin 60 prosentissa tietokysymyksistä. Pelaaja arvaa napeilla ”Uskon” ja ”En usko”. Viisi oikein putkeen tuo 10 kahvia.
- Ei valehtele koskaan hädästä, terveydestä, turvallisuudesta, huijauksista, laista, sodista eikä uskonnoista. Oikeista ihmisistä se ei muuta tietoja, kehuu vain itseään.
- Viisi kysymystä, sitten viiden tunnin tauko oikean kellon mukaan. Uuden keskustelun aloittaminen ja muu hallinta ei kuluta kysymyksiä.
- Tekee kymmentä peliä neljällätoista eri teemalla ja väittää jokaista ainutlaatuiseksi: ristinolla, neljän suora, viimeinen häviää, muistipeli, kivi-paperi-sakset, ruudut, pong, ahneen noppa, laivanupotus ja reversi. Shakkia pyytävä saa reversin. Kolme ensimmäistä voittoa päivässä tuo kolme kahvia.

**Puhelimen kotinäyttö**
- Jokaisella sovelluksella on oma paikka, joka ei muutu itsestään. Pohjaan painaminen aloittaa järjestelyn. Tyhjään voi siirtää, varatussa vain ne kaksi vaihtavat paikkaa, ja reunalla sivu vaihtuu. Myös alarivin voi järjestää.
- Poistettu sovellus jättää aukon. Uusi tulee ensimmäiseen tyhjään paikkaan toisesta sivusta alkaen.

**Muut**
- Tarrapussit voi näpytellä auki napauttamalla mihin vain tai pitämällä pohjassa. Kun kaikki on avattu, ikkuna sulkeutuu kahdessa sekunnissa ja kertoo siitä.
- EricStudios-alku: logo kootaan paloista ja väistyy pyyhkäisten.
- Noin kolmannes radion puheesta ja videomainoksista on oikeasti hyödyllistä. Kaksitoista tietoiskua, joiden lähde lukee lisätiedoissa. Niistä ei osteta mitään.

## PR 14 – valtuusto, jossa on järkeä, ja oikea sää joka kylään (yhdistetty)

**Valtuuston kokous**
- Vanhat 28 satiiriaihetta ovat poissa. Niihin ei voinut vastata oikein, koska äänestys oli arpa.
- Nyt jokaisessa asiassa on selvä kysymys, kaksi taustatietoa ja napeissa se, mitä kyllä ja ei tarkoittavat. Pelaaja arvaa, miten Alajärvellä päätettäisiin.
- Asioita on 61 ja aiheita 49. 29 asiaa perustuu oikeisiin päätöksiin tai sääntöihin, ja lähde lukee tuloksessa. Loput ovat keksittyjä, ja niissä lukee ”Tulos on pelin arvio”. Jos oikean päätöksen äänimäärä ei ole tiedossa, sekin sanotaan.
- Monesta aiheesta on kaksi tai kolme versiota, joissa oikea vastaus vaihtuu. Siksi pitää lukea taustat eikä muistaa vastausta.
- Oikein: tyytyväisyys nousee ja saa 10 kahvia, joka kolmas oikea putkeen tuo tarrapussin. Väärin: tyytyväisyys laskee. Jokaisen kokouksen jälkeen kerrotaan, miksi niin kävi.
- Yhdeksän peukalosääntöä kertyy pöytäkirjaan. Ne auttavat seuraavissa kokouksissa.
- ”Kuuntele kylää” maksaa 5 kahvia ja kertoo, mitä kylällä sanotaan.

**Oikea sää joka kylään**
- Peli hakee tasolta 8 alkaen sään kahdeksaan oikeaan paikkaan yhdellä haulla, enintään kahden tunnin välein. Kytkin on sivulla Sää ja vartiointi. Pelaajasta ei lähetetä tietoja.
- Sää vaikuttaa vain sen kylän paikkoihin. Myös kova keli iskee nyt vain omaan kylään.
- Sää näkyy kellon vieressä, matkustusikkunassa ja sääsivulla.
- Myyntiauto: katso ennuste ja lähetä tavarat kylään, jossa niille on paras sää. Auto on perillä 2–3 tunnin päästä, ja tulos lasketaan silloisesta säästä.
- Sääveikkaus: montako astetta on kello 12. Tarkistetaan oikeasta säästä.
- Ilman verkkoa kaikki toimii pelin omalla säällä, joka on nyt eri kylissä erilainen.

**ChatKPT ja Klaude**
- Sivupalkki romahti, kun keskustelun poisti, ja ”Kumoa” jäi palkin alle. Syy oli kahdessa paikassa käytetty tyyliluokan nimi. `tools/luokat.py` tarkistaa nyt myös kansion `js/kpt/`.

**Selkeyttä**
- Kunta: veron vaikutus ja kunnan kerroin omilla riveillään, ja palveluista kerrotaan, mitä ne tekevät. Mieliala on nyt kaikkialla tyytyväisyys.
- Turvallisuus: ”Riski: Hyvä” on nyt ”Suojaus: Hyvä”. Pätevyyskorteissa lukee leimat, ja päiväputkessa ”2 pussia” eikä ”2×”.

**Valtuuston lähteet**
- Tulovero 9,1 %: https://www.jarviseudunsanomat.fi/arkisto/2025/10/30/alajarven-keskustaan-halutaan-avantouintipaikka/ ja https://alajarvi.fi/ajankohtaista/alajarven-talousarvio-2026-ja-taloussuunnitelma-2027-2028/
- Vimpeli: https://yle.fi/a/3-8836411, Ähtäri: https://yle.fi/t/18-193080/fi
- Valtuuston koko: https://www.jarviseudunsanomat.fi/arkisto/2024/11/26/alajarven-valtuusto-hyvaksyi-talousarvion-sopuisasti/
- Uusikylän koulu: https://yle.fi/a/3-11086793, Ylikylän koulu: https://yle.fi/a/3-11756312
- Geopark: https://www.jarviseudunsanomat.fi/arkisto/2025/10/22/alajarvi-evasi-kraatterijarvi-geoparkin-lisamaararahan/
- Vauvabonus ja yli 75-vuotiaiden uinti: https://www.jarviseudunsanomat.fi/arkisto/2026/04/24/jpyp-selvitti-uudelle-vastaanottohallille-ei-ole-tarvetta-alajarvella/
- Pihojen auraus: https://www.jarviseudunsanomat.fi/arkisto/2025/04/25/alajarvella-vastattiin-valtuustoaloitteeseen-pihojen-ja-pihateiden-auraus-kuuluu-asukkaan-vastuulle/
- Tuulivoimakaava: https://alajarvi.fi/ajankohtaista/kaavoituskatsaus-2026/, datakeskustontit: https://www.jarviseudunsanomat.fi/avainsanat/kaupunginvaltuusto/
- Koulukeskuksen paloilmoitin: https://www.jarviseudunsanomat.fi/arkisto/2026/09/30/valtuusto-myonsi-lisamaararahoja-alajarvella/
- Vesimaksut: https://www.jarviseudunsanomat.fi/arkisto/2024/05/28/kraatterijarvi-geoparkin-palvelusopimus-jai-poydalle-alajarvella/
- Kotihoidon kuntalisä: https://www.jarviseudunsanomat.fi/arkisto/2022/11/28/kotihoidon-kuntalisa-ei-saanut-kannatusta-alajarven-sivistyslautakunnassa/, omaishoitajat: https://www.jarviseudunsanomat.fi/arkisto/2022/05/30/omaishoitajat-maksutta-uimaan/
- Kesätyötuki: https://alajarvi.fi/tyo-ja-yrittajyys/tyollistamista-tukevat-palvelut/nuorten-kesatyopaikkatuki/, yksityistiet: https://alajarvi.fi/asuminen-ja-ymparisto/kadut-ja-puistot/yksityistiet/
- Tonttihuutokauppa: https://www.jarviseudunsanomat.fi/arkisto/2025/08/18/alajarven-ensimmainen-tonttihuutokauppa-onnistui-loistavasti-kullanmutka-ja-kanaharju-kiinnostivat-laajasti/, ”Väärä suunta”: https://yle.fi/a/74-20173664
- Vesijumppa: https://www.jarviseudunsanomat.fi/arkisto/2025/04/26/valtuutetut-toivoivat-lisaa-vesijumppaa-muiden-kayttajien-palaute-evaa-toiveen/, Paavolan koulu: https://www.jarviseudunsanomat.fi/arkisto/2024/04/09/paavolan-koulun-suunnitteluun-lisamaararahaa/
- Pohjahinta: https://www.jarviseudunsanomat.fi/arkisto/2020/04/27/kuntajakoselvitykseen-lahdosta-tapara-aanestys/, Posti: https://yle.fi/a/74-20095525

## PR 15 – peli etenee nopeammin, ja joka kylässä on vastustaja

**Miksi**
- Tasoilla 5–10 ei tapahtunut tarpeeksi. Simulaatiossa taso 10 tuli vasta 2 tunnin 45 minuutin jälkeen, ja Kurejoen hankkeen kolme vaihetta odottivat oikeaa aikaa 90 min, 5 h ja 10 h. Raha ei ollut este, vaan odottaminen.

**Uusi vauhti (simulaatio, pelaaja ostaa koko ajan järkevästi)**

| | Ennen | Nyt |
|---|---|---|
| Taso 10 yhtäjaksoisesti pelaten | noin 2 h 45 min | noin 25–35 min |
| Kurejoen hankkeet yhteensä | 16,5 h | 51 min |
| Koko peli, 5 × 8 min päivässä | 53 päivää | noin 10 päivää |
| Koko peli, 3 × 6 min päivässä | ei mitattu | noin 19 päivää |
| Koko peli, 2 × 5 min päivässä | ei mitattu | noin 32 päivää |

- Simulaatio pelaa paremmin kuin ihminen, joten oikea pelaaja tarvitsee enemmän aikaa.
- Hankkeiden kestot ovat kylittäin 1,5–5 min, 6–30 min, 0,5–4 h ja siitä ylöspäin. Pisin yksittäinen vaihe on 36 h. Kesken oleva hanke lyhenee päivityksessä.
- Tuplaus tulee nyt myös tasoilla 10 ja 150. Kylien hintakertoimet, tasojen kokemusrajat, löytöpaikkojen välit ja palvelujen kestot on mitoitettu uudestaan.
- Lisää-sivu kertoo tasopalkin alla, mitä seuraavaksi aukeaa.

**Kylän ykkönen**
- Kurejoelta alkaen joka kylässä on vastustaja, joka voitetaan viidessä lyhyessä kisassa. Kisat: tienauskisa, tasokisa, laatikkojahti ja tarjouskisa. Aukeaa tasolla 6.
- Voitto nostaa kylän tuloja pysyvästi 10 % ja antaa kokemusta ja kahvia. Kesken oleva hanke nopeutuu. Viides voitto tekee pelaajasta kylän ykkösen.
- Häviöstä ei mene mitään, ja uusinnan saa heti. Jokainen tappio hidastaa vastustajaa hieman, joten kisaan ei jää jumiin.
- Tarjouskisassa luvataan hinta, laatu tai vauhti. Jokaisella vastustajalla on tapa, jonka voi oppia. Kun tavan tietää, voittaa 70–98 %, arvaamalla noin puolet.
- Vastustajat ovat keksittyjä.

**Talkookahvit**
- Hankkeen ikkunassa voi keittää kahvia talkooväelle. Jokainen kerta lyhentää hanketta 10 %, enintään kolmesti vaihetta kohti.

**Korjattu**
- Kunta, Seurat, Mökit ja Turvallisuus: nappi venyi ja nimi puristui yhden sanan levyiseksi, kun rahat eivät riittäneet.
- Tienauskisassa ja laatikkojahdissa esineet tulevat aina näkyvään paikkaan, ja ilmoitukset odottavat kisan loppuun.

**Vertailu muihin peleihin**
- AdVenture Capitalist: ensimmäinen uusi alku kestää yleensä ”a day or two”: https://adventure-capitalist.fandom.com/wiki/Angel/Hard_Reset
- Pelin idean oppii noin tunnissa: https://www.sportsplayoffidletycoon.com/best/idle-tycoon-games/
- Pieni tavoite 30–90 sekunnin välein: https://github.com/sp80808/recording-studio-tycoon/issues/260
- Seuraava avautuva asia ja matka siihen näkyviin: https://dev.to/idlecultivation/minute-42-notes-from-a-game-pacing-design-pass-with-a-stopwatch-1j6m
- Tarkkoja minuuttiaikoja muista peleistä ei löytynyt, joten vertailu on suuntaa antava.

## Ideat jonossa
- Pörssisähkön hinta ChatKPT:lle. Kokeiltiin, mutta porssisahko.net ei salli hakuja selaimesta (CORS), joten se jätettiin pois.
- Postikortin voi lähettää kyläläiselle, joka vastaa
- Oma radiokanava, jonka soittolistan pelaaja kokoaa
- Kylien välinen talkoohaaste yhteistä tavoitetta varten
- Mestaruuden jälkeen kylän ykkösen uusintaottelu kerran viikossa
- Lisää puhelintehtäviä, joissa kaksi soittajaa on eri mieltä
- Kesän ja syksyn omat tapahtumat, kun vuodenaika vaihtuu

## Pidettiin hyvänä, ei muuteta
- Kartan ulkoasu, valikkojen ääniefektit, mainosten ilme, huhunkertojat

## Kehittäjälle
- Uusi merkki lisätään tiedostoon `js/symbolit.js`. Ääriviivan väri tulee muuttujasta `--ik` ja vaalea reuna muuttujasta `--tr`.
- Tienumerot tulevat tiedostosta `js/tielinjat.js`, jonka `tools/pack_tiet.py` tekee OpenStreetMapin ja Overturen aineistosta.
- `tools/build_web.py` tekee sivulle myös tiedostot `sw.js` (netittä pelaaminen) ja `versio.json` (uuden version huomaaminen). Jos netittä pelaaminen joskus sotkee jotain, kirjoita tiedostoon `versio.json` lisäksi `"sw":0`, niin pelit poistavat sen itse.
- Punaiset merkit ovat tiedostossa `js/merkit.js`. Uusi merkki lisätään tauluun `RY` ja sen sivu tauluun `PAGE`. Älä näytä merkkiä, jota pelaaja ei saa pois.
- Piirtoalueen koko luetaan aina arvoista `clientWidth` ja `clientHeight`. `getBoundingClientRect` antaa väärän koon, jos ikkuna on vielä avautumassa.
- Mitä uutta -ikkunan teksti on tiedostossa `js/talteen.js`. Nosta samalla lukua `UN`, niin rivi näkyy taas kaikille.
- Sisätilat: säännöt ja tekstit `js/sisa.js`, piirrokset `js/sisakuva.js`, näkymä `js/sisanay.js`. Uusi esine tarvitsee rivin tauluun `G.SIT` ja kuvan `SISK.it`-tauluun. Oikea vastaus lasketaan paikan tunnuksesta, joten tunnusta ei saa muuttaa.
- Sää ja varkaat: säännöt `js/saa.js` ja `js/varas.js`, näkymä `js/vahti.js`. Kokeilu konsolissa: `GAME.saaTesti('lumi',1)` ja `GAME.varTesti()`.
- Puhe: `js/puhe.js` kerää repliikit, ja erillinen puheohjelma (ei tässä repossa) puhuu ne ja kokoaa paketit `audio/puhe/k*.mp3`. Jos repliikin tekstiä muuttaa, se pitää puhua uudestaan. Ilman ääntä teksti näkyy silti.
- Kylän kassarivi ja ”Mene ensin” -napit ovat tiedostossa `js/paikalla.js`. `U.muuKy(r)` kertoo, onko kylä muu kuin se, jossa ollaan.
- ChatKPT: `js/kpt.js` on pieni käynnistin, ja kaikki muu on kansiossa `js/kpt/`. Kysymykset ovat tiedostoissa `tieto1–6.js`, muoto `Kysymys|muoto|muoto=vastaus//vastaus`. Uudet kysymykset lisätään loppuun tiedostoon `tieto6.js`, jossa samalla rivillä on myös englanti: `suomi=vastaus § english=answer`. Muihin lisääminen siirtää numeroita, joihin `tools/tieto/en.txt` viittaa.
- ChatKPT:n päättely on tiedostossa `paattely.js`, keskustelu `aivot.js`, faktat ja väitteet `tietaja.js`, laskut ja kellonajat lauseina `arki.js`, erikoislaskut `taidot.js`, nettihaut `netti.js`, kirjoittaminen `luova.js` ja Python `python.js`. Koneella tehdyt tiedostot: `tietopankki.js` (`tools/make_tietopankki.py`), `sanat.js` (`tools/make_sanat.py`), `en.js` (`tools/make_en.js`) ja `kalevala.js` (`tools/make_kalevala.py`).
- Kun muutat ChatKPT:tä, aja `node tools/testaa_kpt.js`. Keskustelutestit ovat tiedostoissa `tools/tieto/testit.txt` ja `tools/tieto/arki.txt`, muoto `viesti > odotettu`. `node tools/testaa_arki.js 9000` keksii satunnaisia laskuja ja aikakysymyksiä kahdella kielellä ja laskee oikean vastauksen itse, joten se löytää virheitä, joita kukaan ei ole osannut kirjoittaa listaan. `node tools/testaa_sumea.js` sekoittaa sanoja ja kirjoitusvirheitä ja tarkistaa, ettei mikään kaadu. `node tools/testaa_konteksti.js` kysyy samat asiat eri aiheiden jälkeen ja näyttää, jos uusi kysymys sekoittuu edelliseen. `tools/kalibroi.js` laskee todennäköisyyden kertoimet uudestaan.
- Julkaistavassa versiossa `tools/niputa_kpt.py` yhdistää kansion `js/kpt/` neljäksi nipuksi. Ne tallentuvat netittä käyttöä varten vasta ensimmäisen avauksen jälkeen. Tässä repossa `js/kpt/` sisältää siis niput, ja käsin kirjoitetut osat ovat luettavina kansiossa `tools/kpt/`.
- Keskustelujen varasto ja hallintapyynnöt ovat tiedostossa `keskustelut.js`, testi `node tools/testaa_keskustelut.js`. ChatKPT ja Klaude käyttävät samaa näkymää (`sovellus.js`) ja samoja aivoja: `PHN.kpt.nyk` kertoo, kumpi on auki, ja muistit ovat `ph.kpt` ja `ph.klaude`.
- Klaude: luonne, valheet ja raja `klaude.js`, säännöt ja vastustaja `klaudepelit.js`. Lista `TOSI` kertoo aiheet, joista se ei valehtele. Jos lisäät tietoa herkästä aiheesta, tarkista, että sana on listalla. Testi: `node tools/testaa_klaudepelit.js`.
- Kuvantunnistus: `silma.js` laskee neljä pientä verkkoa itse ilman kirjastoja, ja painot ovat tiedostossa `silma.bin` (7,7 Mt, haetaan vasta ensimmäisestä kuvasta). `tools/make_silma.py` tekee ne Googlen malleista (Apache 2.0).
- Kotinäytön paikat ovat tallennuksessa `ph.koti`: `p` on sovellus ja sen `[sivu, kohta]`, `d` alarivi. Koodi on tiedostossa `js/puhelin.js`.
- Tietoiskut ovat tiedostossa `js/asiaa.js`. Jos lauseita muuttaa, ne pitää puhua uudestaan erillisellä puheohjelmalla. Päivän mainosten jako on funktiossa `U.adSet` (`js/stage.js`).
- Nettihaut ovat tiedostossa `js/kpt/netti.js`: `KPTN.tunnista` päättää, mistä haetaan, ja jokaisella lähteellä on oma funktio. Uusi lähde tarvitsee luvan selaimelta (CORS) ja lisenssin, joka sallii käytön. Testivastaukset eivät hae oikeaa nettiä.
- Oikea sää on tiedostossa `js/oikeasaa.js`. `GAME.saaLuku(aika,alue)` antaa asteet, pilvet, tuulen ja sateen, ja `o` kertoo, onko luku oikea vai pelin oma. `GAME.revo()` on revontulien voimakkuus 0–1. Myyntiauto ja sääveikkaus ovat tiedostossa `js/saatyo.js`.
- Valtuuston asiat ovat tiedostossa `js/valtuusto.js`. Uusi asia on yksi rivi taulussa `A`. Aja sen jälkeen `node tools/testaa_valtuusto.js`. Tunnusta ei saa muuttaa, koska pöytäkirja viittaa siihen. Oikeaan asiaan tarvitaan lähde, eikä ihmisten nimiä mainita.
- Kylän ykkönen ja talkookahvit ovat tiedostossa `js/ykkonen.js`. Vastustajan tapa on funktio `ta`, ja se valitsee ennen kuin pelaajan valintaa katsotaan. Aja muutosten jälkeen `node tools/testaa_kisat.js`.
- Pelin vauhti: hintakertoimet, tuplaukset ja hankkeiden kestot `js/data.js`, tasojen kokemusrajat `js/ilo.js`, löytöpaikat `js/loyto.js`. Mittaa muutokset: `node tools/alkusim.js 120 3` (ensimmäiset tunnit, 3 s välein yksi teko) ja `node tools/sim2.js 5 8 40` (5 × 8 min päivässä, 40 päivää).
- Puhelinpelit ovat tiedostossa `js/puhpelit.js`. Yhteinen runko antaa pelille olion `o`: pisteet `add`, hiukkaset `fx`, teksti `fl`, tärinä `sh` ja loppu `end`. Kappaleet tekee `tools/make_pelimusa.py`. Maailmat (taivas, maasto, ilma, hatut) piirtää `js/maailmat.js`: `o.w` on maailman numero 0–5, ja `o.taso()` siirtyy seuraavaan.
- Kylän ennätykset ja maailmojen taustakuvat ovat tiedostossa `js/ennatys.js`. Kilpailijoiden tulokset lasketaan tähtien rajoista, joten ne muuttuvat, jos rajat muuttuvat.
- Ei rakennusvaihetta: `index.html` lataa tiedostot `js/`-kansiosta järjestyksessä.
- Äänet: `audio/music` pelin kappaleet, `audio/radio` radion musiikki ja puhe, `audio/puhe` puhelut, `audio/soitto` soitto- ja ilmoitusäänet, `audio/ads` mainokset.
- Oikeita uutisia ja faktoja on vain ALE Uutisissa, tietovisassa ja Lakeus-sovelluksessa, ja niissä näkyy lähde. Lisäksi mainoksissa ja vaatteissa on oikeita paikallisia yrityksiä. Kaikki muu on keksittyä.
- Osa tiedostoista lisää toimintoja vasta tapahtumassa `load`. Jos niitä pitää täydentää, täydennyskin tehdään `load`-vaiheessa. `tools/nimet.py` huomaa, jos tämä unohtuu.
- Tyyliluokan ja toiminnon nimi saa olla käytössä vain yhdessä asiassa. Aja ennen julkaisua `tools/luokat.py` (luokat) ja `tools/nimet.py` (`U.`, `A.`, `P.` ja `G.`-nimet).
- Simulaatiot: `tools/sim2.js` koko peli, `tools/alkusim.js` ensimmäinen tunti, `tools/porsaat.js` porsaanreiät (tarvitsee tallennuksen), `tools/kellotesti.js` kello ja kauppiaat.
- Uusi mainosyritys: rivi ja piirros `js/oikeat.js`, ääni `audio/ads/<tunnus>.mp3`.
- `data-a="nimi:a:b"` kutsuu `A.nimi(a,b,elementti,tapahtuma)`. Elementti tulee aina viimeisten argumenttien perään, joten valinnainen parametri pitää tarkistaa (`typeof x==='string'`). `tools/napit.py` listaa napit, joissa näin voi käydä.
- `U.modal` pinoaa: napista ikkunan sisällä avattu uusi ikkuna menee päälle, muut jonoon. `U.alkuun` nollaa sivun sisäisen välilehden, kun sivu avataan.
