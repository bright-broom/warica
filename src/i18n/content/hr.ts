import type { Content } from './types';

export const hr: Content = {
  about: {
    title: 'WARICA | Besplatna podjela troškova bez oglasa i registracije',
    description:
      'Upoznajte WARICA, aplikaciju koja nakon putovanja ili večere pokazuje tko kome duguje. Dijelite jednako, omjerom ili po iznosu, označite što je plaćeno i podijelite rezultate poveznicom.',
    heading: 'Tko kome koliko duguje?',
    lead: 'Samo zabilježite tko je platio i na kraju sve podmirite odjednom. Besplatna podjela troškova, bez oglasa i bez računa.',
    start: 'Koristi u pregledniku',
    screenResult: 'Rezultati koji strelicama pokazuju tko kome koliko plaća',
    screenPayment: 'Trošak podijeljen među osobama omjerom',
    featuresTitle: 'Što može',
    features: {
      settle: {
        title: 'Manje plaćanja',
        body: 'Čak i kad je svatko nešto platio, razlike se prebijaju. Nikad ne treba više plaćanja od broja osoba minus jedan.',
      },
      fair: {
        title: 'Pošteno za sve',
        body: 'Izostavite one koji nisu pili, dopustite nekome da plati veći dio ili odredite točne iznose. Birate za svaki trošak.',
      },
      exact: {
        title: 'Zbrojevi koji se slažu',
        body: 'Ostatak se raspoređuje do posljednjeg centa, a udio svake osobe možete provjeriti.',
      },
      link: {
        title: 'Bilježite zajedno, bez aplikacije',
        body: 'Pošaljite poveznicu i svi mogu dodavati troškove u pregledniku. Možete podijeliti i samo rezultat.',
      },
      paid: {
        title: 'Pratite što je plaćeno',
        body: 'Označite obavljena plaćanja. Plaćanja ostalih time se ne mijenjaju.',
      },
      abroad: {
        title: 'Radi svugdje',
        body: 'Za svaki događaj odaberite jednu od više od 60 valuta. Bilježenje i računanje rade bez veze. Troškovi plaćeni u drugoj valuti mogu se preračunati po tečaju koji sami unesete.',
      },
    },
    stepsTitle: 'Tri koraka',
    steps: {
      members: 'Dodajte imena svih',
      payments: 'Zabilježite svaki trošak odmah',
      send: 'Pogledajte rezultate i pošaljite ih prijateljima',
    },
    privacyTitle: 'Na vašem uređaju dok ne podijelite',
    privacyBody:
      'Imena i iznosi ne šalju se na poslužitelj WARICA dok ne upotrijebite „Bilježite zajedno”. Ti se događaji spremaju šifrirano, pa ih ne možemo čitati, i brišu 90 dana nakon zadnje promjene.',
    endTitle: 'Isprobajte uz sljedeći račun',
  },
  support: {
    title: 'Česta pitanja i podrška | WARICA',
    description:
      'Odgovori o korištenju aplikacije WARICA, o tome gdje su vaši podaci, o podijeljenim poveznicama i valutama te o tome kako nam se javiti.',
    questions: {
      price: {
        q: 'Košta li što ili treba račun?',
        a: 'Ni jedno ni drugo. Nema ni oglasa ni kupnji unutar aplikacije.',
      },
      friends: {
        q: 'Trebaju li moji prijatelji aplikaciju?',
        a: 'Ne. Pošaljite poveznicu putem opcije „Bilježite zajedno” i moći će dodavati troškove u pregledniku. Sve može zabilježiti i jedna osoba te rezultat poslati kao tekst ili poveznicu.',
      },
      link: {
        q: 'Što sadrži podijeljena poveznica?',
        a: 'Naziv događaja, ukupni iznos, broj osoba i troškova te tko kome duguje. Ne sadrži pojedinačne troškove. Može je vidjeti svatko tko ima poveznicu, pa pazite kome je šaljete. Sadržaj je u samoj poveznici i pri otvaranju se ne šalje na poslužitelj WARICA.',
      },
      data: {
        q: 'Gdje su moji podaci?',
        a: 'Na vašem uređaju. Samo se događaji za koje upotrijebite „Bilježite zajedno” šifrirano spremaju i na naš poslužitelj te ostaju jednaki na pridruženim uređajima. S poslužitelja se brišu 90 dana nakon zadnje promjene ili kad završite dijeljenje za sve.',
      },
      split: {
        q: 'Može li jedna osoba platiti više od ostalih?',
        a: 'Da. Pod „Način podjele” odaberite omjer ili odredite iznose. Kad određujete iznose, osobe s praznim poljem ostatak dijele jednako.',
      },
      currency: {
        q: 'Mogu li koristiti druge valute?',
        a: 'Za svaki događaj možete odabrati jednu valutu. Odaberite je na zaslonu Osobe prije bilježenja troškova. Troškovi plaćeni u drugoj valuti mogu se preračunati po tečaju koji sami unesete.',
      },
      next: {
        q: 'Kako je koristiti sljedeći put?',
        a: 'Na vrhu otvorite „Događaji” i odaberite „Započni s istim osobama”. Trenutačni događaj ostaje na popisu. Kružna strelica na vrhu čisti samo troškove trenutačnog događaja.',
      },
      send: {
        q: 'Mogu li slati novac iz aplikacije?',
        a: 'WARICA ne prenosi novac. Pošaljite ga sami aplikacijom za plaćanje ili bankovnim prijenosom. Za događaje u japanskim jenima rezultatima možete priložiti poveznicu sa zahtjevom PayPay.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Probleme i prijedloge prijavite u GitHub Issues. To je javno mjesto, stoga ne navodite osobne podatke poput imena ili iznosa.',
    contactLink: 'Otvori GitHub Issues',
  },
  privacy: {
    title: 'Pravila o privatnosti | WARICA',
    lead: 'WARICA radi bez računa. Vaši se unosi spremaju na vašem uređaju. Samo se događaji za koje upotrijebite „Bilježite zajedno” spremaju na naš poslužitelj, i to šifrirano.',
    heading: 'Kako se postupa s podacima',
    sections: {
      collect: {
        title: '1. Podaci koje prikupljamo',
        body: 'Aplikacija ne traži račun ni prijavu i ne prikuplja adrese e-pošte, lokaciju, oglasne identifikatore ni zapise o korištenju. Kad upotrijebite „Bilježite zajedno”, sadržaj opisan u 2. točki spremamo šifrirano. Ključ za šifriranje nalazi se samo u poveznici s pozivnicom i nikad se ne šalje na poslužitelj, pa razvojni programer ne može čitati sadržaj.',
      },
      storage: {
        title: '2. Gdje se podaci čuvaju',
        body: 'Nazivi događaja, imena osoba, troškovi i PayPay poveznice spremaju se na vašem uređaju. Samo za događaje za koje upotrijebite „Bilježite zajedno” naziv događaja, imena osoba, valuta, troškovi i izvršena plaćanja šifriraju se i spremaju na poslužitelje tvrtke Cloudflare, Inc. (PayPay poveznice nisu uključene). Svatko s poveznicom s pozivnicom može ih vidjeti i uređivati. Vaša IP adresa, koja pri svakom povezivanju stiže do poslužitelja, služi samo za sprječavanje zlouporabe i WARICA je ne sprema.',
      },
      external: {
        title: '3. Druge usluge',
        body: 'Podijeljena poveznica sadrži naziv događaja, ukupni iznos, broj osoba i troškova te tko kome duguje. Sadržaj je u poveznici iza znaka „#” i pri otvaranju se ne šalje na naš poslužitelj. Može ga vidjeti svatko tko ima poveznicu. Dijeljenje rezultata ili otvaranje poveznice PayPay vodi vas na izbornik za dijeljenje uređaja, drugu aplikaciju ili preglednik samo kad to dodirnete. Te usluge slijede vlastita pravila o privatnosti.',
      },
      remove: {
        title: '4. Brisanje podataka',
        body: 'Sve što je spremljeno na uređaju možete izbrisati u bilo kojem trenutku čišćenjem u aplikaciji ili njezinim uklanjanjem. Sadržaj na poslužitelju briše se odmah kad odaberete „Završi za sve”, a inače 90 dana nakon zadnje promjene. Uklanjanje aplikacije ne briše ga odmah. Kopije koje su već stigle na uređaje drugih ostaju ondje.',
      },
    },
  },
  guide: {
    step: 'Vodič',
    example: 'Primjer: {event} ({members})',
    paidBy: 'Platio/la: {name}',
    byAll: 'Podijeljeno među svima',
    bySome: 'Podijeljeno među: {names}',
    transfers: 'Rezultat: broj plaćanja: {count}',
    start: 'Podijeli vlastiti račun',
  },
  guides: {
    ryokou: {
      title: 'Kako podijeliti troškove putovanja kad je svatko nešto platio',
      description:
        'Vi ste rezervirali hotel, prijatelj je platio auto. Kako obračunati putovanje odjednom na kraju, uz primjer izračuna.',
      lead: 'Na putovanju hotel, prijevoz i hranu plaćaju različite osobe. Umjesto da svaki put vraćate novac, sve zabilježite i razlike podmirite jednom na kraju. To znači manje plaćanja i manje računanja.',
      event: 'Dvodnevno putovanje',
      people: {
        a: 'Mia',
        b: 'Luka',
        c: 'Ivan',
        d: 'Ana',
      },
      memos: {
        stay: 'Hotel',
        car: 'Najam auta',
        drinks: 'Pića uz večeru',
        lunch: 'Ručak drugi dan',
      },
      note: 'Ana nije pila, pa nije uključena u „Pića uz večeru”.',
      sections: {
        first: {
          title: 'Tri koraka',
          body: '1. Kad netko plati, zabilježite tko, koliko, za što i za koga.\n2. Nakon putovanja od iznosa koji je svaka osoba platila oduzmite njezin udio. Tko je u plusu, dobiva novac; tko je u minusu, duguje.\n3. Oni u minusu plaćaju onima u plusu dok svi ne dođu na nulu. Uz n osoba nikad ne treba više od n − 1 plaćanja.',
        },
        second: {
          title: 'Kako izbjeći svađe',
          body: 'Izostavite osobe iz troškova u kojima nisu sudjelovale. Pouzdanije je to učiniti pri bilježenju nego ispravljati poslije.\nČuvajte račune dok se sve ne podmiri kako biste iznose lako provjerili.',
        },
      },
    },
    nomikai: {
      title: 'Kako podijeliti račun kad neki ne piju',
      description:
        'Netko ne pije, netko kasni. Kako pravedno podijeliti izlazak odvajanjem hrane, pića i drugog mjesta.',
      lead: 'Jednaka podjela nije dobra za one koji nisu pili ili su stigli kasno. Odvojite hranu od pića i prvo mjesto od drugoga te svaki dio podijelite samo među sudionicima. Iznose je tada lako objasniti.',
      event: 'Večernji izlazak',
      people: {
        a: 'Sara',
        b: 'Ana',
        c: 'Luka',
        d: 'Lucija',
      },
      memos: {
        food: 'Hrana u restoranu',
        drinks: 'Piće u restoranu',
        second: 'Drugi bar',
      },
      note: 'Ana nije pila, a Lucija se pridružila u drugom baru.',
      sections: {
        first: {
          title: 'Kako podijeliti',
          body: 'Hranu podijelite među onima koji su jeli, a piće među onima koji su pili. I uz samo jedan račun bilježenje dvaju troškova daje isti rezultat.\nDrugi bar tretirajte kao zaseban trošak za one koji su otišli.',
        },
        second: {
          title: 'Lakše za organizatora',
          body: 'Recite kako ćete dijeliti prije nego što stigne račun, pa poslije nećete morati objašnjavati.\nRezultate pošaljite isti dan. Što dulje čekate, to je teže pitati.',
        },
      },
    },
    keisha: {
      title: 'Podjela računa omjerom kad netko plaća više',
      description:
        'Šefica plaća više, novi kolega manje. Kako podijeliti račun omjerom, uz primjer izračuna.',
      lead: 'Kad se primanja ili položaji razlikuju, omjer može biti pravedniji od jednakih iznosa. Prvo dogovorite omjer i isto će pravilo vrijediti bez obzira na ukupni iznos.',
      event: 'Večera dobrodošlice',
      people: {
        a: 'Šefica',
        b: 'Starija',
        c: 'Kolega',
        d: 'Novi',
      },
      memos: {
        dinner: 'Večera',
      },
      note: 'Omjer je šefica 3, starija kolegica 2, kolega 2, novi 1. Račun je platila starija kolegica.',
      sections: {
        first: {
          title: 'Računanje omjerom',
          body: '1. Svakome dajte broj. Ako niste sigurni, uzmite 2 za uobičajen dio, 3 za veći i 1 za manji.\n2. Ukupni iznos podijelite zbrojem brojeva.\n3. Pomnožite s brojem svake osobe. Unaprijed odlučite tko preuzima ostatak.',
        },
        second: {
          title: 'Ili odredite neke iznose',
          body: 'Možete odrediti i iznos jedne osobe, a ostatak podijeliti jednako. Određeni iznos oduzmite od ukupnog i podijelite s brojem preostalih osoba.\nU aplikaciji WARICA za svaki trošak možete odabrati bilo koji način.',
        },
      },
    },
    hasuu: {
      title: 'Kako podijeliti račun koji se ne dijeli točno',
      description:
        'Tko plaća preostale cente? Kako postupiti s iznosima koji se ne dijele točno i kako provjeriti je li zbroj ispravan.',
      lead: 'Podijelite 10,00 na tri osobe: svaka plaća 3,33, a ostaje 0,01. To je malo, ali ako ga zanemarite, zbroj se više ne slaže. Dogovorite se što s njim i računat ćete samo jednom.',
      event: 'Kafić',
      people: {
        a: 'Mia',
        b: 'Luka',
        c: 'Ivan',
      },
      memos: {
        cake: 'Torta',
      },
      note: 'Ostatak ide osobama redoslijedom dodavanja, pa dodatnu jedinicu plaća Mia.',
      sections: {
        first: {
          title: 'Tri uobičajena načina',
          body: 'Raspodjela: neki plaćaju jednu jedinicu više. Zbroj se uvijek slaže. Tako radi WARICA.\nPokriva platitelj: svima se zaokružuje naniže, a ostatak preuzima onaj tko je platio.\nZaokruživanje naviše: lakše pri skupljanju gotovine. Prvo dogovorite što s viškom.',
        },
        second: {
          title: 'Provjera rezultata',
          body: 'Zbrojite „plaćeno minus udio” za sve i uvijek dobivate nulu. Ako ne, negdje se izgubio ostatak.',
        },
      },
    },
  },
};
