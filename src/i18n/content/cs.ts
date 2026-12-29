import type { Content } from './types';

export const cs: Content = {
  about: {
    title: 'WARICA | Dělení výdajů zdarma, bez reklam a registrace',
    description:
      'Seznamte se s WARICA, aplikací, která po výletě nebo večeři ukáže, kdo komu dluží. Dělte rovným dílem, poměrem nebo částkou, označujte zaplacené a sdílejte výsledky odkazem.',
    heading: 'Kdo komu kolik dluží?',
    lead: 'Stačí zapisovat, kdo platil, a na konci vše najednou vyrovnat. Dělení výdajů zdarma, bez reklam a bez účtu.',
    start: 'Použít v prohlížeči',
    screenResult: 'Výsledky, které šipkami ukazují, kdo komu kolik platí',
    screenPayment: 'Výdaj rozdělený mezi osoby poměrem',
    featuresTitle: 'Co umí',
    features: {
      settle: {
        title: 'Méně plateb',
        body: 'I když každý něco zaplatil, rozdíly se započtou. Nikdy není potřeba víc plateb než počet osob minus jedna.',
      },
      fair: {
        title: 'Férové pro všechny',
        body: 'Vynechejte ty, kdo nepili, nechte někoho zaplatit větší díl nebo určete přesné částky. Volíte u každého výdaje.',
      },
      exact: {
        title: 'Součty, které sedí',
        body: 'Zbytek se rozdělí do posledního haléře a podíl každé osoby si můžete zkontrolovat.',
      },
      link: {
        title: 'Zapisujte společně, bez aplikace',
        body: 'Pošlete odkaz a všichni mohou přidávat výdaje v prohlížeči. Můžete také sdílet jen výsledek.',
      },
      paid: {
        title: 'Přehled o zaplaceném',
        body: 'Označujte provedené platby. Platby ostatních se tím nezmění.',
      },
      abroad: {
        title: 'Funguje kdekoli',
        body: 'Pro každou událost vyberte jednu z více než 60 měn. Zapisování i výpočet fungují bez připojení. Výdaje zaplacené v jiné měně lze přepočítat kurzem, který zadáte.',
      },
    },
    stepsTitle: 'Tři kroky',
    steps: {
      members: 'Přidejte jména všech',
      payments: 'Zapisujte každý výdaj hned',
      send: 'Podívejte se na výsledky a pošlete je přátelům',
    },
    privacyTitle: 'Ve vašem zařízení, dokud nesdílíte',
    privacyBody:
      'Jména a částky se neposílají na server WARICA, dokud nepoužijete funkci „Zapisovat společně“. Tyto události se ukládají zašifrované, takže je nemůžeme číst, a mažou se 90 dní po poslední změně.',
    endTitle: 'Vyzkoušejte to u příštího účtu',
  },
  support: {
    title: 'Časté dotazy a podpora | WARICA',
    description:
      'Odpovědi o používání WARICA, o tom, kde jsou vaše data, o sdílených odkazech a měnách a jak nás kontaktovat.',
    questions: {
      price: {
        q: 'Stojí to něco nebo je potřeba účet?',
        a: 'Ani jedno. Nejsou tu ani reklamy, ani nákupy v aplikaci.',
      },
      friends: {
        q: 'Potřebují aplikaci i moji přátelé?',
        a: 'Ne. Pošlete odkaz z funkce „Zapisovat společně“ a budou moci přidávat výdaje v prohlížeči. Vše může také zapsat jeden člověk a výsledek poslat jako text nebo odkaz.',
      },
      link: {
        q: 'Co obsahuje sdílený odkaz?',
        a: 'Název události, celkovou částku, počet osob a výdajů a kdo komu dluží. Jednotlivé výdaje neobsahuje. Vidí ho každý, kdo má odkaz, proto dávejte pozor, komu ho posíláte. Obsah je přímo v odkazu a při otevření se neposílá na server WARICA.',
      },
      data: {
        q: 'Kde jsou moje data?',
        a: 'Ve vašem zařízení. Pouze události, u kterých použijete funkci „Zapisovat společně“, se zašifrovaně ukládají i na náš server a udržují se stejné v připojených zařízeních. Ze serveru se smažou 90 dní po poslední změně nebo když ukončíte sdílení pro všechny.',
      },
      split: {
        q: 'Může jedna osoba zaplatit víc než ostatní?',
        a: 'Ano. V části „Způsob dělení“ zvolte poměr nebo určete částky. Při určení částek si osoby s prázdným polem zbytek rozdělí rovným dílem.',
      },
      currency: {
        q: 'Mohu používat jiné měny?',
        a: 'Pro každou událost můžete zvolit jednu měnu. Vyberte ji na obrazovce Osoby před zapsáním výdajů. Výdaje zaplacené v jiné měně lze přepočítat kurzem, který zadáte.',
      },
      next: {
        q: 'Jak ji použiju příště?',
        a: 'Nahoře otevřete „Události“ a zvolte „Začít se stejnými osobami“. Aktuální událost zůstane v seznamu. Kruhová šipka nahoře vymaže jen výdaje aktuální události.',
      },
      send: {
        q: 'Mohu z aplikace poslat peníze?',
        a: 'WARICA peníze nepřevádí. Pošlete je sami platební aplikací nebo převodem. U událostí v japonských jenech můžete k výsledkům připojit odkaz s žádostí o platbu PayPay.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Problémy a nápady hlaste v GitHub Issues. Je to veřejné místo, proto neuvádějte osobní údaje, jako jsou jména nebo částky.',
    contactLink: 'Otevřít GitHub Issues',
  },
  privacy: {
    title: 'Zásady ochrany soukromí | WARICA',
    lead: 'WARICA funguje bez účtu. Vaše záznamy se ukládají ve vašem zařízení. Pouze události, u kterých použijete funkci „Zapisovat společně“, se ukládají na náš server, a to zašifrovaně.',
    heading: 'Jak se s daty zachází',
    sections: {
      collect: {
        title: '1. Shromažďovaná data',
        body: 'Aplikace nevyžaduje účet ani přihlášení a neshromažďuje e-mailové adresy, polohu, reklamní identifikátory ani záznamy o používání. Když použijete funkci „Zapisovat společně“, ukládáme obsah popsaný v bodě 2 v zašifrované podobě. Šifrovací klíč je pouze v odkazu s pozvánkou a nikdy se neposílá na server, takže vývojář nemůže obsah číst.',
      },
      storage: {
        title: '2. Kde jsou data uložena',
        body: 'Názvy událostí, jména osob, výdaje a odkazy PayPay se ukládají ve vašem zařízení. Pouze u událostí, u kterých použijete funkci „Zapisovat společně“, se název události, jména osob, měna, výdaje a provedené platby zašifrují a uloží na servery společnosti Cloudflare, Inc. (odkazy PayPay součástí nejsou). Kdokoli s odkazem s pozvánkou je může zobrazit a upravit. Vaše IP adresa, která se na server dostane při každém spojení, slouží pouze k prevenci zneužití a WARICA ji neukládá.',
      },
      external: {
        title: '3. Další služby',
        body: 'Sdílený odkaz obsahuje název události, celkovou částku, počet osob a výdajů a kdo komu dluží. Obsah je v odkazu za znakem „#“ a při otevření se neposílá na náš server. Vidí ho každý, kdo má odkaz. Sdílení výsledků nebo otevření odkazu PayPay vás přenese do nabídky sdílení zařízení, jiné aplikace nebo prohlížeče jen tehdy, když na to klepnete. Tyto služby se řídí vlastními zásadami ochrany soukromí.',
      },
      remove: {
        title: '4. Mazání dat',
        body: 'Vše uložené v zařízení můžete kdykoli smazat vymazáním v aplikaci nebo jejím odinstalováním. Obsah uložený na serveru se smaže ihned, když zvolíte „Ukončit pro všechny“, jinak 90 dní po poslední změně. Odinstalování aplikace jej okamžitě nesmaže. Kopie, které už dorazily do zařízení ostatních, v nich zůstanou.',
      },
    },
  },
  guide: {
    step: 'Návod',
    example: 'Příklad: {event} ({members})',
    paidBy: 'Platí: {name}',
    byAll: 'Rozděleno mezi všechny',
    bySome: 'Rozděleno mezi: {names}',
    transfers: 'Výsledek: počet plateb: {count}',
    start: 'Rozdělit vlastní účet',
  },
  guides: {
    ryokou: {
      title: 'Jak rozdělit náklady na cestu, když každý něco zaplatil',
      description:
        'Vy jste rezervovali hotel, kamarád zaplatil auto. Jak cestu vyrovnat najednou na konci, s příkladem výpočtu.',
      lead: 'Na cestě platí hotel, dopravu a jídlo různí lidé. Místo vracení peněz pokaždé vše zapisujte a rozdíly vyrovnejte jednou na konci. Znamená to méně plateb a méně počítání.',
      event: 'Dvoudenní výlet',
      people: {
        a: 'Eliška',
        b: 'Jakub',
        c: 'Tomáš',
        d: 'Anna',
      },
      memos: {
        stay: 'Hotel',
        car: 'Půjčené auto',
        drinks: 'Pití k večeři',
        lunch: 'Oběd druhý den',
      },
      note: 'Anna nepila, proto není zahrnuta v položce „Pití k večeři“.',
      sections: {
        first: {
          title: 'Tři kroky',
          body: '1. Když někdo zaplatí, zapište kdo, kolik, za co a za koho.\n2. Po cestě od částky, kterou každý zaplatil, odečtěte jeho podíl. Kdo je v plusu, dostane peníze; kdo je v minusu, dluží.\n3. Ti v minusu platí těm v plusu, dokud nejsou všichni na nule. Při n osobách nikdy není potřeba víc než n − 1 plateb.',
        },
        second: {
          title: 'Jak předejít sporům',
          body: 'Vynechejte osoby z výdajů, které se jich netýkaly. Udělat to hned při zápisu je spolehlivější než opravovat později.\nNechte si účtenky, dokud není vše vyrovnáno, ať se částky snadno ověří.',
        },
      },
    },
    nomikai: {
      title: 'Jak rozdělit účet, když někteří nepijí',
      description:
        'Někdo nepije, někdo přijde pozdě. Jak večer rozdělit férově oddělením jídla, pití a druhého podniku.',
      lead: 'Rovné dělení je nevýhodné pro ty, kdo nepili nebo přišli pozdě. Oddělte jídlo od pití a první podnik od druhého a každou část rozdělte jen mezi účastníky. Částky se pak snadno vysvětlí.',
      event: 'Večer venku',
      people: {
        a: 'Tereza',
        b: 'Anna',
        c: 'Jakub',
        d: 'Klára',
      },
      memos: {
        food: 'Jídlo v restauraci',
        drinks: 'Pití v restauraci',
        second: 'Druhý bar',
      },
      note: 'Anna nepila a Klára se přidala až ve druhém baru.',
      sections: {
        first: {
          title: 'Jak to rozdělit',
          body: 'Jídlo rozdělte mezi ty, kdo jedli, a pití mezi ty, kdo pili. I když je účet jen jeden, zapsání jako dvou výdajů dá stejný výsledek.\nDruhý bar berte jako samostatný výdaj pro ty, kdo tam šli.',
        },
        second: {
          title: 'Usnadnění pro organizátora',
          body: 'Řekněte, jak budete dělit, ještě než přijde účet, a nebudete to muset vysvětlovat.\nVýsledky pošlete týž den. Čím déle čekáte, tím hůř se o peníze říká.',
        },
      },
    },
    keisha: {
      title: 'Dělení účtu poměrem, když někdo platí víc',
      description: 'Šéfová platí víc, nováček míň. Jak rozdělit účet poměrem, s příkladem výpočtu.',
      lead: 'Když se liší příjmy nebo pozice, může být poměr férovější než stejné částky. Nejdřív se dohodněte na poměru a stejné pravidlo bude fungovat bez ohledu na celkovou částku.',
      event: 'Uvítací večeře',
      people: {
        a: 'Šéfová',
        b: 'Seniorka',
        c: 'Kolega',
        d: 'Nováček',
      },
      memos: {
        dinner: 'Večeře',
      },
      note: 'Poměr je šéfová 3, seniorka 2, kolega 2, nováček 1. Účet zaplatila seniorka.',
      sections: {
        first: {
          title: 'Výpočet poměrem',
          body: '1. Každému přiřaďte číslo. Když si nejste jistí, použijte 2 pro běžný díl, 3 pro větší a 1 pro menší.\n2. Celkovou částku vydělte součtem čísel.\n3. Vynásobte číslem každé osoby. Předem se dohodněte, kdo vezme zbytek.',
        },
        second: {
          title: 'Nebo určete některé částky',
          body: 'Můžete také určit částku jedné osoby a zbytek rozdělit rovným dílem. Pevnou částku odečtěte od celku a vydělte počtem zbývajících osob.\nVe WARICA si u každého výdaje můžete zvolit kterýkoli způsob.',
        },
      },
    },
    hasuu: {
      title: 'Jak rozdělit účet, který nejde rozdělit přesně',
      description:
        'Kdo zaplatí zbylé haléře? Jak řešit částky, které nejdou rozdělit přesně, a jak ověřit, že součet sedí.',
      lead: 'Rozdělte 10,00 mezi tři osoby: vyjde 3,33 na osobu a 0,01 zbude. Je to málo, ale když to pominete, součet už nesedí. Dohodněte se, co s tím, a stačí počítat jednou.',
      event: 'Kavárna',
      people: {
        a: 'Eliška',
        b: 'Jakub',
        c: 'Tomáš',
      },
      memos: {
        cake: 'Dort',
      },
      note: 'Zbytek připadne osobám v pořadí, v jakém byly přidány, takže jednotku navíc platí Eliška.',
      sections: {
        first: {
          title: 'Tři běžné způsoby',
          body: 'Rozdělit: někteří platí o jednotku víc. Součet vždy sedí. Tak to dělá WARICA.\nUhradí to plátce: všem se zaokrouhlí dolů a kdo platil, vezme zbytek.\nZaokrouhlit nahoru: jednodušší při vybírání hotovosti. Nejdřív se dohodněte, co s přebytkem.',
        },
        second: {
          title: 'Kontrola výsledku',
          body: 'Sečtěte „zaplaceno minus podíl“ za všechny a vždy vyjde nula. Pokud ne, někde se ztratil zbytek.',
        },
      },
    },
  },
};
