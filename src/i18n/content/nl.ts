import type { Content } from './types';

export const nl: Content = {
  about: {
    title: 'WARICA | Gratis kosten delen, zonder advertenties en account',
    description:
      'Maak kennis met WARICA, de app die na een reis of etentje laat zien wie aan wie moet betalen. Verdeel gelijk, naar verhouding of per bedrag, houd bij wat betaald is en deel de resultaten met een link.',
    heading: 'Wie moet hoeveel aan wie betalen?',
    lead: 'Noteer gewoon wie heeft betaald en reken aan het eind alles in één keer af. Gratis kosten delen, zonder advertenties en zonder account.',
    start: 'Gebruik het in je browser',
    screenResult: 'Afrekening die met pijlen laat zien wie hoeveel aan wie betaalt',
    screenPayment: 'Een uitgave die naar verhouding is verdeeld',
    featuresTitle: 'Wat de app doet',
    features: {
      settle: {
        title: 'Minder betalingen',
        body: 'Ook als iedereen iets heeft betaald, worden de verschillen verrekend. Er zijn nooit meer betalingen nodig dan het aantal personen min één.',
      },
      fair: {
        title: 'Eerlijk voor iedereen',
        body: 'Laat mensen weg die niet dronken, laat iemand een groter deel betalen of stel exacte bedragen in. Je kiest het per uitgave.',
      },
      exact: {
        title: 'Totalen die kloppen',
        body: 'Wat overblijft wordt tot op de laatste cent verdeeld, en je kunt ieders deel controleren.',
      },
      link: {
        title: 'Samen noteren, zonder de app',
        body: 'Stuur een link en iedereen kan in de browser uitgaven toevoegen. Je kunt ook alleen het resultaat delen.',
      },
      paid: {
        title: 'Houd bij wat betaald is',
        body: 'Markeer betalingen als betaald. De betalingen van anderen veranderen daardoor niet.',
      },
      abroad: {
        title: 'Werkt overal',
        body: 'Kies per evenement uit meer dan 60 valuta’s. Noteren en berekenen werkt ook zonder verbinding. Uitgaven in een andere valuta kun je omrekenen met een koers die je zelf invult.',
      },
    },
    stepsTitle: 'Drie stappen',
    steps: {
      members: 'Voeg ieders naam toe',
      payments: 'Noteer elke uitgave meteen',
      send: 'Bekijk de resultaten en stuur ze naar je vrienden',
    },
    privacyTitle: 'Op je apparaat totdat je deelt',
    privacyBody:
      'Namen en bedragen gaan pas naar een server van WARICA als je ‘Samen noteren’ gebruikt. Die evenementen worden versleuteld opgeslagen, zodat wij ze niet kunnen lezen, en 90 dagen na de laatste wijziging verwijderd.',
    endTitle: 'Probeer het bij je volgende rekening',
  },
  support: {
    title: 'Veelgestelde vragen en hulp | WARICA',
    description:
      'Antwoorden over het gebruik van WARICA, waar je gegevens staan, deellinks en valuta’s, en hoe je contact opneemt.',
    questions: {
      price: {
        q: 'Kost het iets of heb ik een account nodig?',
        a: 'Geen van beide. Er zijn ook geen advertenties of in-app-aankopen.',
      },
      friends: {
        q: 'Hebben mijn vrienden de app nodig?',
        a: 'Nee. Stuur een link via ‘Samen noteren’, dan kunnen ze in de browser uitgaven toevoegen. Eén persoon kan ook alles noteren en het resultaat als tekst of link sturen.',
      },
      link: {
        q: 'Wat staat er in een deellink?',
        a: 'De naam van het evenement, het totaal, het aantal personen en uitgaven, en wie aan wie moet betalen. Afzonderlijke uitgaven staan er niet in. Iedereen met de link kan dit zien, dus let op naar wie je hem stuurt. De inhoud zit in de link zelf en wordt bij het openen niet naar een WARICA-server gestuurd.',
      },
      data: {
        q: 'Waar staan mijn gegevens?',
        a: 'Op je apparaat. Alleen evenementen waarvoor je ‘Samen noteren’ gebruikt, worden versleuteld ook op onze server opgeslagen en op de deelnemende apparaten gelijk gehouden. Ze worden 90 dagen na de laatste wijziging van de server verwijderd, of zodra je het delen voor iedereen beëindigt.',
      },
      split: {
        q: 'Kan iemand meer betalen dan de anderen?',
        a: 'Ja. Kies bij ‘Verdeling’ een verhouding of stel bedragen in. Bij ingestelde bedragen deelt wie leeg blijft de rest gelijk.',
      },
      currency: {
        q: 'Kan ik andere valuta’s gebruiken?',
        a: 'Je kunt per evenement één valuta kiezen. Doe dat op het scherm Personen voordat je uitgaven noteert. Uitgaven in een andere valuta kun je omrekenen met een koers die je zelf invult.',
      },
      next: {
        q: 'Hoe gebruik ik het voor de volgende keer?',
        a: 'Open bovenaan ‘Evenementen’ en kies ‘Met dezelfde personen starten’. Het huidige evenement blijft in de lijst staan. De ronde pijl bovenaan wist alleen de uitgaven van het huidige evenement.',
      },
      send: {
        q: 'Kan ik geld sturen met de app?',
        a: 'WARICA verplaatst geen geld. Stuur het zelf met een betaalapp of overboeking. Bij evenementen in Japanse yen kun je een PayPay-betaalverzoek aan de resultaten toevoegen.',
      },
    },
    contact: 'Contact',
    contactBody:
      'Meld problemen of ideeën in GitHub Issues. Dat is een openbare plek, dus vermeld geen persoonlijke gegevens zoals namen of bedragen.',
    contactLink: 'GitHub Issues openen',
  },
  privacy: {
    title: 'Privacybeleid | WARICA',
    lead: 'WARICA werkt zonder account. Je invoer wordt op je apparaat opgeslagen. Alleen evenementen waarvoor je ‘Samen noteren’ gebruikt, worden versleuteld op onze server opgeslagen.',
    heading: 'Hoe we met gegevens omgaan',
    sections: {
      collect: {
        title: '1. Gegevens die we verzamelen',
        body: 'De app heeft geen account of aanmelding nodig en verzamelt geen e-mailadressen, locatie, advertentie-ID’s of gebruikslogboeken. Als je ‘Samen noteren’ gebruikt, slaan we de inhoud die in punt 2 staat versleuteld op. De sleutel zit alleen in de uitnodigingslink en wordt nooit naar de server gestuurd, dus de ontwikkelaar kan de inhoud niet lezen.',
      },
      storage: {
        title: '2. Waar gegevens staan',
        body: 'Namen van evenementen en personen, uitgaven en PayPay-verzoeklinks worden op je apparaat opgeslagen. Alleen bij evenementen waarvoor je ‘Samen noteren’ gebruikt, worden de naam van het evenement, de namen van personen, de valuta, de uitgaven en de betaalde bedragen versleuteld en opgeslagen op servers van Cloudflare, Inc. (PayPay-links horen daar niet bij). Iedereen met de uitnodigingslink kan ze bekijken en bewerken. Je IP-adres, dat bij elke verbinding de server bereikt, wordt alleen gebruikt om misbruik te voorkomen en wordt niet door WARICA bewaard.',
      },
      external: {
        title: '3. Andere diensten',
        body: 'Een deellink bevat de naam van het evenement, het totaal, het aantal personen en uitgaven, en wie aan wie moet betalen. De inhoud staat na het ‘#’ in de link en wordt bij het openen niet naar onze server gestuurd. Iedereen met de link kan die zien. Resultaten delen of een PayPay-betaalverzoek openen brengt je alleen naar het deelmenu van je apparaat, een andere app of een browser wanneer je erop tikt. Die diensten volgen hun eigen privacybeleid.',
      },
      remove: {
        title: '4. Gegevens verwijderen',
        body: 'Je kunt alles wat op je apparaat is opgeslagen op elk moment verwijderen door het in de app te wissen of de app te verwijderen. Inhoud op de server wordt direct verwijderd als je ‘Delen voor iedereen beëindigen’ kiest, en anders 90 dagen na de laatste wijziging. De app verwijderen wist die inhoud niet meteen. Kopieën die al op apparaten van anderen staan, blijven daar.',
      },
    },
  },
  guide: {
    step: 'Uitleg',
    example: 'Voorbeeld: {event} ({members})',
    paidBy: 'Betaald door {name}',
    byAll: 'Verdeeld over iedereen',
    bySome: 'Verdeeld over {names}',
    transfers: 'Resultaat: aantal betalingen: {count}',
    start: 'Deel je eigen rekening',
  },
  guides: {
    ryokou: {
      title: 'Reiskosten delen als iedereen iets heeft betaald',
      description:
        'Jij boekte het hotel, een vriend betaalde de auto. Zo reken je een reis aan het eind in één keer af, met een uitgewerkt voorbeeld.',
      lead: 'Op reis betalen verschillende mensen voor hotel, vervoer en eten. In plaats van elkaar steeds terug te betalen, noteer je alles en verreken je de verschillen één keer aan het eind. Dat scheelt betalingen en rekenwerk.',
      event: 'Tweedaagse reis',
      people: {
        a: 'Sanne',
        b: 'Daan',
        c: 'Bram',
        d: 'Lotte',
      },
      memos: {
        stay: 'Hotel',
        car: 'Huurauto',
        drinks: 'Drankjes bij het eten',
        lunch: 'Lunch op dag 2',
      },
      note: 'Lotte dronk niet mee en telt daarom niet mee bij ‘Drankjes bij het eten’.',
      sections: {
        first: {
          title: 'Drie stappen',
          body: '1. Noteer bij elke betaling wie betaalde, hoeveel, waarvoor en voor wie.\n2. Trek na de reis van wat elke persoon heeft betaald zijn deel af. Wie in de plus staat, krijgt geld terug; wie in de min staat, moet betalen.\n3. Wie in de min staat, betaalt wie in de plus staat tot iedereen op nul staat. Met n personen zijn er nooit meer dan n − 1 betalingen nodig.',
        },
        second: {
          title: 'Ruzie voorkomen',
          body: 'Laat mensen weg bij uitgaven waaraan ze niet meededen. Dat meteen bij het noteren doen is betrouwbaarder dan achteraf verbeteren.\nBewaar bonnetjes tot alles is afgerekend, zodat je bedragen makkelijk kunt controleren.',
        },
      },
    },
    nomikai: {
      title: 'De rekening delen als niet iedereen drinkt',
      description:
        'Sommigen drinken niet en sommigen komen later. Zo verdeel je een avond uit eerlijk door eten, drankjes en de tweede plek te scheiden.',
      lead: 'Gelijk delen is vervelend voor wie niet dronk of later kwam. Houd eten en drankjes apart, en ook de eerste en de tweede plek, en verdeel elk deel alleen over wie meedeed. De bedragen zijn dan makkelijk uit te leggen.',
      event: 'Avondje uit',
      people: {
        a: 'Emma',
        b: 'Lotte',
        c: 'Daan',
        d: 'Fleur',
      },
      memos: {
        food: 'Eten in het restaurant',
        drinks: 'Drankjes in het restaurant',
        second: 'Tweede bar',
      },
      note: 'Lotte dronk niet mee en Fleur kwam er bij de tweede bar bij.',
      sections: {
        first: {
          title: 'Zo verdeel je het',
          body: 'Verdeel het eten over wie at en de drankjes over wie dronk. Ook bij één rekening geeft noteren als twee uitgaven hetzelfde resultaat.\nZie de tweede bar als een aparte uitgave voor wie meeging.',
        },
        second: {
          title: 'Makkelijker voor wie organiseert',
          body: 'Zeg vóór de rekening komt hoe je gaat delen, dan hoef je later niets uit te leggen.\nStuur de resultaten dezelfde dag. Hoe langer je wacht, hoe lastiger het vragen wordt.',
        },
      },
    },
    keisha: {
      title: 'Een rekening naar verhouding delen als iemand meer betaalt',
      description:
        'De manager betaalt meer, de nieuwkomer minder. Zo deel je een rekening naar verhouding, met een uitgewerkt voorbeeld.',
      lead: 'Als inkomens of functies verschillen, kan een verhouding eerlijker voelen dan gelijke bedragen. Spreek eerst de verhouding af, dan werkt dezelfde regel bij elk totaal.',
      event: 'Welkomstetentje',
      people: {
        a: 'Manager',
        b: 'Senior',
        c: 'Collega',
        d: 'Nieuwkomer',
      },
      memos: {
        dinner: 'Etentje',
      },
      note: 'De verhouding is manager 3, senior 2, collega 2, nieuwkomer 1. De senior betaalde de rekening.',
      sections: {
        first: {
          title: 'Berekenen naar verhouding',
          body: '1. Geef iedereen een getal. Neem bij twijfel 2 voor een gewoon deel, 3 voor een groter en 1 voor een kleiner deel.\n2. Deel het totaal door de som van de getallen.\n3. Vermenigvuldig met ieders getal. Spreek vooraf af wie neemt wat overblijft.',
        },
        second: {
          title: 'Of enkele bedragen vastzetten',
          body: 'Je kunt ook het bedrag van één persoon vastzetten en de rest gelijk delen. Trek het vaste bedrag van het totaal af en deel door de overige personen.\nIn WARICA kies je per uitgave een van beide manieren.',
        },
      },
    },
    hasuu: {
      title: 'Een rekening delen die niet precies uitkomt',
      description:
        'Wie betaalt de laatste centen? Manieren om om te gaan met bedragen die niet precies te delen zijn, en hoe je controleert of het totaal klopt.',
      lead: 'Deel 10,00 door drie personen en je krijgt 3,33 per persoon, met 0,01 over. Het is weinig, maar als je het negeert, klopt het totaal niet meer. Spreek af hoe je ermee omgaat en je hoeft maar één keer te rekenen.',
      event: 'Koffie met taart',
      people: {
        a: 'Sanne',
        b: 'Daan',
        c: 'Bram',
      },
      memos: {
        cake: 'Taart',
      },
      note: 'Wat overblijft gaat naar personen in de volgorde waarin ze zijn toegevoegd, dus Sanne betaalt de extra eenheid.',
      sections: {
        first: {
          title: 'Drie gebruikelijke manieren',
          body: 'Verdelen: sommigen betalen één eenheid meer. Het totaal klopt altijd. Zo doet WARICA het.\nDe betaler vangt het op: iedereen wordt naar beneden afgerond en wie betaalde neemt de rest.\nNaar boven afronden: handiger als je contant geld ophaalt. Spreek eerst af wat er met het extra bedrag gebeurt.',
        },
        second: {
          title: 'Het resultaat controleren',
          body: 'Tel voor iedereen ‘betaald min deel’ op en je komt altijd op nul uit. Zo niet, dan is er ergens een restbedrag verdwenen.',
        },
      },
    },
  },
};
