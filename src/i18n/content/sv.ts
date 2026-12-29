import type { Content } from './types';

export const sv: Content = {
  about: {
    title: 'WARICA | Dela kostnader gratis, utan reklam och konto',
    description:
      'Möt WARICA, appen som visar vem som är skyldig vem efter en resa eller middag. Dela lika, efter andelar eller med belopp, håll koll på vad som är betalt och dela resultaten med en länk.',
    heading: 'Vem är skyldig vem, och hur mycket?',
    lead: 'Registrera vem som betalade och gör upp allt på en gång i slutet. Dela kostnader gratis, utan reklam och utan konto.',
    start: 'Använd i webbläsaren',
    screenResult: 'Uppgörelse som med pilar visar vem som betalar vem och hur mycket',
    screenPayment: 'En utgift som delas mellan personer efter andelar',
    featuresTitle: 'Det här gör appen',
    features: {
      settle: {
        title: 'Färre betalningar',
        body: 'Även när alla har betalat något kvittas skillnaderna. Det behövs aldrig fler betalningar än antalet personer minus en.',
      },
      fair: {
        title: 'Rättvist för alla',
        body: 'Uteslut dem som inte drack, låt någon betala en större del eller ange exakta belopp. Välj för varje utgift.',
      },
      exact: {
        title: 'Summor som stämmer',
        body: 'Det som blir över fördelas in i minsta öre, och du kan kontrollera varje persons del.',
      },
      link: {
        title: 'Registrera tillsammans, utan appen',
        body: 'Skicka en länk så kan alla lägga till utgifter i webbläsaren. Du kan också dela bara resultatet.',
      },
      paid: {
        title: 'Koll på vad som är betalt',
        body: 'Markera betalningar som betalda. De andras betalningar ändras inte.',
      },
      abroad: {
        title: 'Fungerar överallt',
        body: 'Välj bland mer än 60 valutor för varje evenemang. Du kan registrera och räkna utan uppkoppling. Utgifter som betalats i en annan valuta kan räknas om med en kurs du anger själv.',
      },
    },
    stepsTitle: 'Tre steg',
    steps: {
      members: 'Lägg till allas namn',
      payments: 'Registrera varje utgift direkt',
      send: 'Se resultaten och skicka dem till vännerna',
    },
    privacyTitle: 'På din enhet tills du delar',
    privacyBody:
      'Namn och belopp skickas inte till någon WARICA-server förrän du använder ”Registrera tillsammans”. De evenemangen sparas krypterade, så vi kan inte läsa dem, och raderas 90 dagar efter den senaste ändringen.',
    endTitle: 'Prova vid nästa nota',
  },
  support: {
    title: 'Vanliga frågor och hjälp | WARICA',
    description:
      'Svar om hur du använder WARICA, var dina uppgifter finns, delningslänkar och valutor, och hur du kontaktar oss.',
    questions: {
      price: {
        q: 'Kostar det något eller behövs ett konto?',
        a: 'Nej, inget av det. Det finns inte heller någon reklam eller några köp i appen.',
      },
      friends: {
        q: 'Behöver mina vänner appen?',
        a: 'Nej. Skicka en länk från ”Registrera tillsammans” så kan de lägga till utgifter i webbläsaren. En person kan också registrera allt och skicka resultatet som text eller länk.',
      },
      link: {
        q: 'Vad innehåller en delningslänk?',
        a: 'Evenemangets namn, totalsumman, antalet personer och utgifter och vem som är skyldig vem. Enskilda utgifter ingår inte. Alla som har länken kan se innehållet, så var försiktig med vem du skickar den till. Innehållet finns i själva länken och skickas inte till någon WARICA-server när den öppnas.',
      },
      data: {
        q: 'Var finns mina uppgifter?',
        a: 'På din enhet. Endast evenemang där du använder ”Registrera tillsammans” sparas också krypterat på vår server och hålls lika på de enheter som har gått med. De raderas från servern 90 dagar efter den senaste ändringen eller när du avslutar delningen för alla.',
      },
      split: {
        q: 'Kan en person betala mer än de andra?',
        a: 'Ja. Under ”Så delas utgiften” väljer du andelar eller anger belopp. När du anger belopp delar de som lämnas tomma lika på resten.',
      },
      currency: {
        q: 'Kan jag använda andra valutor?',
        a: 'Du kan välja en valuta per evenemang. Välj den på skärmen Personer innan du registrerar utgifter. Utgifter som betalats i en annan valuta kan räknas om med en kurs du anger själv.',
      },
      next: {
        q: 'Hur använder jag det till nästa träff?',
        a: 'Öppna ”Evenemang” högst upp och välj ”Starta med samma personer”. Det aktuella evenemanget finns kvar i listan. Den runda pilen högst upp rensar bara utgifterna i det aktuella evenemanget.',
      },
      send: {
        q: 'Kan jag skicka pengar från appen?',
        a: 'WARICA flyttar inga pengar. Skicka dem själv med en betalapp eller banköverföring. För evenemang i japanska yen kan du bifoga en PayPay-betalningsbegäran till resultaten.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Rapportera problem eller idéer i GitHub Issues. Det är en offentlig plats, så skriv inga personuppgifter som namn eller belopp.',
    contactLink: 'Öppna GitHub Issues',
  },
  privacy: {
    title: 'Integritetspolicy | WARICA',
    lead: 'WARICA fungerar utan konto. Det du skriver sparas på din enhet. Endast evenemang där du använder ”Registrera tillsammans” sparas på vår server, i krypterad form.',
    heading: 'Så hanteras uppgifter',
    sections: {
      collect: {
        title: '1. Uppgifter vi samlar in',
        body: 'Appen kräver varken konto eller inloggning och samlar inte in e-postadresser, plats, annons-id:n eller användningsloggar. När du använder ”Registrera tillsammans” sparar vi innehållet som beskrivs i punkt 2 i krypterad form. Krypteringsnyckeln finns bara i inbjudningslänken och skickas aldrig till servern, så utvecklaren kan inte läsa innehållet.',
      },
      storage: {
        title: '2. Var uppgifterna finns',
        body: 'Namn på evenemang och personer, utgifter och PayPay-länkar sparas på din enhet. Endast för evenemang där du använder ”Registrera tillsammans” krypteras evenemangets namn, personernas namn, valuta, utgifter och genomförda betalningar och sparas på servrar som drivs av Cloudflare, Inc. (PayPay-länkar ingår inte). Alla som har inbjudningslänken kan se och ändra dem. Din IP-adress, som når servern vid varje anslutning, används bara för att förhindra missbruk och sparas inte av WARICA.',
      },
      external: {
        title: '3. Andra tjänster',
        body: 'En delningslänk innehåller evenemangets namn, totalsumman, antalet personer och utgifter och vem som är skyldig vem. Innehållet kommer efter ”#” i länken och skickas inte till vår server när den öppnas. Alla som har länken kan se innehållet. När du delar resultat eller öppnar en PayPay-betalningsbegäran kommer du till enhetens delningsmeny, en annan app eller webbläsaren bara när du trycker på den. De tjänsterna följer sina egna integritetspolicyer.',
      },
      remove: {
        title: '4. Ta bort uppgifter',
        body: 'Du kan när som helst ta bort allt som sparats på enheten genom att rensa det i appen eller avinstallera appen. Innehåll på servern raderas direkt när du väljer ”Avsluta för alla”, annars 90 dagar efter den senaste ändringen. Det raderas inte direkt om du avinstallerar appen. Kopior som redan nått andras enheter finns kvar där.',
      },
    },
  },
  guide: {
    step: 'Guide',
    example: 'Exempel: {event} ({members})',
    paidBy: 'Betalades av {name}',
    byAll: 'Delas mellan alla',
    bySome: 'Delas mellan {names}',
    transfers: 'Resultat: antal betalningar: {count}',
    start: 'Dela din egen nota',
  },
  guides: {
    ryokou: {
      title: 'Så delar ni resekostnader när alla har betalat något',
      description:
        'Du bokade hotellet, en vän betalade bilen. Så gör ni upp en resa på en gång i slutet, med ett räkneexempel.',
      lead: 'På en resa betalar olika personer för hotell, transport och mat. I stället för att betala tillbaka varje gång registrerar ni allt och gör upp skillnaderna en gång i slutet. Det ger färre betalningar och mindre räknande.',
      event: 'Tvådagarsresa',
      people: {
        a: 'Elsa',
        b: 'Oscar',
        c: 'Hugo',
        d: 'Maja',
      },
      memos: {
        stay: 'Hotell',
        car: 'Hyrbil',
        drinks: 'Dryck till middagen',
        lunch: 'Lunch dag 2',
      },
      note: 'Maja drack inte, så hon är inte med på ”Dryck till middagen”.',
      sections: {
        first: {
          title: 'Tre steg',
          body: '1. När någon betalar, registrera vem som betalade, hur mycket, för vad och för vilka.\n2. Efter resan tar ni det varje person betalat och drar av personens del. De som ligger på plus får pengar tillbaka och de som ligger på minus är skyldiga pengar.\n3. De på minus betalar de på plus tills alla är på noll. Med n personer behövs aldrig fler än n − 1 betalningar.',
        },
        second: {
          title: 'Undvik bråk',
          body: 'Ta inte med personer i utgifter de inte deltog i. Det är säkrare att göra det vid registreringen än att rätta i efterhand.\nSpara kvitton tills allt är uppgjort så att beloppen är lätta att kontrollera.',
        },
      },
    },
    nomikai: {
      title: 'Så delar ni notan när alla inte dricker',
      description:
        'Några dricker inte och några kommer sent. Så delar ni en utekväll rättvist genom att skilja på mat, dryck och andra stället.',
      lead: 'Att dela lika är orättvist mot dem som inte drack eller kom sent. Skilj maten från drycken och första stället från det andra, och dela varje del bara mellan dem som var med. Då är beloppen lätta att förklara.',
      event: 'Utekväll',
      people: {
        a: 'Alice',
        b: 'Maja',
        c: 'Oscar',
        d: 'Wilma',
      },
      memos: {
        food: 'Mat på restaurangen',
        drinks: 'Dryck på restaurangen',
        second: 'Andra baren',
      },
      note: 'Maja drack inte, och Wilma anslöt vid andra baren.',
      sections: {
        first: {
          title: 'Så delar ni upp det',
          body: 'Dela maten mellan dem som åt och drycken mellan dem som drack. Även med en enda nota blir resultatet detsamma om ni registrerar den som två utgifter.\nHantera andra baren som en egen utgift för dem som följde med.',
        },
        second: {
          title: 'Enklare för den som ordnar',
          body: 'Säg hur ni ska dela innan notan kommer, så slipper du förklara efteråt.\nSkicka resultaten samma dag. Ju längre du väntar, desto svårare är det att be om pengarna.',
        },
      },
    },
    keisha: {
      title: 'Dela en nota efter andelar när någon betalar mer',
      description:
        'Chefen betalar mer, den nyanställda mindre. Så delar ni en nota efter andelar, med ett räkneexempel.',
      lead: 'När inkomster eller roller skiljer sig kan andelar kännas rättvisare än lika belopp. Kom överens om andelarna först, så fungerar samma regel oavsett vad summan blir.',
      event: 'Välkomstmiddag',
      people: {
        a: 'Chef',
        b: 'Senior',
        c: 'Kollega',
        d: 'Nyanställd',
      },
      memos: {
        dinner: 'Middag',
      },
      note: 'Andelarna är chef 3, senior 2, kollega 2 och nyanställd 1. Den seniora kollegan betalade notan.',
      sections: {
        first: {
          title: 'Räkna med andelar',
          body: '1. Ge varje person en siffra. Är du osäker, ta 2 för en vanlig del, 3 för en större och 1 för en mindre.\n2. Dela totalen med summan av siffrorna.\n3. Multiplicera med varje persons siffra. Bestäm i förväg vem som tar det som blir över.',
        },
        second: {
          title: 'Eller bestäm vissa belopp',
          body: 'Du kan också bestämma en persons belopp och dela resten lika. Dra av det fasta beloppet från totalen och dela med antalet personer som är kvar.\nI WARICA kan du välja vilket sätt som helst för varje utgift.',
        },
      },
    },
    hasuu: {
      title: 'Så delar ni en nota som inte går jämnt upp',
      description:
        'Vem betalar örena som blir över? Sätt att hantera belopp som inte går jämnt upp, och hur du kontrollerar att totalen stämmer.',
      lead: 'Dela 10,00 på tre personer så blir det 3,33 var och 0,01 över. Det är lite, men om du struntar i det stämmer inte totalen längre. Kom överens om hur ni gör, så räcker det att räkna en gång.',
      event: 'Fika',
      people: {
        a: 'Elsa',
        b: 'Oscar',
        c: 'Hugo',
      },
      memos: {
        cake: 'Tårta',
      },
      note: 'Det som blir över går till personerna i den ordning de lades till, så Elsa betalar den extra enheten.',
      sections: {
        first: {
          title: 'Tre vanliga sätt',
          body: 'Fördela: några betalar en enhet mer. Totalen stämmer alltid. Så gör WARICA.\nBetalaren tar det: avrunda alla nedåt, och den som betalade tar resten.\nAvrunda uppåt: enklare när ni samlar in kontanter. Kom först överens om vad som händer med överskottet.',
        },
        second: {
          title: 'Kontrollera resultatet',
          body: 'Lägg ihop ”betalat minus del” för alla så blir det alltid noll. Annars har något som blev över försvunnit på vägen.',
        },
      },
    },
  },
};
