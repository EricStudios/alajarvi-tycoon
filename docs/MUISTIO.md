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

## PR 11 – sisätilat, kovat kelit, varkaat, viisaampi ChatKPT ja uudet puhelinpelit

**ChatKPT ymmärtää**
- Sovellus tuntee 583 yleistä kysymystä ja yli 3 000 tapaa kysyä ne: jutustelua, tunteita, ruokaa, koulua, tiedettä, Suomea, arkea ja hupsuttelua.
- Se korjaa itse kirjoitusvirheet, puhekielen, puuttuvat pisteet, oudot välit, hymiöt ja toistuvat kirjaimet.
- Jokaiselle tulkinnalle lasketaan todennäköisyys. Yli 72 prosentin varmuudella se vastaa suoraan, 15–72 prosentilla se kysyy ”Tarkoititko tätä?” ja alle sen se myöntää, ettei ymmärtänyt.
- Myös vastaus tulkitaan: joo, juu, emmä, ehkä, ”se toinen” ja monta muuta. Kun pelaaja vahvistaa arvauksen, sovellus muistaa sen ja vastaa ensi kerralla suoraan.
- Se osaa laskut, prosentit, yksiköt, päivämäärät ja kysymykset omasta pelistä, esimerkiksi mihin rahat kannattaa laittaa.
- Aiheet-sivulla näkyy, montako kysymystä on löytynyt. Rajoilta 10–500 saa kahvia ja muikkuja.
- Ristinolla, kivi-paperi-sakset, luvun arvaus, 18 arvoitusta, vitsejä, tarinoita ja runoja.
- Jos viesti kertoo hädästä, sovellus antaa oikean auttavan numeron eikä vitsaile. Mitään viestejä ei lähetetä puhelimesta.

**Puhelinpelit uusiksi**
- Kaikissa kahdeksassa pelissä on nyt tauko, tähdet ja ennätys näkyvissä pelin aikana sekä lopussa tieto, paljonko seuraavaan tähteen puuttuu.
- Muikkumato liukuu, kultamuikku antaa viisi pistettä ja kiviä ilmestyy. Kukkolennossa kerätään munkkeja, ja päivä vaihtuu yöksi. Munkkitorni nousee kylästä tähtiin. Hirvihypyssä on mustikoita ja kilometritauluja.
- Pullapari on aikapeli, jossa pöydät suurenevat. Koiraspotissa on putki ja kultakoira. Angry Pigsissä on kolme erilaista possua ja räjähtävä laatikko. Pulla 2048:ssa saa perua yhden siirron.
- Päivän peli vaihtuu joka päivä ja maksaa kerran tuplana.
- Jokaisella pelillä on oma kappale, joka kiihtyy pisteiden mukana. Kolme tähteä tuo kappaleen soittoääneksi.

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

## Ideat jonossa
- Postikortin voi lähettää kyläläiselle, joka vastaa
- Oma radiokanava, jonka soittolistan pelaaja kokoaa
- Kylien välinen talkoohaaste yhteistä tavoitetta varten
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
- ChatKPT: kysymykset ja vastaukset ovat tiedostoissa `js/kpttieto*.js`, muoto `Kysymys|muoto|muoto=vastaus//vastaus`. Päättely on tiedostossa `js/paattely.js` ja näkymä tiedostossa `js/kpt.js`. Kun lisäät kysymyksiä, aja `node tools/testaa_kpt.js` ja tarvittaessa `tools/kalibroi.js`, joka laskee todennäköisyyden kertoimet `P.KK` uudestaan.
- Puhelinpelit ovat tiedostossa `js/puhpelit.js`. Yhteinen runko antaa pelille olion `o`: pisteet `add`, hiukkaset `fx`, teksti `fl`, tärinä `sh` ja loppu `end`. Kappaleet tekee `tools/make_pelimusa.py`.
- Ei rakennusvaihetta: `index.html` lataa tiedostot `js/`-kansiosta järjestyksessä.
- Äänet: `audio/music` pelin kappaleet, `audio/radio` radion musiikki ja puhe, `audio/puhe` puhelut, `audio/soitto` soitto- ja ilmoitusäänet, `audio/ads` mainokset.
- Oikeita uutisia ja faktoja on vain ALE Uutisissa, tietovisassa ja Lakeus-sovelluksessa, ja niissä näkyy lähde. Lisäksi mainoksissa ja vaatteissa on oikeita paikallisia yrityksiä. Kaikki muu on keksittyä.
- Osa tiedostoista lisää toimintoja vasta tapahtumassa `load`. Jos niitä pitää täydentää, täydennyskin tehdään `load`-vaiheessa. `tools/nimet.py` huomaa, jos tämä unohtuu.
- Tyyliluokan ja toiminnon nimi saa olla käytössä vain yhdessä asiassa. Aja ennen julkaisua `tools/luokat.py` (luokat) ja `tools/nimet.py` (`U.`, `A.`, `P.` ja `G.`-nimet).
- Simulaatiot: `tools/sim2.js` koko peli, `tools/alkusim.js` ensimmäinen tunti, `tools/porsaat.js` porsaanreiät (tarvitsee tallennuksen), `tools/kellotesti.js` kello ja kauppiaat.
- Uusi mainosyritys: rivi ja piirros `js/oikeat.js`, ääni `audio/ads/<tunnus>.mp3`.
- `data-a="nimi:a:b"` kutsuu `A.nimi(a,b,elementti,tapahtuma)`. Elementti tulee aina viimeisten argumenttien perään, joten valinnainen parametri pitää tarkistaa (`typeof x==='string'`). `tools/napit.py` listaa napit, joissa näin voi käydä.
- `U.modal` pinoaa: napista ikkunan sisällä avattu uusi ikkuna menee päälle, muut jonoon. `U.alkuun` nollaa sivun sisäisen välilehden, kun sivu avataan.
