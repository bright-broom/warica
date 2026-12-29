import type { Content } from './types';

export const hu: Content = {
  about: {
    title: 'WARICA | Ingyenes költségmegosztó reklámok és regisztráció nélkül',
    description:
      'Ismerd meg a WARICA alkalmazást, amely utazás vagy vacsora után megmutatja, ki kinek tartozik. Oszd el egyenlően, arány vagy összeg szerint, jelöld meg, mi van kifizetve, és oszd meg az eredményt linkkel.',
    heading: 'Ki kinek mennyivel tartozik?',
    lead: 'Csak rögzítsd, ki fizetett, és a végén rendezzetek mindent egyszerre. Ingyenes költségmegosztó, reklámok és fiók nélkül.',
    start: 'Használat a böngészőben',
    screenResult: 'Elszámolás, amely nyilakkal mutatja, ki kinek mennyit fizet',
    screenPayment: 'Arány szerint elosztott kiadás',
    featuresTitle: 'Mit tud',
    features: {
      settle: {
        title: 'Kevesebb utalás',
        body: 'Akkor is beszámítja a különbségeket, ha mindenki fizetett valamit. Soha nem kell több utalás, mint a résztvevők száma mínusz egy.',
      },
      fair: {
        title: 'Mindenkinek igazságos',
        body: 'Hagyd ki azokat, akik nem ittak, hagyd, hogy valaki nagyobb részt fizessen, vagy adj meg pontos összegeket. Kiadásonként választhatsz.',
      },
      exact: {
        title: 'Pontos végösszegek',
        body: 'A maradékot az utolsó egységig szétosztja, és mindenkinek a részét ellenőrizheted.',
      },
      link: {
        title: 'Rögzítsetek közösen, alkalmazás nélkül',
        body: 'Küldj egy linket, és mindenki hozzáadhat kiadásokat a böngészőben. Csak az eredményt is megoszthatod.',
      },
      paid: {
        title: 'Kövesd, mi van kifizetve',
        body: 'Jelöld meg a megtörtént utalásokat. A többiek utalásai ettől nem változnak.',
      },
      abroad: {
        title: 'Bárhol működik',
        body: 'Eseményenként több mint 60 pénznem közül választhatsz. A rögzítés és a számolás kapcsolat nélkül is működik. A más pénznemben fizetett kiadások az általad megadott árfolyamon átválthatók.',
      },
    },
    stepsTitle: 'Három lépés',
    steps: {
      members: 'Add hozzá mindenki nevét',
      payments: 'Rögzíts minden kiadást azonnal',
      send: 'Nézd meg az eredményt, és küldd el a barátaidnak',
    },
    privacyTitle: 'A te eszközödön, amíg meg nem osztod',
    privacyBody:
      'A neveket és összegeket nem küldjük WARICA-szerverre, amíg nem használod a „Közös rögzítés” funkciót. Ezeket az eseményeket titkosítva tároljuk, így nem tudjuk elolvasni őket, és az utolsó módosítás után 90 nappal törlődnek.',
    endTitle: 'Próbáld ki a következő számlánál',
  },
  support: {
    title: 'Gyakori kérdések és segítség | WARICA',
    description:
      'Válaszok a WARICA használatáról, az adatok helyéről, a megosztott linkekről és a pénznemekről, valamint a kapcsolatfelvételről.',
    questions: {
      price: {
        q: 'Kerül valamibe, vagy kell hozzá fiók?',
        a: 'Egyik sem. Reklám és alkalmazáson belüli vásárlás sincs.',
      },
      friends: {
        q: 'Kell a barátaimnak az alkalmazás?',
        a: 'Nem. Küldj egy linket a „Közös rögzítés” funkcióval, és a böngészőben hozzáadhatják a kiadásokat. Az is lehet, hogy egy ember rögzít mindent, és az eredményt szövegként vagy linkként küldi el.',
      },
      link: {
        q: 'Mit tartalmaz a megosztott link?',
        a: 'Az esemény nevét, a végösszeget, a résztvevők és kiadások számát, valamint azt, hogy ki kinek tartozik. Az egyes kiadásokat nem tartalmazza. Bárki láthatja, akinél megvan a link, ezért figyelj, kinek küldöd. A tartalom magában a linkben van, és megnyitáskor nem kerül WARICA-szerverre.',
      },
      data: {
        q: 'Hol vannak az adataim?',
        a: 'Az eszközödön. Csak azok az események kerülnek titkosítva a szerverünkre is, amelyeknél a „Közös rögzítés” funkciót használod; ezeket a csatlakozott eszközökön egyeztetjük. A szerverről az utolsó módosítás után 90 nappal törlődnek, vagy amikor mindenkinél befejezed a megosztást.',
      },
      split: {
        q: 'Fizethet valaki többet, mint a többiek?',
        a: 'Igen. Az „Elosztás módja” alatt válassz arányt, vagy adj meg összegeket. Összegek megadásakor azok, akiknél üresen marad, egyenlően osztoznak a maradékon.',
      },
      currency: {
        q: 'Használhatok más pénznemet?',
        a: 'Eseményenként egy pénznemet választhatsz. Állítsd be a Résztvevők képernyőn, mielőtt kiadást rögzítesz. A más pénznemben fizetett kiadások az általad megadott árfolyamon átválthatók.',
      },
      next: {
        q: 'Hogyan használjam a következő alkalommal?',
        a: 'Nyisd meg felül az „Események” részt, és válaszd az „Indítás ugyanazokkal” lehetőséget. A jelenlegi esemény a listában marad. A felső kör alakú nyíl csak a jelenlegi esemény kiadásait törli.',
      },
      send: {
        q: 'Küldhetek pénzt az alkalmazásból?',
        a: 'A WARICA nem mozgat pénzt. Küldd el magad fizetési alkalmazással vagy banki átutalással. Japán jenes eseményeknél PayPay fizetési kérést csatolhatsz az eredményhez.',
      },
    },
    contact: 'Kapcsolat',
    contactBody:
      'A hibákat és ötleteket a GitHub Issues felületén jelezd. Ez nyilvános hely, ezért ne írj be személyes adatokat, például neveket vagy összegeket.',
    contactLink: 'GitHub Issues megnyitása',
  },
  privacy: {
    title: 'Adatvédelmi tájékoztató | WARICA',
    lead: 'A WARICA fiók nélkül működik. A bevitt adatokat az eszközöd tárolja. Csak azok az események kerülnek a szerverünkre, titkosított formában, amelyeknél a „Közös rögzítés” funkciót használod.',
    heading: 'Az adatok kezelése',
    sections: {
      collect: {
        title: '1. Gyűjtött adatok',
        body: 'Az alkalmazáshoz nem kell fiók vagy bejelentkezés, és nem gyűjt e-mail-címeket, helyadatokat, hirdetési azonosítókat vagy használati naplókat. A „Közös rögzítés” használatakor a 2. pontban leírt tartalmat titkosítva tároljuk. A titkosítási kulcs csak a meghívó linkben található, és soha nem jut el a szerverre, ezért a fejlesztő nem tudja elolvasni a tartalmat.',
      },
      storage: {
        title: '2. Hol vannak az adatok',
        body: 'Az események és résztvevők nevét, a kiadásokat és a PayPay-linkeket az eszközöd tárolja. Csak azoknál az eseményeknél, amelyeknél a „Közös rögzítés” funkciót használod, az esemény nevét, a résztvevők nevét, a pénznemet, a kiadásokat és a teljesített fizetéseket titkosítjuk, és a Cloudflare, Inc. szerverein tároljuk (a PayPay-linkeket nem). A meghívó link birtokában bárki megnézheti és szerkesztheti őket. Az IP-címedet, amely minden kapcsolatkor eljut a szerverre, csak a visszaélések megelőzésére használjuk, és a WARICA nem tárolja.',
      },
      external: {
        title: '3. Más szolgáltatások',
        body: 'A megosztott link tartalmazza az esemény nevét, a végösszeget, a résztvevők és kiadások számát, valamint azt, hogy ki kinek tartozik. A tartalom a linkben a „#” után áll, és megnyitáskor nem kerül a szerverünkre. Bárki láthatja, akinél megvan a link. Az eredmény megosztása vagy egy PayPay-link megnyitása csak akkor visz az eszköz megosztási menüjébe, más alkalmazásba vagy böngészőbe, ha rákoppintasz. Ezekre a szolgáltatásokra a saját adatvédelmi tájékoztatójuk vonatkozik.',
      },
      remove: {
        title: '4. Adatok törlése',
        body: 'Az eszközön mentett összes adatot bármikor törölheted az alkalmazásban vagy az alkalmazás eltávolításával. A szerveren tárolt tartalom azonnal törlődik, ha a „Befejezés mindenkinél” lehetőséget választod, egyébként az utolsó módosítás után 90 nappal. Az alkalmazás eltávolítása nem törli azonnal. A mások eszközeire már megérkezett példányok ott maradnak.',
      },
    },
  },
  guide: {
    step: 'Útmutató',
    example: 'Példa: {event} ({members})',
    paidBy: 'Fizette: {name}',
    byAll: 'Mindenki között elosztva',
    bySome: 'Elosztva köztük: {names}',
    transfers: 'Eredmény: utalások száma: {count}',
    start: 'Saját számla elosztása',
  },
  guides: {
    ryokou: {
      title: 'Utazási költségek elosztása, ha mindenki fizetett valamit',
      description:
        'Te foglaltad a szállodát, egy barátod fizette az autót. Így számoljatok el az utazás végén egyszerre, kidolgozott példával.',
      lead: 'Utazáskor más-más fizeti a szállást, a közlekedést és az ételt. Ahelyett, hogy minden alkalommal visszaadnátok a pénzt, rögzítsétek, és a végén egyszer rendezzétek a különbségeket. Így kevesebb az utalás és a számolás.',
      event: 'Kétnapos kirándulás',
      people: {
        a: 'Anna',
        b: 'Bence',
        c: 'Máté',
        d: 'Lili',
      },
      memos: {
        stay: 'Szálloda',
        car: 'Bérelt autó',
        drinks: 'Italok a vacsorához',
        lunch: 'Ebéd a 2. napon',
      },
      note: 'Lili nem ivott, ezért kimarad az „Italok a vacsorához” tételből.',
      sections: {
        first: {
          title: 'Három lépés',
          body: '1. Ha valaki fizet, rögzítsétek, ki, mennyit, miért és kikért fizetett.\n2. Az utazás után vonjátok le mindenkinek a befizetéséből a részét. Aki pluszban van, pénzt kap vissza; aki mínuszban, az tartozik.\n3. A mínuszban lévők fizetnek a pluszban lévőknek, amíg mindenki nullára nem kerül. n résztvevőnél soha nem kell n − 1-nél több utalás.',
        },
        second: {
          title: 'A viták elkerülése',
          body: 'Hagyjátok ki azokat a kiadásokból, akiket nem érintettek. Megbízhatóbb ezt rögzítéskor megtenni, mint utólag javítani.\nŐrizzétek meg a blokkokat, amíg minden rendeződik, hogy könnyen ellenőrizhessétek az összegeket.',
        },
      },
    },
    nomikai: {
      title: 'Számla elosztása, ha nem mindenki iszik',
      description:
        'Van, aki nem iszik, és van, aki későn jön. Így osszatok el igazságosan egy estét az étel, az ital és a második hely szétválasztásával.',
      lead: 'Az egyenlő elosztás rossz annak, aki nem ivott vagy később jött. Válasszátok el az ételt az italtól és az első helyet a másodiktól, és mindegyiket csak az érintettek között osszátok el. Így az összegek könnyen megmagyarázhatók.',
      event: 'Esti program',
      people: {
        a: 'Hanna',
        b: 'Lili',
        c: 'Bence',
        d: 'Zsófi',
      },
      memos: {
        food: 'Étel az étteremben',
        drinks: 'Ital az étteremben',
        second: 'Második bár',
      },
      note: 'Lili nem ivott, Zsófi pedig a második bárban csatlakozott.',
      sections: {
        first: {
          title: 'Így osszátok el',
          body: 'Az ételt azok között osszátok el, akik ettek, az italt azok között, akik ittak. Ha csak egy számla van, két kiadásként rögzítve is ugyanaz az eredmény.\nA második bárt külön kiadásként kezeljétek azoknak, akik ott voltak.',
        },
        second: {
          title: 'Könnyebbség a szervezőnek',
          body: 'Mondd el, hogyan osztjátok el, még mielőtt megjön a számla, így később nem kell magyarázkodni.\nKüldd el az eredményt még aznap. Minél tovább vársz, annál nehezebb kérni.',
        },
      },
    },
    keisha: {
      title: 'Számla elosztása arány szerint, ha valaki többet fizet',
      description:
        'A főnök többet fizet, az új kolléga kevesebbet. Így osszatok el egy számlát arány szerint, kidolgozott példával.',
      lead: 'Ha a jövedelmek vagy beosztások eltérnek, az arány igazságosabbnak tűnhet az egyenlő összegeknél. Előbb egyezzetek meg az arányban, és ugyanaz a szabály bármilyen végösszegnél működik.',
      event: 'Köszöntő vacsora',
      people: {
        a: 'Főnök',
        b: 'Tapasztalt',
        c: 'Kolléga',
        d: 'Új kolléga',
      },
      memos: {
        dinner: 'Vacsora',
      },
      note: 'Az arány: főnök 3, tapasztalt kolléga 2, kolléga 2, új kolléga 1. A számlát a tapasztalt kolléga fizette.',
      sections: {
        first: {
          title: 'Számolás arány szerint',
          body: '1. Adjatok mindenkinek egy számot. Ha bizonytalanok vagytok, az átlagos rész 2, a nagyobb 3, a kisebb 1.\n2. Osszátok el a végösszeget a számok összegével.\n3. Szorozzátok meg mindenkinek a számával. Előre döntsétek el, kié a maradék.',
        },
        second: {
          title: 'Vagy rögzítsetek néhány összeget',
          body: 'Rögzíthetitek egy ember összegét is, és a többit egyenlően oszthatjátok el. Vonjátok le a rögzített összeget a végösszegből, majd osszátok el a többiek számával.\nA WARICA alkalmazásban kiadásonként bármelyik módot választhatod.',
        },
      },
    },
    hasuu: {
      title: 'Pontosan nem osztható számla elosztása',
      description:
        'Ki fizeti a maradékot? Hogyan kezeljétek a pontosan nem osztható összegeket, és hogyan ellenőrizzétek a végösszeget.',
      lead: 'Ha 10,00-t három ember között osztotok el, fejenként 3,33 jön ki, és 0,01 marad. Kevés, de ha kihagyjátok, a végösszeg már nem stimmel. Egyezzetek meg előre, és csak egyszer kell számolni.',
      event: 'Kávézó',
      people: {
        a: 'Anna',
        b: 'Bence',
        c: 'Máté',
      },
      memos: {
        cake: 'Torta',
      },
      note: 'A maradék a hozzáadás sorrendjében jut a résztvevőkre, így a plusz egységet Anna fizeti.',
      sections: {
        first: {
          title: 'Három gyakori mód',
          body: 'Szétosztás: néhányan egy egységgel többet fizetnek. A végösszeg mindig stimmel. A WARICA így számol.\nA fizető állja: mindenkinél lefelé kerekítetek, és a maradékot az állja, aki fizetett.\nFelfelé kerekítés: egyszerűbb, ha készpénzt gyűjtötök. Előbb beszéljétek meg, mi legyen a többlettel.',
        },
        second: {
          title: 'Az eredmény ellenőrzése',
          body: 'Adjátok össze mindenkinél a „fizetett mínusz rész” értékét, és mindig nullát kaptok. Ha nem, valahol elveszett egy maradék.',
        },
      },
    },
  },
};
