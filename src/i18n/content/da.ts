import type { Content } from './types';

export const da: Content = {
  about: {
    title: 'WARICA | Del udgifter gratis, uden reklamer og konto',
    description:
      'Mød WARICA, appen, der viser, hvem der skylder hvem efter en tur eller middag. Del ligeligt, efter andele eller med beløb, hold styr på, hvad der er betalt, og del resultaterne med et link.',
    heading: 'Hvem skylder hvem, og hvor meget?',
    lead: 'Registrer blot, hvem der betalte, og gør det hele op til sidst. Del udgifter gratis, uden reklamer og uden konto.',
    start: 'Brug i browseren',
    screenResult: 'Opgørelse, der med pile viser, hvem der betaler hvem og hvor meget',
    screenPayment: 'En udgift delt mellem personer efter andele',
    featuresTitle: 'Det kan appen',
    features: {
      settle: {
        title: 'Færre betalinger',
        body: 'Selv når alle har betalt noget, modregnes forskellene. I skal aldrig bruge flere betalinger end antallet af personer minus én.',
      },
      fair: {
        title: 'Fair for alle',
        body: 'Udelad dem, der ikke drak, lad nogen betale en større del, eller angiv præcise beløb. Vælg for hver udgift.',
      },
      exact: {
        title: 'Totaler, der passer',
        body: 'Det, der er til overs, fordeles helt ned til den sidste øre, og du kan tjekke hver persons del.',
      },
      link: {
        title: 'Venner behøver ikke appen',
        body: 'Send resultaterne som et link. De, der får det, åbner det bare i browseren.',
      },
      paid: {
        title: 'Hold styr på, hvad der er betalt',
        body: 'Markér betalinger som betalt. De andres betalinger ændrer sig ikke.',
      },
      abroad: {
        title: 'Virker overalt',
        body: 'Vælg mellem mere end 60 valutaer for hver begivenhed. Du kan registrere og beregne uden forbindelse.',
      },
    },
    stepsTitle: 'Tre trin',
    steps: {
      members: 'Tilføj alles navne',
      payments: 'Registrer hver udgift med det samme',
      send: 'Se resultaterne, og send dem til vennerne',
    },
    privacyTitle: 'Det, du skriver, bliver på din enhed',
    privacyBody:
      'Navne og beløb sendes aldrig til en WARICA-server. Indholdet af et delingslink ligger i selve linket, så kun dem, du giver det til, kan se det.',
    endTitle: 'Prøv det med den næste regning',
  },
  support: {
    title: 'Ofte stillede spørgsmål og hjælp | WARICA',
    description:
      'Svar om, hvordan du bruger WARICA, hvor dine data ligger, delingslinks og valutaer, og hvordan du kontakter os.',
    questions: {
      price: {
        q: 'Koster det noget, eller skal jeg have en konto?',
        a: 'Nej, ingen af delene. Der er heller ingen reklamer eller køb i appen.',
      },
      friends: {
        q: 'Skal mine venner have appen?',
        a: 'Nej. Én person kan registrere det hele. Send resultaterne som tekst eller som et delingslink, der kan åbnes i alle browsere.',
      },
      link: {
        q: 'Hvad indeholder et delingslink?',
        a: 'Begivenhedens navn, totalen, antallet af personer og udgifter, og hvem der skylder hvem. De enkelte udgifter er ikke med. Alle med linket kan se indholdet, så vær forsigtig med, hvem du sender det til. Indholdet ligger i selve linket og sendes ikke til en WARICA-server, når det åbnes.',
      },
      data: {
        q: 'Hvor ligger mine data?',
        a: 'Kun på din enhed. De synkroniseres ikke med andre enheder.',
      },
      split: {
        q: 'Kan én person betale mere end de andre?',
        a: 'Ja. Under »Fordeling« vælger du andele eller angiver beløb. Når du angiver beløb, deler de, der står tomme, resten ligeligt.',
      },
      currency: {
        q: 'Kan jeg bruge andre valutaer?',
        a: 'Du kan vælge én valuta pr. begivenhed. Vælg den på skærmen Personer, før du registrerer udgifter. WARICA omregner ikke mellem valutaer.',
      },
      next: {
        q: 'Hvordan bruger jeg det til næste gang?',
        a: 'Åbn »Begivenheder« øverst, og vælg »Start med de samme personer«. Den aktuelle begivenhed bliver på listen. Den runde pil øverst rydder kun udgifterne i den aktuelle begivenhed.',
      },
      send: {
        q: 'Kan jeg sende penge fra appen?',
        a: 'WARICA flytter ikke penge. Send dem selv med en betalingsapp eller bankoverførsel. For begivenheder i japanske yen kan du vedhæfte en PayPay-betalingsanmodning til resultaterne.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Meld problemer eller idéer i GitHub Issues. Det er et offentligt sted, så skriv ikke personlige oplysninger som navne eller beløb.',
    contactLink: 'Åbn GitHub Issues',
  },
  privacy: {
    title: 'Privatlivspolitik | WARICA',
    lead: 'WARICA fungerer uden konto og gemmer kun på din enhed. Appen indsamler ikke personlige oplysninger og sender dem ikke til en server.',
    heading: 'Sådan behandles data',
    sections: {
      collect: {
        title: '1. Data, vi indsamler',
        body: 'Appen kræver ingen konto eller login og indsamler ikke personoplysninger som navne, e-mailadresser, placering, reklame-id’er eller brugslogge.',
      },
      storage: {
        title: '2. Hvor dataene ligger',
        body: 'Navne på begivenheder og personer, udgifter og PayPay-betalingsanmodninger gemmes kun på din enhed. De sendes aldrig automatisk til udvikleren eller andre.',
      },
      external: {
        title: '3. Andre tjenester',
        body: 'Et delingslink indeholder begivenhedens navn, totalen, antallet af personer og udgifter, og hvem der skylder hvem. Indholdet står efter »#« i linket og sendes ikke til vores server, når det åbnes. Alle med linket kan se indholdet. Når du deler resultater eller åbner en PayPay-betalingsanmodning, kommer du kun til enhedens delingsmenu, en anden app eller browseren, når du trykker på den. De tjenester følger deres egne privatlivspolitikker.',
      },
      remove: {
        title: '4. Sletning af data',
        body: 'Du kan til enhver tid slette alt, der er gemt på enheden, ved at rydde det i appen eller afinstallere appen.',
      },
    },
  },
  guide: {
    step: 'Vejledning',
    example: 'Eksempel: {event} ({members})',
    paidBy: 'Betalt af {name}',
    byAll: 'Delt mellem alle',
    bySome: 'Delt mellem {names}',
    transfers: 'Resultat: antal betalinger: {count}',
    start: 'Del din egen regning',
  },
  guides: {
    ryokou: {
      title: 'Sådan deler I rejseudgifter, når alle har betalt noget',
      description:
        'Du bookede hotellet, en ven betalte bilen. Sådan gør I en rejse op på én gang til sidst, med et regneeksempel.',
      lead: 'På en rejse betaler forskellige personer for hotel, transport og mad. I stedet for at betale tilbage hver gang registrerer I det hele og gør forskellene op én gang til sidst. Det giver færre betalinger og mindre regnearbejde.',
      event: 'Todagestur',
      people: {
        a: 'Freja',
        b: 'Oliver',
        c: 'Noah',
        d: 'Ida',
      },
      memos: {
        stay: 'Hotel',
        car: 'Lejebil',
        drinks: 'Drikkevarer til middagen',
        lunch: 'Frokost dag 2',
      },
      note: 'Ida drak ikke, så hun er ikke med på »Drikkevarer til middagen«.',
      sections: {
        first: {
          title: 'Tre trin',
          body: '1. Når nogen betaler, så registrer, hvem der betalte, hvor meget, for hvad og for hvem.\n2. Efter rejsen tager I det, hver person har betalt, og trækker personens del fra. De, der er i plus, får penge tilbage, og de, der er i minus, skylder penge.\n3. De i minus betaler dem i plus, indtil alle er på nul. Med n personer kræver det aldrig mere end n − 1 betalinger.',
        },
        second: {
          title: 'Undgå skænderier',
          body: 'Hold personer ude af udgifter, de ikke var med til. Det er mere sikkert at gøre det ved registreringen end at rette det bagefter.\nGem kvitteringerne, til alt er gjort op, så beløbene er nemme at tjekke.',
        },
      },
    },
    nomikai: {
      title: 'Sådan deler I regningen, når ikke alle drikker',
      description:
        'Nogle drikker ikke, og nogle kommer sent. Sådan deler I en aften i byen fair ved at skille mad, drikkevarer og andet stop ad.',
      lead: 'At dele ligeligt er uretfærdigt for dem, der ikke drak eller kom sent. Skil maden fra drikkevarerne og det første sted fra det andet, og del hver del kun mellem dem, der var med. Så er beløbene nemme at forklare.',
      event: 'Aften i byen',
      people: {
        a: 'Emma',
        b: 'Ida',
        c: 'Oliver',
        d: 'Clara',
      },
      memos: {
        food: 'Mad på restauranten',
        drinks: 'Drikkevarer på restauranten',
        second: 'Anden bar',
      },
      note: 'Ida drak ikke, og Clara stødte til på den anden bar.',
      sections: {
        first: {
          title: 'Sådan fordeler I det',
          body: 'Del maden mellem dem, der spiste, og drikkevarerne mellem dem, der drak. Selv med én regning giver det samme resultat at registrere den som to udgifter.\nBehandl den anden bar som en særskilt udgift for dem, der tog med.',
        },
        second: {
          title: 'Gør det nemmere for arrangøren',
          body: 'Sig, hvordan I deler, før regningen kommer, så slipper du for at forklare det bagefter.\nSend resultaterne samme dag. Jo længere du venter, jo sværere er det at spørge.',
        },
      },
    },
    keisha: {
      title: 'Del en regning efter andele, når nogen betaler mere',
      description:
        'Chefen betaler mere, den nyansatte mindre. Sådan deler I en regning efter andele, med et regneeksempel.',
      lead: 'Når indkomster eller roller er forskellige, kan andele føles mere fair end lige store beløb. Bliv enige om andelene først, så virker den samme regel, uanset hvad totalen bliver.',
      event: 'Velkomstmiddag',
      people: {
        a: 'Chef',
        b: 'Senior',
        c: 'Kollega',
        d: 'Nyansat',
      },
      memos: {
        dinner: 'Middag',
      },
      note: 'Andelene er chef 3, senior 2, kollega 2 og nyansat 1. Senioren betalte regningen.',
      sections: {
        first: {
          title: 'Beregning med andele',
          body: '1. Giv hver person et tal. Er du i tvivl, så brug 2 for en almindelig del, 3 for en større og 1 for en mindre.\n2. Divider totalen med summen af tallene.\n3. Gang med hver persons tal. Aftal på forhånd, hvem der tager det, der er til overs.',
        },
        second: {
          title: 'Eller fastsæt nogle beløb',
          body: 'Du kan også fastsætte én persons beløb og dele resten ligeligt. Træk det faste beløb fra totalen, og divider med antallet af resterende personer.\nI WARICA kan du vælge begge måder for hver udgift.',
        },
      },
    },
    hasuu: {
      title: 'Sådan deler I en regning, der ikke går op',
      description:
        'Hvem betaler de ører, der er til overs? Måder at håndtere beløb, der ikke går op, og hvordan du tjekker, at totalen er rigtig.',
      lead: 'Del 10,00 mellem tre personer, så bliver det 3,33 til hver og 0,01 til overs. Det er lidt, men hvis du ser bort fra det, passer totalen ikke længere. Aftal, hvordan I gør, så skal I kun regne én gang.',
      event: 'Café',
      people: {
        a: 'Freja',
        b: 'Oliver',
        c: 'Noah',
      },
      memos: {
        cake: 'Kage',
      },
      note: 'Det, der er til overs, går til personerne i den rækkefølge, de blev tilføjet, så Freja betaler den ekstra enhed.',
      sections: {
        first: {
          title: 'Tre almindelige måder',
          body: 'Fordel det: Nogle betaler én enhed mere. Totalen passer altid. Sådan gør WARICA.\nBetaleren tager det: Rund ned for alle, og den, der betalte, tager resten.\nRund op: nemmere, når I samler kontanter ind. Aftal først, hvad der skal ske med det overskydende.',
        },
        second: {
          title: 'Tjek resultatet',
          body: 'Læg »betalt minus del« sammen for alle, så giver det altid nul. Hvis ikke, er noget, der var til overs, gået tabt undervejs.',
        },
      },
    },
  },
};
