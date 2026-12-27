import type { Content } from './types';

export const sk: Content = {
  about: {
    title: 'WARICA | Delenie výdavkov zadarmo, bez reklám a registrácie',
    description:
      'Spoznajte WARICA, aplikáciu, ktorá po výlete alebo večeri ukáže, kto komu dlhuje. Deľte rovnakým dielom, pomerom alebo sumou, označujte zaplatené a zdieľajte výsledky odkazom.',
    heading: 'Kto komu koľko dlhuje?',
    lead: 'Stačí zapisovať, kto platil, a na konci všetko naraz vyrovnať. Delenie výdavkov zadarmo, bez reklám a bez účtu.',
    start: 'Použiť v prehliadači',
    screenResult: 'Výsledky, ktoré šípkami ukazujú, kto komu koľko platí',
    screenPayment: 'Výdavok rozdelený medzi osoby pomerom',
    featuresTitle: 'Čo dokáže',
    features: {
      settle: {
        title: 'Menej platieb',
        body: 'Aj keď každý niečo zaplatil, rozdiely sa započítajú. Nikdy nie je potrebných viac platieb ako počet osôb mínus jedna.',
      },
      fair: {
        title: 'Férové pre všetkých',
        body: 'Vynechajte tých, ktorí nepili, nechajte niekoho zaplatiť väčší diel alebo určte presné sumy. Volíte pri každom výdavku.',
      },
      exact: {
        title: 'Súčty, ktoré sedia',
        body: 'Zvyšok sa rozdelí do posledného centu a podiel každej osoby si môžete skontrolovať.',
      },
      link: {
        title: 'Priatelia aplikáciu nepotrebujú',
        body: 'Pošlite výsledky ako odkaz. Príjemcovia ho len otvoria v prehliadači.',
      },
      paid: {
        title: 'Prehľad o zaplatenom',
        body: 'Označujte vykonané platby. Platby ostatných sa tým nezmenia.',
      },
      abroad: {
        title: 'Funguje kdekoľvek',
        body: 'Pre každú udalosť vyberte jednu z viac ako 60 mien. Zapisovanie aj výpočet fungujú bez pripojenia.',
      },
    },
    stepsTitle: 'Tri kroky',
    steps: {
      members: 'Pridajte mená všetkých',
      payments: 'Zapisujte každý výdavok hneď',
      send: 'Pozrite si výsledky a pošlite ich priateľom',
    },
    privacyTitle: 'Vaše záznamy zostávajú vo vašom zariadení',
    privacyBody:
      'Mená a sumy sa nikdy neposielajú na server WARICA. Obsah zdieľaného odkazu je priamo v odkaze, takže ho vidia iba tí, ktorým ho dáte.',
    endTitle: 'Vyskúšajte to pri ďalšom účte',
  },
  support: {
    title: 'Časté otázky a podpora | WARICA',
    description:
      'Odpovede o používaní WARICA, o tom, kde sú vaše údaje, o zdieľaných odkazoch a menách a ako nás kontaktovať.',
    questions: {
      price: {
        q: 'Stojí to niečo alebo je potrebný účet?',
        a: 'Ani jedno. Nie sú tu ani reklamy, ani nákupy v aplikácii.',
      },
      friends: {
        q: 'Potrebujú aplikáciu aj moji priatelia?',
        a: 'Nie. Všetko môže zapisovať jedna osoba. Výsledky pošlite ako text alebo odkaz, ktorý sa otvorí v každom prehliadači.',
      },
      link: {
        q: 'Čo obsahuje zdieľaný odkaz?',
        a: 'Názov udalosti, celkovú sumu, počet osôb a výdavkov a kto komu dlhuje. Jednotlivé výdavky neobsahuje. Vidí ho každý, kto má odkaz, preto dávajte pozor, komu ho posielate. Obsah je priamo v odkaze a pri otvorení sa neposiela na server WARICA.',
      },
      data: {
        q: 'Kde sú moje údaje?',
        a: 'Iba vo vašom zariadení. S inými zariadeniami sa nesynchronizujú.',
      },
      split: {
        q: 'Môže jedna osoba zaplatiť viac ako ostatní?',
        a: 'Áno. V časti „Spôsob delenia“ zvoľte pomer alebo určte sumy. Pri určení súm si osoby s prázdnym poľom zvyšok rozdelia rovnakým dielom.',
      },
      currency: {
        q: 'Môžem používať iné meny?',
        a: 'Pre každú udalosť môžete zvoliť jednu menu. Vyberte ju na obrazovke Osoby pred zapísaním výdavkov. WARICA meny neprepočítava.',
      },
      next: {
        q: 'Ako ju použijem nabudúce?',
        a: 'Hore otvorte „Udalosti“ a zvoľte „Začať s rovnakými osobami“. Aktuálna udalosť zostane v zozname. Kruhová šípka hore vymaže iba výdavky aktuálnej udalosti.',
      },
      send: {
        q: 'Môžem z aplikácie poslať peniaze?',
        a: 'WARICA peniaze neprevádza. Pošlite ich sami platobnou aplikáciou alebo prevodom. Pri udalostiach v japonských jenoch môžete k výsledkom pripojiť odkaz so žiadosťou o platbu PayPay.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Problémy a nápady nahláste v GitHub Issues. Je to verejné miesto, preto neuvádzajte osobné údaje, ako sú mená alebo sumy.',
    contactLink: 'Otvoriť GitHub Issues',
  },
  privacy: {
    title: 'Zásady ochrany súkromia | WARICA',
    lead: 'WARICA funguje bez účtu a ukladá iba do vášho zariadenia. Nezhromažďuje osobné údaje ani ich neposiela na server.',
    heading: 'Ako sa s údajmi zaobchádza',
    sections: {
      collect: {
        title: '1. Zhromažďované údaje',
        body: 'Aplikácia nevyžaduje účet ani prihlásenie a nezhromažďuje osobné údaje, ako sú mená, e-mailové adresy, poloha, reklamné identifikátory alebo záznamy o používaní.',
      },
      storage: {
        title: '2. Kde sú údaje uložené',
        body: 'Názvy udalostí, mená osôb, výdavky a odkazy so žiadosťou o platbu PayPay sa ukladajú iba vo vašom zariadení. Nikdy sa automaticky neposielajú vývojárovi ani nikomu inému.',
      },
      external: {
        title: '3. Ďalšie služby',
        body: 'Zdieľaný odkaz obsahuje názov udalosti, celkovú sumu, počet osôb a výdavkov a kto komu dlhuje. Obsah je v odkaze za znakom „#“ a pri otvorení sa neposiela na náš server. Vidí ho každý, kto má odkaz. Zdieľanie výsledkov alebo otvorenie odkazu PayPay vás prenesie do ponuky zdieľania zariadenia, inej aplikácie alebo prehliadača iba vtedy, keď na to ťuknete. Tieto služby sa riadia vlastnými zásadami ochrany súkromia.',
      },
      remove: {
        title: '4. Mazanie údajov',
        body: 'Všetko uložené v zariadení môžete kedykoľvek zmazať vymazaním v aplikácii alebo jej odinštalovaním.',
      },
    },
  },
  guide: {
    step: 'Návod',
    example: 'Príklad: {event} ({members})',
    paidBy: 'Platí: {name}',
    byAll: 'Rozdelené medzi všetkých',
    bySome: 'Rozdelené medzi: {names}',
    transfers: 'Výsledok: počet platieb: {count}',
    start: 'Rozdeliť vlastný účet',
  },
  guides: {
    ryokou: {
      title: 'Ako rozdeliť náklady na cestu, keď každý niečo zaplatil',
      description:
        'Vy ste rezervovali hotel, kamarát zaplatil auto. Ako cestu vyrovnať naraz na konci, s príkladom výpočtu.',
      lead: 'Na ceste platia hotel, dopravu a jedlo rôzni ľudia. Namiesto vracania peňazí zakaždým všetko zapisujte a rozdiely vyrovnajte raz na konci. Znamená to menej platieb a menej počítania.',
      event: 'Dvojdňový výlet',
      people: {
        a: 'Nina',
        b: 'Jakub',
        c: 'Tomáš',
        d: 'Ema',
      },
      memos: {
        stay: 'Hotel',
        car: 'Požičané auto',
        drinks: 'Nápoje k večeri',
        lunch: 'Obed druhý deň',
      },
      note: 'Ema nepila, preto nie je zahrnutá v položke „Nápoje k večeri“.',
      sections: {
        first: {
          title: 'Tri kroky',
          body: '1. Keď niekto zaplatí, zapíšte kto, koľko, za čo a za koho.\n2. Po ceste od sumy, ktorú každý zaplatil, odpočítajte jeho podiel. Kto je v pluse, dostane peniaze; kto je v mínuse, dlhuje.\n3. Tí v mínuse platia tým v pluse, kým nie sú všetci na nule. Pri n osobách nikdy nie je potrebných viac ako n − 1 platieb.',
        },
        second: {
          title: 'Ako predísť sporom',
          body: 'Vynechajte osoby z výdavkov, ktoré sa ich netýkali. Urobiť to hneď pri zápise je spoľahlivejšie ako opravovať neskôr.\nNechajte si účtenky, kým nie je všetko vyrovnané, aby sa sumy ľahko overili.',
        },
      },
    },
    nomikai: {
      title: 'Ako rozdeliť účet, keď niektorí nepijú',
      description:
        'Niekto nepije, niekto príde neskoro. Ako večer rozdeliť férovo oddelením jedla, nápojov a druhého podniku.',
      lead: 'Rovnaké delenie je nevýhodné pre tých, ktorí nepili alebo prišli neskoro. Oddeľte jedlo od nápojov a prvý podnik od druhého a každú časť rozdeľte iba medzi účastníkov. Sumy sa potom ľahko vysvetlia.',
      event: 'Večer vonku',
      people: {
        a: 'Sofia',
        b: 'Ema',
        c: 'Jakub',
        d: 'Klára',
      },
      memos: {
        food: 'Jedlo v reštaurácii',
        drinks: 'Nápoje v reštaurácii',
        second: 'Druhý bar',
      },
      note: 'Ema nepila a Klára sa pridala až v druhom bare.',
      sections: {
        first: {
          title: 'Ako to rozdeliť',
          body: 'Jedlo rozdeľte medzi tých, ktorí jedli, a nápoje medzi tých, ktorí pili. Aj keď je účet iba jeden, zapísanie ako dvoch výdavkov dá rovnaký výsledok.\nDruhý bar berte ako samostatný výdavok pre tých, ktorí tam išli.',
        },
        second: {
          title: 'Uľahčenie pre organizátora',
          body: 'Povedzte, ako budete deliť, ešte pred príchodom účtu, a nebudete to musieť vysvetľovať.\nVýsledky pošlite v ten istý deň. Čím dlhšie čakáte, tým ťažšie sa o peniaze hovorí.',
        },
      },
    },
    keisha: {
      title: 'Delenie účtu pomerom, keď niekto platí viac',
      description:
        'Šéfka platí viac, nováčik menej. Ako rozdeliť účet pomerom, s príkladom výpočtu.',
      lead: 'Keď sa líšia príjmy alebo pozície, pomer môže byť férovejší ako rovnaké sumy. Najprv sa dohodnite na pomere a rovnaké pravidlo bude fungovať bez ohľadu na celkovú sumu.',
      event: 'Uvítacia večera',
      people: {
        a: 'Šéfka',
        b: 'Seniorka',
        c: 'Kolega',
        d: 'Nováčik',
      },
      memos: {
        dinner: 'Večera',
      },
      note: 'Pomer je šéfka 3, seniorka 2, kolega 2, nováčik 1. Účet zaplatila seniorka.',
      sections: {
        first: {
          title: 'Výpočet pomerom',
          body: '1. Každému priraďte číslo. Keď si nie ste istí, použite 2 pre bežný diel, 3 pre väčší a 1 pre menší.\n2. Celkovú sumu vydeľte súčtom čísel.\n3. Vynásobte číslom každej osoby. Vopred sa dohodnite, kto si vezme zvyšok.',
        },
        second: {
          title: 'Alebo určte niektoré sumy',
          body: 'Môžete tiež určiť sumu jednej osoby a zvyšok rozdeliť rovnakým dielom. Pevnú sumu odpočítajte od celku a vydeľte počtom zostávajúcich osôb.\nVo WARICA si pri každom výdavku môžete zvoliť ktorýkoľvek spôsob.',
        },
      },
    },
    hasuu: {
      title: 'Ako rozdeliť účet, ktorý sa nedá rozdeliť presne',
      description:
        'Kto zaplatí zvyšné centy? Ako riešiť sumy, ktoré sa nedajú rozdeliť presne, a ako overiť, že súčet sedí.',
      lead: 'Rozdeľte 10,00 medzi tri osoby: vyjde 3,33 na osobu a 0,01 zostane. Je to málo, ale keď to vynecháte, súčet už nesedí. Dohodnite sa, čo s tým, a stačí počítať raz.',
      event: 'Kaviareň',
      people: {
        a: 'Nina',
        b: 'Jakub',
        c: 'Tomáš',
      },
      memos: {
        cake: 'Torta',
      },
      note: 'Zvyšok pripadne osobám v poradí, v akom boli pridané, takže jednotku navyše platí Nina.',
      sections: {
        first: {
          title: 'Tri bežné spôsoby',
          body: 'Rozdeliť: niektorí platia o jednotku viac. Súčet vždy sedí. Tak to robí WARICA.\nUhradí to platca: všetkým sa zaokrúhli nadol a kto platil, vezme zvyšok.\nZaokrúhliť nahor: jednoduchšie pri vyberaní hotovosti. Najprv sa dohodnite, čo s prebytkom.',
        },
        second: {
          title: 'Kontrola výsledku',
          body: 'Spočítajte „zaplatené mínus podiel“ za všetkých a vždy vyjde nula. Ak nie, niekde sa stratil zvyšok.',
        },
      },
    },
  },
};
