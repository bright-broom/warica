import type { Content } from './types';

export const sl: Content = {
  about: {
    title: 'WARICA | Brezplačna delitev stroškov brez oglasov in registracije',
    description:
      'Spoznajte WARICA, aplikacijo, ki po izletu ali večerji pokaže, kdo komu dolguje. Delite enako, v razmerju ali po zneskih, označujte plačano in rezultate delite s povezavo.',
    heading: 'Kdo komu koliko dolguje?',
    lead: 'Samo zabeležite, kdo je plačal, in na koncu vse poravnajte naenkrat. Brezplačna delitev stroškov, brez oglasov in brez računa.',
    start: 'Uporabi v brskalniku',
    screenResult: 'Rezultati, ki s puščicami kažejo, kdo komu koliko plača',
    screenPayment: 'Strošek, razdeljen med osebe v razmerju',
    featuresTitle: 'Kaj zmore',
    features: {
      settle: {
        title: 'Manj plačil',
        body: 'Tudi če je vsak nekaj plačal, se razlike poračunajo. Nikoli ni potrebnih več plačil, kot je število oseb minus ena.',
      },
      fair: {
        title: 'Pošteno za vse',
        body: 'Izpustite tiste, ki niso pili, pustite komu plačati večji delež ali določite natančne zneske. Izberete pri vsakem strošku.',
      },
      exact: {
        title: 'Vsote, ki se ujemajo',
        body: 'Preostanek se razdeli do zadnjega centa, delež vsake osebe pa lahko preverite.',
      },
      link: {
        title: 'Beležite skupaj, brez aplikacije',
        body: 'Pošljite povezavo in vsi lahko dodajajo stroške v brskalniku. Delite lahko tudi samo rezultat.',
      },
      paid: {
        title: 'Pregled nad plačanim',
        body: 'Označite opravljena plačila. Plačila drugih se pri tem ne spremenijo.',
      },
      abroad: {
        title: 'Deluje povsod',
        body: 'Za vsak dogodek izberite eno od več kot 60 valut. Beleženje in izračun delujeta brez povezave. Stroške, plačane v drugi valuti, lahko preračunate po tečaju, ki ga vnesete.',
      },
    },
    stepsTitle: 'Trije koraki',
    steps: {
      members: 'Dodajte imena vseh',
      payments: 'Vsak strošek zabeležite sproti',
      send: 'Oglejte si rezultate in jih pošljite prijateljem',
    },
    privacyTitle: 'V vaši napravi, dokler ne delite',
    privacyBody:
      'Imena in zneski se ne pošljejo v strežnik WARICA, dokler ne uporabite možnosti »Beležite skupaj«. Ti dogodki so shranjeni šifrirano, zato jih ne moremo brati, in se izbrišejo 90 dni po zadnji spremembi.',
    endTitle: 'Preizkusite pri naslednjem računu',
  },
  support: {
    title: 'Pogosta vprašanja in pomoč | WARICA',
    description:
      'Odgovori o uporabi WARICA, o tem, kje so vaši podatki, o deljenih povezavah in valutah ter o tem, kako stopiti v stik.',
    questions: {
      price: {
        q: 'Ali kaj stane ali potrebujem račun?',
        a: 'Ne eno ne drugo. Tudi oglasov ali nakupov v aplikaciji ni.',
      },
      friends: {
        q: 'Ali moji prijatelji potrebujejo aplikacijo?',
        a: 'Ne. Pošljite povezavo z možnostjo »Beležite skupaj« in stroške bodo lahko dodajali v brskalniku. Vse lahko zabeleži tudi ena oseba in rezultat pošlje kot besedilo ali povezavo.',
      },
      link: {
        q: 'Kaj vsebuje deljena povezava?',
        a: 'Ime dogodka, skupni znesek, število oseb in stroškov ter kdo komu dolguje. Posameznih stroškov ne vsebuje. Vidi jo lahko vsak, ki ima povezavo, zato pazite, komu jo pošljete. Vsebina je v sami povezavi in se ob odprtju ne pošlje na strežnik WARICA.',
      },
      data: {
        q: 'Kje so moji podatki?',
        a: 'V vaši napravi. Samo dogodki, pri katerih uporabite možnost »Beležite skupaj«, se šifrirano shranijo tudi v naš strežnik in ostajajo enaki v pridruženih napravah. Iz strežnika se izbrišejo 90 dni po zadnji spremembi ali ko končate deljenje za vse.',
      },
      split: {
        q: 'Ali lahko ena oseba plača več kot druge?',
        a: 'Da. V razdelku »Način delitve« izberite razmerje ali določite zneske. Pri določenih zneskih si osebe s praznim poljem preostanek razdelijo enako.',
      },
      currency: {
        q: 'Ali lahko uporabljam druge valute?',
        a: 'Za vsak dogodek lahko izberete eno valuto. Izberite jo na zaslonu Osebe, preden zabeležite stroške. Stroške, plačane v drugi valuti, lahko preračunate po tečaju, ki ga vnesete.',
      },
      next: {
        q: 'Kako jo uporabim naslednjič?',
        a: 'Zgoraj odprite »Dogodki« in izberite »Začni z istimi osebami«. Trenutni dogodek ostane na seznamu. Krožna puščica zgoraj počisti samo stroške trenutnega dogodka.',
      },
      send: {
        q: 'Ali lahko iz aplikacije pošljem denar?',
        a: 'WARICA ne prenaša denarja. Pošljite ga sami s plačilno aplikacijo ali nakazilom. Pri dogodkih v japonskih jenih lahko rezultatom priložite povezavo z zahtevkom PayPay.',
      },
    },
    contact: 'Stik',
    contactBody:
      'Težave in zamisli sporočite v GitHub Issues. To je javno mesto, zato ne navajajte osebnih podatkov, kot so imena ali zneski.',
    contactLink: 'Odpri GitHub Issues',
  },
  privacy: {
    title: 'Pravilnik o zasebnosti | WARICA',
    lead: 'WARICA deluje brez računa. Vaši vnosi se shranijo v vaši napravi. Samo dogodki, pri katerih uporabite možnost »Beležite skupaj«, se shranijo v naš strežnik, in sicer šifrirano.',
    heading: 'Kako ravnamo s podatki',
    sections: {
      collect: {
        title: '1. Podatki, ki jih zbiramo',
        body: 'Aplikacija ne potrebuje računa ali prijave in ne zbira e-poštnih naslovov, lokacije, oglaševalskih identifikatorjev ali dnevnikov uporabe. Ko uporabite možnost »Beležite skupaj«, vsebino, opisano v 2. točki, shranimo šifrirano. Šifrirni ključ je samo v povezavi z vabilom in se nikoli ne pošlje v strežnik, zato razvijalec vsebine ne more brati.',
      },
      storage: {
        title: '2. Kje so podatki shranjeni',
        body: 'Imena dogodkov in oseb, stroški in povezave PayPay se shranijo v vaši napravi. Samo pri dogodkih, pri katerih uporabite možnost »Beležite skupaj«, se ime dogodka, imena oseb, valuta, stroški in opravljena plačila šifrirajo in shranijo v strežnikih podjetja Cloudflare, Inc. (povezave PayPay niso vključene). Vsak, ki ima povezavo z vabilom, jih lahko vidi in ureja. Vaš naslov IP, ki ob vsaki povezavi doseže strežnik, se uporablja samo za preprečevanje zlorab in ga WARICA ne shranjuje.',
      },
      external: {
        title: '3. Druge storitve',
        body: 'Deljena povezava vsebuje ime dogodka, skupni znesek, število oseb in stroškov ter kdo komu dolguje. Vsebina je v povezavi za znakom »#« in se ob odprtju ne pošlje na naš strežnik. Vidi jo lahko vsak, ki ima povezavo. Deljenje rezultatov ali odpiranje povezave PayPay vas preusmeri v meni za deljenje naprave, drugo aplikacijo ali brskalnik samo, ko tapnete. Te storitve upoštevajo svoje pravilnike o zasebnosti.',
      },
      remove: {
        title: '4. Brisanje podatkov',
        body: 'Vse, kar je shranjeno v napravi, lahko kadar koli izbrišete tako, da počistite podatke v aplikaciji ali aplikacijo odstranite. Vsebina v strežniku se izbriše takoj, ko izberete »Končaj za vse«, sicer pa 90 dni po zadnji spremembi. Odstranitev aplikacije je ne izbriše takoj. Kopije, ki so že prispele v naprave drugih, tam ostanejo.',
      },
    },
  },
  guide: {
    step: 'Vodnik',
    example: 'Primer: {event} ({members})',
    paidBy: 'Plačnik: {name}',
    byAll: 'Razdeljeno med vse',
    bySome: 'Razdeljeno med: {names}',
    transfers: 'Rezultat: število plačil: {count}',
    start: 'Razdeli svoj račun',
  },
  guides: {
    ryokou: {
      title: 'Kako razdeliti stroške potovanja, ko je vsak nekaj plačal',
      description:
        'Vi ste rezervirali hotel, prijatelj je plačal avto. Kako potovanje poravnati naenkrat na koncu, s primerom izračuna.',
      lead: 'Na potovanju hotel, prevoz in hrano plačajo različni ljudje. Namesto da si denar vsakič vračate, vse zabeležite in razlike poravnajte enkrat na koncu. To pomeni manj plačil in manj računanja.',
      event: 'Dvodnevni izlet',
      people: {
        a: 'Zala',
        b: 'Luka',
        c: 'Jan',
        d: 'Ema',
      },
      memos: {
        stay: 'Hotel',
        car: 'Najem avta',
        drinks: 'Pijača pri večerji',
        lunch: 'Kosilo drugi dan',
      },
      note: 'Ema ni pila, zato ni vključena v »Pijača pri večerji«.',
      sections: {
        first: {
          title: 'Trije koraki',
          body: '1. Ko nekdo plača, zabeležite kdo, koliko, za kaj in za koga.\n2. Po potovanju od zneska, ki ga je vsak plačal, odštejte njegov delež. Kdor je v plusu, dobi denar; kdor je v minusu, ga dolguje.\n3. Tisti v minusu plačajo tistim v plusu, dokler niso vsi na ničli. Pri n osebah nikoli ni potrebnih več kot n − 1 plačil.',
        },
        second: {
          title: 'Kako se izogniti prepirom',
          body: 'Izpustite osebe pri stroških, ki jih ne zadevajo. To je zanesljiveje storiti ob beleženju kot popravljati pozneje.\nRačune shranite, dokler ni vse poravnano, da zneske zlahka preverite.',
        },
      },
    },
    nomikai: {
      title: 'Kako razdeliti račun, ko nekateri ne pijejo',
      description:
        'Nekdo ne pije, nekdo pride pozneje. Kako pošteno razdeliti večer z ločevanjem hrane, pijače in drugega lokala.',
      lead: 'Enaka delitev je slaba za tiste, ki niso pili ali so prišli pozno. Ločite hrano od pijače in prvi lokal od drugega ter vsak del razdelite samo med udeležence. Zneske je potem lahko pojasniti.',
      event: 'Večer zunaj',
      people: {
        a: 'Sara',
        b: 'Ema',
        c: 'Luka',
        d: 'Nika',
      },
      memos: {
        food: 'Hrana v restavraciji',
        drinks: 'Pijača v restavraciji',
        second: 'Drugi bar',
      },
      note: 'Ema ni pila, Nika pa se je pridružila v drugem baru.',
      sections: {
        first: {
          title: 'Kako razdeliti',
          body: 'Hrano razdelite med tiste, ki so jedli, pijačo pa med tiste, ki so pili. Tudi pri enem samem računu beleženje dveh stroškov da enak rezultat.\nDrugi bar obravnavajte kot ločen strošek za tiste, ki so šli zraven.',
        },
        second: {
          title: 'Lažje za organizatorja',
          body: 'Povejte, kako boste delili, preden pride račun, in pozneje ne bo treba pojasnjevati.\nRezultate pošljite še isti dan. Dlje ko čakate, težje je prositi.',
        },
      },
    },
    keisha: {
      title: 'Delitev računa v razmerju, ko nekdo plača več',
      description:
        'Šefinja plača več, novinec manj. Kako razdeliti račun v razmerju, s primerom izračuna.',
      lead: 'Ko se prihodki ali položaji razlikujejo, je razmerje lahko pravičnejše od enakih zneskov. Najprej se dogovorite o razmerju in isto pravilo bo delovalo ne glede na skupni znesek.',
      event: 'Večerja dobrodošlice',
      people: {
        a: 'Šefinja',
        b: 'Izkušena',
        c: 'Sodelavec',
        d: 'Novinec',
      },
      memos: {
        dinner: 'Večerja',
      },
      note: 'Razmerje je šefinja 3, izkušena sodelavka 2, sodelavec 2, novinec 1. Račun je plačala izkušena sodelavka.',
      sections: {
        first: {
          title: 'Izračun v razmerju',
          body: '1. Vsakomur določite številko. Če niste prepričani, uporabite 2 za običajen delež, 3 za večjega in 1 za manjšega.\n2. Skupni znesek delite z vsoto številk.\n3. Pomnožite s številko vsake osebe. Vnaprej se dogovorite, kdo prevzame preostanek.',
        },
        second: {
          title: 'Ali določite nekatere zneske',
          body: 'Določite lahko tudi znesek ene osebe, preostanek pa razdelite enako. Določeni znesek odštejte od skupnega in delite s številom preostalih oseb.\nV WARICA lahko pri vsakem strošku izberete kateri koli način.',
        },
      },
    },
    hasuu: {
      title: 'Kako razdeliti račun, ki se ne deli natančno',
      description:
        'Kdo plača preostale cente? Kako ravnati z zneski, ki se ne delijo natančno, in kako preveriti, ali je vsota pravilna.',
      lead: 'Razdelite 10,00 med tri osebe: vsaka plača 3,33, ostane pa 0,01. Malo je, a če to izpustite, se vsota ne ujema več. Dogovorite se, kaj storiti, in računali boste samo enkrat.',
      event: 'Kavarna',
      people: {
        a: 'Zala',
        b: 'Luka',
        c: 'Jan',
      },
      memos: {
        cake: 'Torta',
      },
      note: 'Preostanek dobijo osebe v vrstnem redu dodajanja, zato dodatno enoto plača Zala.',
      sections: {
        first: {
          title: 'Trije pogosti načini',
          body: 'Razdelitev: nekateri plačajo eno enoto več. Vsota se vedno ujema. Tako dela WARICA.\nPokrije plačnik: vsem se zaokroži navzdol, preostanek pa prevzame tisti, ki je plačal.\nZaokroževanje navzgor: lažje pri zbiranju gotovine. Najprej se dogovorite, kaj s presežkom.',
        },
        second: {
          title: 'Preverjanje rezultata',
          body: 'Seštejte »plačano minus delež« za vse in vedno dobite nič. Če ne, se je nekje izgubil preostanek.',
        },
      },
    },
  },
};
