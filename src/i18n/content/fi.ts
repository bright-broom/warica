import type { Content } from './types';

export const fi: Content = {
  about: {
    title: 'WARICA | Jaa kulut maksutta, ilman mainoksia ja tiliä',
    description:
      'Tutustu WARICAan, sovellukseen, joka näyttää matkan tai illallisen jälkeen, kuka on velkaa kenelle. Jaa tasan, suhteessa tai summina, seuraa maksettuja ja jaa tulokset linkillä.',
    heading: 'Kuka on velkaa kenelle ja paljonko?',
    lead: 'Kirjaa vain, kuka maksoi, ja tasaa kaikki kerralla lopuksi. Maksuton kulujen jako ilman mainoksia ja tiliä.',
    start: 'Käytä selaimessa',
    screenResult: 'Tasauksen tulos, jossa nuolet näyttävät, kuka maksaa kenelle ja kuinka paljon',
    screenPayment: 'Kulu, joka on jaettu henkilöiden kesken suhteessa',
    featuresTitle: 'Mitä sovellus tekee',
    features: {
      settle: {
        title: 'Vähemmän maksuja',
        body: 'Vaikka kaikki olisivat maksaneet jotain, erot kuitataan keskenään. Maksuja tarvitaan enintään yksi vähemmän kuin henkilöitä on.',
      },
      fair: {
        title: 'Reilu kaikille',
        body: 'Jätä pois ne, jotka eivät juoneet, anna jonkun maksaa suurempi osa tai määritä tarkat summat. Valitse jokaisen kulun kohdalla.',
      },
      exact: {
        title: 'Summat täsmäävät',
        body: 'Ylijäävä osa jaetaan viimeistä senttiä myöten, ja voit tarkistaa jokaisen osuuden.',
      },
      link: {
        title: 'Kirjatkaa yhdessä ilman sovellusta',
        body: 'Lähetä linkki, niin kaikki voivat lisätä kuluja selaimessa. Voit myös jakaa pelkän tuloksen.',
      },
      paid: {
        title: 'Seuraa maksettuja',
        body: 'Merkitse maksut maksetuiksi. Muiden maksut eivät muutu.',
      },
      abroad: {
        title: 'Toimii kaikkialla',
        body: 'Valitse jokaiselle tapahtumalle yksi yli 60 valuutasta. Kirjaaminen ja laskeminen toimivat ilman yhteyttä. Muussa valuutassa maksetut kulut voi muuntaa itse antamallasi kurssilla.',
      },
    },
    stepsTitle: 'Kolme vaihetta',
    steps: {
      members: 'Lisää kaikkien nimet',
      payments: 'Kirjaa jokainen kulu heti',
      send: 'Katso tulokset ja lähetä ne ystäville',
    },
    privacyTitle: 'Laitteellasi, kunnes jaat',
    privacyBody:
      'Nimiä ja summia ei lähetetä WARICAn palvelimelle, ennen kuin käytät toimintoa ”Kirjaa yhdessä”. Nämä tapahtumat tallennetaan salattuina, joten emme voi lukea niitä, ja ne poistetaan 90 päivän kuluttua viimeisestä muutoksesta.',
    endTitle: 'Kokeile seuraavan laskun kanssa',
  },
  support: {
    title: 'Usein kysyttyä ja tuki | WARICA',
    description:
      'Vastauksia WARICAn käytöstä, tietojen säilytyksestä, jakolinkeistä ja valuutoista sekä yhteydenotosta.',
    questions: {
      price: {
        q: 'Maksaako se jotain tai tarvitaanko tili?',
        a: 'Ei kumpaakaan. Sovelluksessa ei ole myöskään mainoksia eikä ostoja.',
      },
      friends: {
        q: 'Tarvitsevatko ystäväni sovelluksen?',
        a: 'Eivät. Lähetä linkki toiminnolla ”Kirjaa yhdessä”, niin he voivat lisätä kuluja selaimessa. Yksi henkilö voi myös kirjata kaiken ja lähettää tuloksen tekstinä tai linkkinä.',
      },
      link: {
        q: 'Mitä jakolinkki sisältää?',
        a: 'Tapahtuman nimen, kokonaissumman, henkilöiden ja kulujen määrän sekä sen, kuka on velkaa kenelle. Yksittäisiä kuluja siinä ei ole. Kuka tahansa linkin saanut näkee sisällön, joten mieti, kenelle lähetät sen. Sisältö on itse linkissä, eikä sitä lähetetä WARICAn palvelimelle avattaessa.',
      },
      data: {
        q: 'Missä tietoni säilytetään?',
        a: 'Laitteellasi. Vain tapahtumat, joissa käytät toimintoa ”Kirjaa yhdessä”, tallennetaan salattuina myös palvelimellemme ja pidetään samoina mukana olevilla laitteilla. Ne poistetaan palvelimelta 90 päivän kuluttua viimeisestä muutoksesta tai kun lopetat jakamisen kaikilta.',
      },
      split: {
        q: 'Voiko yksi henkilö maksaa muita enemmän?',
        a: 'Kyllä. Valitse kohdassa ”Jakotapa” suhde tai määritä summat. Kun määrität summat, tyhjäksi jätetyt jakavat loput tasan.',
      },
      currency: {
        q: 'Voinko käyttää muita valuuttoja?',
        a: 'Voit valita yhden valuutan tapahtumaa kohden. Valitse se Henkilöt-näytöllä ennen kulujen kirjaamista. Muussa valuutassa maksetut kulut voi muuntaa itse antamallasi kurssilla.',
      },
      next: {
        q: 'Miten käytän sitä seuraavalla kerralla?',
        a: 'Avaa ylhäältä ”Tapahtumat” ja valitse ”Aloita samoilla henkilöillä”. Nykyinen tapahtuma säilyy luettelossa. Ylhäällä oleva pyöreä nuoli tyhjentää vain nykyisen tapahtuman kulut.',
      },
      send: {
        q: 'Voinko lähettää rahaa sovelluksesta?',
        a: 'WARICA ei siirrä rahaa. Lähetä rahat itse maksusovelluksella tai tilisiirtona. Japanin jenejä käyttävissä tapahtumissa voit liittää tuloksiin PayPay-maksupyynnön.',
      },
    },
    contact: 'Yhteydenotto',
    contactBody:
      'Ilmoita ongelmista tai ideoista GitHub Issuesissa. Se on julkinen paikka, joten älä kirjoita henkilötietoja, kuten nimiä tai summia.',
    contactLink: 'Avaa GitHub Issues',
  },
  privacy: {
    title: 'Tietosuojakäytäntö | WARICA',
    lead: 'WARICA toimii ilman tiliä. Syöttämäsi tiedot tallennetaan laitteellesi. Vain tapahtumat, joissa käytät toimintoa ”Kirjaa yhdessä”, tallennetaan palvelimellemme salattuina.',
    heading: 'Tietojen käsittely',
    sections: {
      collect: {
        title: '1. Kerättävät tiedot',
        body: 'Sovellus ei vaadi tiliä eikä kirjautumista, eikä se kerää sähköpostiosoitteita, sijaintia, mainostunnisteita tai käyttölokeja. Kun käytät toimintoa ”Kirjaa yhdessä”, tallennamme kohdassa 2 kuvatun sisällön salattuna. Salausavain on vain kutsulinkissä, eikä sitä koskaan lähetetä palvelimelle, joten kehittäjä ei voi lukea sisältöä.',
      },
      storage: {
        title: '2. Missä tiedot säilytetään',
        body: 'Tapahtumien ja henkilöiden nimet, kulut ja PayPay-linkit tallennetaan laitteellesi. Vain tapahtumissa, joissa käytät toimintoa ”Kirjaa yhdessä”, tapahtuman nimi, henkilöiden nimet, valuutta, kulut ja tehdyt maksut salataan ja tallennetaan Cloudflare, Inc:n palvelimille (PayPay-linkkejä ei tallenneta). Kuka tahansa kutsulinkin saanut voi katsoa ja muokata niitä. IP-osoitettasi, joka välittyy palvelimelle yhteyden yhteydessä, käytetään vain väärinkäytön estämiseen, eikä WARICA tallenna sitä.',
      },
      external: {
        title: '3. Muut palvelut',
        body: 'Jakolinkki sisältää tapahtuman nimen, kokonaissumman, henkilöiden ja kulujen määrän sekä sen, kuka on velkaa kenelle. Sisältö on linkissä merkin ”#” jälkeen, eikä sitä lähetetä palvelimellemme avattaessa. Kuka tahansa linkin saanut näkee sen. Tulosten jakaminen tai PayPay-maksupyynnön avaaminen vie laitteen jakovalikkoon, toiseen sovellukseen tai selaimeen vain, kun napautat sitä. Nämä palvelut noudattavat omia tietosuojakäytäntöjään.',
      },
      remove: {
        title: '4. Tietojen poistaminen',
        body: 'Voit milloin tahansa poistaa kaiken laitteelle tallennetun tyhjentämällä tiedot sovelluksessa tai poistamalla sovelluksen. Palvelimella oleva sisältö poistetaan heti, kun valitset ”Lopeta kaikilta”, tai muuten 90 päivän kuluttua viimeisestä muutoksesta. Sovelluksen poistaminen ei poista sitä heti. Muiden laitteille jo päätyneet kopiot jäävät niille.',
      },
    },
  },
  guide: {
    step: 'Opas',
    example: 'Esimerkki: {event} ({members})',
    paidBy: 'Maksaja: {name}',
    byAll: 'Jaetaan kaikkien kesken',
    bySome: 'Jaetaan kesken: {names}',
    transfers: 'Tulos: maksujen määrä: {count}',
    start: 'Jaa oma laskusi',
  },
  guides: {
    ryokou: {
      title: 'Matkakulujen jakaminen, kun kaikki ovat maksaneet jotain',
      description:
        'Sinä varasit hotellin, ystävä maksoi auton. Näin tasaatte matkan kerralla lopuksi, laskuesimerkin kanssa.',
      lead: 'Matkalla eri ihmiset maksavat hotellin, kyydit ja ruoan. Sen sijaan, että maksaisitte takaisin joka kerta, kirjatkaa kaikki ja tasatkaa erot kerran lopuksi. Maksuja ja laskemista on vähemmän.',
      event: 'Kahden päivän matka',
      people: {
        a: 'Aino',
        b: 'Eetu',
        c: 'Leo',
        d: 'Helmi',
      },
      memos: {
        stay: 'Hotelli',
        car: 'Vuokra-auto',
        drinks: 'Illallisen juomat',
        lunch: '2. päivän lounas',
      },
      note: 'Helmi ei juonut, joten hän ei ole mukana kohdassa ”Illallisen juomat”.',
      sections: {
        first: {
          title: 'Kolme vaihetta',
          body: '1. Kun joku maksaa, kirjatkaa kuka maksoi, kuinka paljon, mistä ja keiden puolesta.\n2. Matkan jälkeen vähentäkää kunkin maksamasta summasta hänen osuutensa. Plussalla olevat saavat rahaa takaisin, miinuksella olevat ovat velkaa.\n3. Miinuksella olevat maksavat plussalla oleville, kunnes kaikki ovat nollassa. Kun henkilöitä on n, maksuja tarvitaan enintään n − 1.',
        },
        second: {
          title: 'Riitojen välttäminen',
          body: 'Jättäkää henkilöt pois kuluista, joissa he eivät olleet mukana. On varmempaa tehdä se kirjattaessa kuin korjata jälkikäteen.\nSäilyttäkää kuitit, kunnes kaikki on tasattu, niin summat on helppo tarkistaa.',
        },
      },
    },
    nomikai: {
      title: 'Laskun jakaminen, kun kaikki eivät juo',
      description:
        'Osa ei juo ja osa tulee myöhässä. Näin jaatte illan reilusti erottamalla ruoat, juomat ja toisen paikan.',
      lead: 'Tasajako on epäreilu niille, jotka eivät juoneet tai tulivat myöhässä. Erottakaa ruoat juomista ja ensimmäinen paikka toisesta, ja jakakaa kukin osa vain mukana olleiden kesken. Silloin summat on helppo perustella.',
      event: 'Ilta ulkona',
      people: {
        a: 'Venla',
        b: 'Helmi',
        c: 'Eetu',
        d: 'Iida',
      },
      memos: {
        food: 'Ravintolan ruoat',
        drinks: 'Ravintolan juomat',
        second: 'Toinen baari',
      },
      note: 'Helmi ei juonut, ja Iida liittyi mukaan toisessa baarissa.',
      sections: {
        first: {
          title: 'Näin jaatte',
          body: 'Jakakaa ruoat syöneiden kesken ja juomat juoneiden kesken. Vaikka lasku olisi yksi, kahdeksi kuluksi kirjaaminen antaa saman tuloksen.\nKäsitelkää toinen baari erillisenä kuluna niille, jotka olivat mukana.',
        },
        second: {
          title: 'Helpompaa järjestäjälle',
          body: 'Kerro jakotapa ennen laskun tuloa, niin sitä ei tarvitse selittää jälkikäteen.\nLähetä tulokset samana päivänä. Mitä kauemmin odotat, sitä vaikeampi on pyytää.',
        },
      },
    },
    keisha: {
      title: 'Laskun jakaminen suhteessa, kun joku maksaa enemmän',
      description:
        'Pomo maksaa enemmän, uusi tulokas vähemmän. Näin jaatte laskun suhteessa, laskuesimerkin kanssa.',
      lead: 'Kun tulot tai roolit eroavat, suhde voi tuntua tasajakoa reilummalta. Sopikaa ensin suhteesta, niin sama sääntö toimii, oli loppusumma mikä tahansa.',
      event: 'Tervetuliaisillallinen',
      people: {
        a: 'Pomo',
        b: 'Konkari',
        c: 'Kollega',
        d: 'Tulokas',
      },
      memos: {
        dinner: 'Illallinen',
      },
      note: 'Suhde on pomo 3, konkari 2, kollega 2 ja tulokas 1. Konkari maksoi laskun.',
      sections: {
        first: {
          title: 'Laskeminen suhteessa',
          body: '1. Antakaa jokaiselle luku. Jos epäröitte, käyttäkää tavalliselle osuudelle lukua 2, suuremmalle 3 ja pienemmälle 1.\n2. Jakakaa loppusumma lukujen summalla.\n3. Kertokaa kunkin luvulla. Sopikaa etukäteen, kuka ottaa ylijäävän osan.',
        },
        second: {
          title: 'Tai kiinnittäkää osa summista',
          body: 'Voitte myös kiinnittää yhden henkilön summan ja jakaa loput tasan. Vähentäkää kiinteä summa loppusummasta ja jakakaa jäljellä olevien henkilöiden määrällä.\nWARICAssa voit valita kumman tahansa tavan jokaiselle kululle.',
        },
      },
    },
    hasuu: {
      title: 'Laskun jakaminen, kun se ei mene tasan',
      description:
        'Kuka maksaa ylijäävät sentit? Tapoja käsitellä summia, jotka eivät mene tasan, ja miten tarkistaa, että loppusumma on oikein.',
      lead: 'Kun 10,00 jaetaan kolmelle, kukin maksaa 3,33 ja yli jää 0,01. Summa on pieni, mutta jos sen unohtaa, loppusumma ei enää täsmää. Sopikaa, miten se hoidetaan, niin riittää laskea kerran.',
      event: 'Kahvila',
      people: {
        a: 'Aino',
        b: 'Eetu',
        c: 'Leo',
      },
      memos: {
        cake: 'Kakku',
      },
      note: 'Ylijäävä osa menee henkilöille lisäysjärjestyksessä, joten Aino maksaa ylimääräisen yksikön.',
      sections: {
        first: {
          title: 'Kolme tavallista tapaa',
          body: 'Jakaminen: osa maksaa yhden yksikön enemmän. Loppusumma täsmää aina. Näin WARICA toimii.\nMaksaja kattaa: kaikkien osuus pyöristetään alaspäin, ja maksaja ottaa loput.\nPyöristys ylöspäin: helpompaa, kun kerätään käteistä. Sopikaa ensin, mitä ylimääräisellä tehdään.',
        },
        second: {
          title: 'Tuloksen tarkistaminen',
          body: 'Laskekaa yhteen kaikkien ”maksettu miinus osuus”, ja tulos on aina nolla. Jos ei ole, ylijäävä osa on kadonnut johonkin matkan varrella.',
        },
      },
    },
  },
};
