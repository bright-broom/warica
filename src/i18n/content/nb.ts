import type { Content } from './types';

export const nb: Content = {
  about: {
    title: 'WARICA | Del utgifter gratis, uten reklame og konto',
    description:
      'Møt WARICA, appen som viser hvem som skylder hvem etter en tur eller middag. Del likt, etter andeler eller med beløp, hold oversikt over hva som er betalt, og del resultatene med en lenke.',
    heading: 'Hvem skylder hvem, og hvor mye?',
    lead: 'Bare registrer hvem som betalte, og gjør opp alt på slutten. Del utgifter gratis, uten reklame og uten konto.',
    start: 'Bruk i nettleseren',
    screenResult: 'Oppgjør som med piler viser hvem som betaler hvem og hvor mye',
    screenPayment: 'En utgift delt mellom personer etter andeler',
    featuresTitle: 'Dette gjør appen',
    features: {
      settle: {
        title: 'Færre betalinger',
        body: 'Selv når alle har betalt noe, motregnes forskjellene. Dere trenger aldri flere betalinger enn antall personer minus én.',
      },
      fair: {
        title: 'Rettferdig for alle',
        body: 'Utelat dem som ikke drakk, la noen betale en større del, eller angi nøyaktige beløp. Velg for hver utgift.',
      },
      exact: {
        title: 'Summer som stemmer',
        body: 'Det som blir til overs, fordeles helt ned til siste øre, og du kan kontrollere delen til hver person.',
      },
      link: {
        title: 'Registrer sammen, uten appen',
        body: 'Send en lenke, så kan alle legge til utgifter i nettleseren. Du kan også dele bare resultatet.',
      },
      paid: {
        title: 'Oversikt over hva som er betalt',
        body: 'Marker betalinger som betalt. De andres betalinger endres ikke.',
      },
      abroad: {
        title: 'Fungerer overalt',
        body: 'Velg blant mer enn 60 valutaer for hvert arrangement. Du kan registrere og regne uten nett. Utgifter betalt i en annen valuta kan regnes om med en kurs du skriver inn selv.',
      },
    },
    stepsTitle: 'Tre trinn',
    steps: {
      members: 'Legg til navnene på alle',
      payments: 'Registrer hver utgift med en gang',
      send: 'Se resultatene og send dem til vennene',
    },
    privacyTitle: 'På enheten din til du deler',
    privacyBody:
      'Navn og beløp sendes ikke til en WARICA-server før du bruker «Registrer sammen». Disse arrangementene lagres kryptert, så vi kan ikke lese dem, og slettes 90 dager etter siste endring.',
    endTitle: 'Prøv det med neste regning',
  },
  support: {
    title: 'Vanlige spørsmål og hjelp | WARICA',
    description:
      'Svar om hvordan du bruker WARICA, hvor dataene dine ligger, delingslenker og valutaer, og hvordan du tar kontakt.',
    questions: {
      price: {
        q: 'Koster det noe, eller trenger jeg en konto?',
        a: 'Nei, ingen av delene. Det er heller ingen reklame eller kjøp i appen.',
      },
      friends: {
        q: 'Trenger vennene mine appen?',
        a: 'Nei. Send en lenke fra «Registrer sammen», så kan de legge til utgifter i nettleseren. Én person kan også registrere alt og sende resultatet som tekst eller lenke.',
      },
      link: {
        q: 'Hva inneholder en delingslenke?',
        a: 'Navnet på arrangementet, totalen, antall personer og utgifter og hvem som skylder hvem. Enkeltutgifter er ikke med. Alle som har lenken, kan se innholdet, så vær forsiktig med hvem du sender den til. Innholdet ligger i selve lenken og sendes ikke til en WARICA-server når den åpnes.',
      },
      data: {
        q: 'Hvor ligger dataene mine?',
        a: 'På enheten din. Bare arrangementer der du bruker «Registrer sammen», lagres også kryptert på serveren vår og holdes like på enhetene som er med. De slettes fra serveren 90 dager etter siste endring, eller når du avslutter delingen for alle.',
      },
      split: {
        q: 'Kan én person betale mer enn de andre?',
        a: 'Ja. Under «Fordeling» velger du andeler eller angir beløp. Når du angir beløp, deler de som står tomme, resten likt.',
      },
      currency: {
        q: 'Kan jeg bruke andre valutaer?',
        a: 'Du kan velge én valuta per arrangement. Velg den på skjermen Personer før du registrerer utgifter. Utgifter betalt i en annen valuta kan regnes om med en kurs du skriver inn selv.',
      },
      next: {
        q: 'Hvordan bruker jeg det til neste gang?',
        a: 'Åpne «Arrangementer» øverst og velg «Start med de samme personene». Det gjeldende arrangementet blir værende i listen. Den runde pilen øverst tømmer bare utgiftene i det gjeldende arrangementet.',
      },
      send: {
        q: 'Kan jeg sende penger fra appen?',
        a: 'WARICA flytter ikke penger. Send dem selv med en betalingsapp eller bankoverføring. For arrangementer i japanske yen kan du legge ved en PayPay-betalingsforespørsel i resultatene.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Meld fra om problemer eller ideer i GitHub Issues. Det er et offentlig sted, så ikke ta med personopplysninger som navn eller beløp.',
    contactLink: 'Åpne GitHub Issues',
  },
  privacy: {
    title: 'Personvernerklæring | WARICA',
    lead: 'WARICA fungerer uten konto. Det du skriver, lagres på enheten din. Bare arrangementer der du bruker «Registrer sammen», lagres på serveren vår, i kryptert form.',
    heading: 'Slik behandles data',
    sections: {
      collect: {
        title: '1. Data vi samler inn',
        body: 'Appen krever verken konto eller innlogging og samler ikke inn e-postadresser, posisjon, annonse-ID-er eller brukslogger. Når du bruker «Registrer sammen», lagrer vi innholdet som er beskrevet i punkt 2, i kryptert form. Krypteringsnøkkelen finnes bare i invitasjonslenken og sendes aldri til serveren, så utvikleren kan ikke lese innholdet.',
      },
      storage: {
        title: '2. Hvor dataene ligger',
        body: 'Navn på arrangementer og personer, utgifter og PayPay-lenker lagres på enheten din. Bare for arrangementer der du bruker «Registrer sammen», krypteres navnet på arrangementet, navnene på personene, valuta, utgifter og gjennomførte betalinger og lagres på servere som drives av Cloudflare, Inc. (PayPay-lenker er ikke med). Alle med invitasjonslenken kan se og endre dem. IP-adressen din, som når serveren ved hver tilkobling, brukes bare til å hindre misbruk og lagres ikke av WARICA.',
      },
      external: {
        title: '3. Andre tjenester',
        body: 'En delingslenke inneholder navnet på arrangementet, totalen, antall personer og utgifter og hvem som skylder hvem. Innholdet kommer etter «#» i lenken og sendes ikke til serveren vår når den åpnes. Alle som har lenken, kan se innholdet. Når du deler resultater eller åpner en PayPay-betalingsforespørsel, kommer du til delingsmenyen på enheten, en annen app eller nettleseren bare når du trykker på den. Disse tjenestene følger sine egne personvernerklæringer.',
      },
      remove: {
        title: '4. Sletting av data',
        body: 'Du kan når som helst slette alt som er lagret på enheten, ved å tømme det i appen eller avinstallere appen. Innhold på serveren slettes med en gang når du velger «Avslutt for alle», ellers 90 dager etter siste endring. Det slettes ikke straks om du avinstallerer appen. Kopier som allerede har nådd andres enheter, blir værende der.',
      },
    },
  },
  guide: {
    step: 'Veiledning',
    example: 'Eksempel: {event} ({members})',
    paidBy: 'Betalt av {name}',
    byAll: 'Delt mellom alle',
    bySome: 'Delt mellom {names}',
    transfers: 'Resultat: antall betalinger: {count}',
    start: 'Del din egen regning',
  },
  guides: {
    ryokou: {
      title: 'Slik deler dere reiseutgifter når alle har betalt noe',
      description:
        'Du bestilte hotellet, en venn betalte bilen. Slik gjør dere opp en tur på én gang til slutt, med et regneeksempel.',
      lead: 'På tur betaler ulike personer for hotell, transport og mat. I stedet for å betale tilbake hver gang registrerer dere alt og gjør opp forskjellene én gang til slutt. Det gir færre betalinger og mindre regning.',
      event: 'Todagerstur',
      people: {
        a: 'Nora',
        b: 'Jakob',
        c: 'Emil',
        d: 'Sofie',
      },
      memos: {
        stay: 'Hotell',
        car: 'Leiebil',
        drinks: 'Drikke til middagen',
        lunch: 'Lunsj dag 2',
      },
      note: 'Sofie drakk ikke, så hun er ikke med på «Drikke til middagen».',
      sections: {
        first: {
          title: 'Tre trinn',
          body: '1. Når noen betaler, registrer hvem som betalte, hvor mye, for hva og for hvem.\n2. Etter turen tar dere det hver person har betalt, og trekker fra personens del. De som er i pluss, får penger tilbake, og de som er i minus, skylder penger.\n3. De i minus betaler de i pluss til alle er på null. Med n personer trengs det aldri mer enn n − 1 betalinger.',
        },
        second: {
          title: 'Unngå krangel',
          body: 'Hold personer utenfor utgifter de ikke var med på. Det er sikrere å gjøre det når dere registrerer, enn å rette det etterpå.\nTa vare på kvitteringer til alt er gjort opp, så er beløpene enkle å kontrollere.',
        },
      },
    },
    nomikai: {
      title: 'Slik deler dere regningen når ikke alle drikker',
      description:
        'Noen drikker ikke, og noen kommer sent. Slik deler dere en kveld ute rettferdig ved å skille mat, drikke og neste sted.',
      lead: 'Å dele likt er urettferdig for dem som ikke drakk eller kom sent. Skill maten fra drikken og det første stedet fra det andre, og del hver del bare mellom dem som var med. Da er beløpene lette å forklare.',
      event: 'Kveld ute',
      people: {
        a: 'Emma',
        b: 'Sofie',
        c: 'Jakob',
        d: 'Ella',
      },
      memos: {
        food: 'Mat på restauranten',
        drinks: 'Drikke på restauranten',
        second: 'Den andre baren',
      },
      note: 'Sofie drakk ikke, og Ella kom til den andre baren.',
      sections: {
        first: {
          title: 'Slik fordeler dere det',
          body: 'Del maten mellom dem som spiste, og drikken mellom dem som drakk. Selv med én regning blir resultatet det samme om dere registrerer den som to utgifter.\nBehandle den andre baren som en egen utgift for dem som var med.',
        },
        second: {
          title: 'Enklere for den som arrangerer',
          body: 'Si hvordan dere skal dele før regningen kommer, så slipper du å forklare det etterpå.\nSend resultatene samme dag. Jo lenger du venter, desto vanskeligere er det å spørre.',
        },
      },
    },
    keisha: {
      title: 'Del en regning etter andeler når noen betaler mer',
      description:
        'Sjefen betaler mer, den nyansatte mindre. Slik deler dere en regning etter andeler, med et regneeksempel.',
      lead: 'Når inntekter eller roller er ulike, kan andeler føles mer rettferdig enn like beløp. Bli enige om andelene først, så fungerer samme regel uansett hva totalen blir.',
      event: 'Velkomstmiddag',
      people: {
        a: 'Sjef',
        b: 'Senior',
        c: 'Kollega',
        d: 'Nyansatt',
      },
      memos: {
        dinner: 'Middag',
      },
      note: 'Andelene er sjef 3, senior 2, kollega 2 og nyansatt 1. Senioren betalte regningen.',
      sections: {
        first: {
          title: 'Regne med andeler',
          body: '1. Gi hver person et tall. Er du usikker, bruk 2 for en vanlig del, 3 for en større og 1 for en mindre.\n2. Del totalen på summen av tallene.\n3. Gang med tallet til hver person. Avgjør på forhånd hvem som tar det som blir til overs.',
        },
        second: {
          title: 'Eller bestem noen beløp',
          body: 'Du kan også bestemme beløpet til én person og dele resten likt. Trekk det faste beløpet fra totalen, og del på antall personer som er igjen.\nI WARICA kan du velge én av måtene for hver utgift.',
        },
      },
    },
    hasuu: {
      title: 'Slik deler dere en regning som ikke går opp',
      description:
        'Hvem betaler ørene som blir til overs? Måter å håndtere beløp som ikke går opp på, og hvordan du kontrollerer at totalen stemmer.',
      lead: 'Del 10,00 på tre personer, så blir det 3,33 på hver og 0,01 til overs. Det er lite, men hvis du ser bort fra det, stemmer ikke totalen lenger. Bli enige om hvordan dere gjør det, så holder det å regne én gang.',
      event: 'Kafé',
      people: {
        a: 'Nora',
        b: 'Jakob',
        c: 'Emil',
      },
      memos: {
        cake: 'Kake',
      },
      note: 'Det som blir til overs, går til personene i den rekkefølgen de ble lagt til, så Nora betaler den ekstra enheten.',
      sections: {
        first: {
          title: 'Tre vanlige måter',
          body: 'Fordel det: Noen betaler én enhet mer. Totalen stemmer alltid. Slik gjør WARICA det.\nBetaleren tar det: Rund ned for alle, og den som betalte, tar resten.\nRund opp: enklere når dere samler inn kontanter. Bli først enige om hva dere gjør med det overskytende.',
        },
        second: {
          title: 'Kontroller resultatet',
          body: 'Legg sammen «betalt minus del» for alle, så blir det alltid null. Hvis ikke har noe som ble til overs, forsvunnet på veien.',
        },
      },
    },
  },
};
