import type { Content } from './types';

export const ro: Content = {
  about: {
    title: 'WARICA | Împarte cheltuieli gratuit, fără reclame și fără cont',
    description:
      'Descoperă WARICA, aplicația care arată cine cui datorează după o excursie sau o cină. Împarte egal, proporțional sau pe sume, marchează ce s-a plătit și distribuie rezultatele printr-un link.',
    heading: 'Cine cui datorează și cât?',
    lead: 'Notează doar cine a plătit și decontați totul o singură dată la final. Împarte cheltuieli gratuit, fără reclame și fără cont.',
    start: 'Folosește în browser',
    screenResult: 'Rezultate care arată cu săgeți cine cui plătește și cât',
    screenPayment: 'O cheltuială împărțită proporțional între persoane',
    featuresTitle: 'Ce face',
    features: {
      settle: {
        title: 'Mai puține plăți',
        body: 'Chiar dacă toți au plătit câte ceva, diferențele se compensează. Nu e nevoie niciodată de mai multe plăți decât numărul persoanelor minus unu.',
      },
      fair: {
        title: 'Corect pentru toți',
        body: 'Lasă-i deoparte pe cei care nu au băut, lasă pe cineva să plătească mai mult sau stabilește sume exacte. Alegi la fiecare cheltuială.',
      },
      exact: {
        title: 'Totaluri exacte',
        body: 'Restul se împarte până la ultimul ban și poți verifica partea fiecăruia.',
      },
      link: {
        title: 'Notați împreună, fără aplicație',
        body: 'Trimite un link și toți pot adăuga cheltuieli în browser. Poți distribui și doar rezultatul.',
      },
      paid: {
        title: 'Ții evidența plăților',
        body: 'Marchează plățile făcute. Plățile celorlalți nu se schimbă.',
      },
      abroad: {
        title: 'Funcționează oriunde',
        body: 'Alege dintre peste 60 de monede pentru fiecare eveniment. Înregistrarea și calculul merg și fără conexiune. Cheltuielile plătite în altă monedă se pot converti la cursul introdus de tine.',
      },
    },
    stepsTitle: 'Trei pași',
    steps: {
      members: 'Adaugă numele tuturor',
      payments: 'Înregistrează fiecare cheltuială pe loc',
      send: 'Vezi rezultatele și trimite-le prietenilor',
    },
    privacyTitle: 'Pe dispozitivul tău până distribui',
    privacyBody:
      'Numele și sumele nu sunt trimise către un server WARICA până nu folosești „Notați împreună”. Acele evenimente sunt salvate criptat, deci nu le putem citi, și se șterg la 90 de zile după ultima modificare.',
    endTitle: 'Încearcă la următoarea notă',
  },
  support: {
    title: 'Întrebări frecvente și asistență | WARICA',
    description:
      'Răspunsuri despre folosirea WARICA, locul în care se află datele tale, linkurile distribuite și monede, precum și cum ne contactezi.',
    questions: {
      price: {
        q: 'Costă ceva sau am nevoie de cont?',
        a: 'Nici una, nici alta. Nu există nici reclame, nici achiziții în aplicație.',
      },
      friends: {
        q: 'Prietenii mei au nevoie de aplicație?',
        a: 'Nu. Trimite un link prin „Notați împreună” și vor putea adăuga cheltuieli în browser. O singură persoană poate și să noteze tot, apoi să trimită rezultatul ca text sau link.',
      },
      link: {
        q: 'Ce conține un link distribuit?',
        a: 'Numele evenimentului, totalul, numărul de persoane și de cheltuieli și cine cui datorează. Nu include cheltuielile individuale. Oricine are linkul poate vedea conținutul, așa că ai grijă cui îl trimiți. Conținutul este chiar în link și nu se trimite la un server WARICA la deschidere.',
      },
      data: {
        q: 'Unde se păstrează datele mele?',
        a: 'Pe dispozitivul tău. Doar evenimentele pentru care folosești „Notați împreună” sunt salvate criptat și pe serverul nostru și păstrate la fel pe dispozitivele participante. Se șterg de pe server la 90 de zile după ultima modificare sau când închei distribuirea pentru toți.',
      },
      split: {
        q: 'Poate o persoană să plătească mai mult decât celelalte?',
        a: 'Da. La „Mod de împărțire”, alege proporții sau stabilește sume. Când stabilești sume, cei lăsați necompletați împart egal restul.',
      },
      currency: {
        q: 'Pot folosi alte monede?',
        a: 'Poți alege o monedă pentru fiecare eveniment. Selecteaz-o pe ecranul Persoane înainte de a înregistra cheltuieli. Cheltuielile plătite în altă monedă se pot converti la cursul introdus de tine.',
      },
      next: {
        q: 'Cum o folosesc la următoarea întâlnire?',
        a: 'Deschide „Evenimente” în partea de sus și alege „Începe cu aceleași persoane”. Evenimentul curent rămâne în listă. Săgeata circulară de sus golește doar cheltuielile evenimentului curent.',
      },
      send: {
        q: 'Pot trimite bani din aplicație?',
        a: 'WARICA nu transferă bani. Trimite-i chiar tu, printr-o aplicație de plăți sau transfer bancar. La evenimentele în yeni japonezi poți atașa la rezultate un link de solicitare PayPay.',
      },
    },
    contact: 'Contact',
    contactBody:
      'Semnalează probleme sau idei în GitHub Issues. Este un loc public, așa că nu include date personale precum nume sau sume.',
    contactLink: 'Deschide GitHub Issues',
  },
  privacy: {
    title: 'Politica de confidențialitate | WARICA',
    lead: 'WARICA funcționează fără cont. Ce introduci este salvat pe dispozitivul tău. Doar evenimentele pentru care folosești „Notați împreună” sunt salvate pe serverul nostru, în formă criptată.',
    heading: 'Cum sunt tratate datele',
    sections: {
      collect: {
        title: '1. Date colectate',
        body: 'Aplicația nu cere cont sau autentificare și nu colectează adrese de e-mail, locația, identificatori de publicitate sau jurnale de utilizare. Când folosești „Notați împreună”, salvăm în formă criptată conținutul descris la punctul 2. Cheia de criptare se află doar în linkul de invitație și nu este trimisă niciodată către server, așa că dezvoltatorul nu poate citi conținutul.',
      },
      storage: {
        title: '2. Unde se păstrează datele',
        body: 'Numele evenimentelor și ale persoanelor, cheltuielile și linkurile PayPay sunt salvate pe dispozitivul tău. Doar pentru evenimentele la care folosești „Notați împreună”, numele evenimentului, numele persoanelor, moneda, cheltuielile și plățile efectuate sunt criptate și salvate pe servere ale Cloudflare, Inc. (linkurile PayPay nu sunt incluse). Oricine are linkul de invitație le poate vedea și edita. Adresa ta IP, care ajunge la server la fiecare conectare, este folosită doar pentru prevenirea abuzurilor și nu este păstrată de WARICA.',
      },
      external: {
        title: '3. Alte servicii',
        body: 'Un link distribuit conține numele evenimentului, totalul, numărul de persoane și de cheltuieli și cine cui datorează. Conținutul se află după „#” în link și nu se trimite la serverul nostru la deschidere. Oricine are linkul îl poate vedea. Distribuirea rezultatelor sau deschiderea unui link PayPay te duce la meniul de distribuire al dispozitivului, la altă aplicație sau la browser doar când atingi butonul. Aceste servicii au propriile politici de confidențialitate.',
      },
      remove: {
        title: '4. Ștergerea datelor',
        body: 'Poți șterge oricând tot ce este salvat pe dispozitiv, golind datele în aplicație sau dezinstalând-o. Conținutul salvat pe server se șterge imediat când alegi „Încheie pentru toți” sau, în caz contrar, la 90 de zile după ultima modificare. Dezinstalarea aplicației nu îl șterge imediat. Copiile ajunse deja pe dispozitivele altora rămân acolo.',
      },
    },
  },
  guide: {
    step: 'Ghid',
    example: 'Exemplu: {event} ({members})',
    paidBy: 'Plătit de {name}',
    byAll: 'Împărțit între toți',
    bySome: 'Împărțit între {names}',
    transfers: 'Rezultat: numărul plăților: {count}',
    start: 'Împarte propria notă',
  },
  guides: {
    ryokou: {
      title: 'Cum împarți costurile unei excursii când toți au plătit câte ceva',
      description:
        'Tu ai rezervat hotelul, un prieten a plătit mașina. Cum decontați o excursie o singură dată la final, cu un exemplu calculat.',
      lead: 'Într-o excursie, persoane diferite plătesc hotelul, transportul și mâncarea. În loc să vă dați banii înapoi de fiecare dată, notați tot și decontați diferențele o singură dată la final. Înseamnă mai puține plăți și mai puține calcule.',
      event: 'Excursie de două zile',
      people: {
        a: 'Maria',
        b: 'Andrei',
        c: 'Matei',
        d: 'Ioana',
      },
      memos: {
        stay: 'Hotel',
        car: 'Mașină închiriată',
        drinks: 'Băuturi la cină',
        lunch: 'Prânzul din ziua a doua',
      },
      note: 'Ioana nu a băut, așa că nu este inclusă la „Băuturi la cină”.',
      sections: {
        first: {
          title: 'Trei pași',
          body: '1. Când plătește cineva, notați cine, cât, pentru ce și pentru cine.\n2. După excursie, scădeți din cât a plătit fiecare partea sa. Cine e pe plus primește bani; cine e pe minus datorează.\n3. Cei pe minus îi plătesc pe cei pe plus până când toți ajung la zero. Cu n persoane nu e nevoie niciodată de mai mult de n − 1 plăți.',
        },
        second: {
          title: 'Cum evitați discuțiile',
          body: 'Lăsați persoanele în afara cheltuielilor la care nu au participat. E mai sigur să faceți asta la înregistrare decât să corectați ulterior.\nPăstrați bonurile până când totul e decontat, ca sumele să fie ușor de verificat.',
        },
      },
    },
    nomikai: {
      title: 'Cum împarți nota când unii nu beau',
      description:
        'Unii nu beau, alții vin târziu. Cum împărțiți corect o ieșire separând mâncarea, băuturile și al doilea local.',
      lead: 'Împărțirea egală e nedreaptă pentru cei care nu au băut sau au venit târziu. Separați mâncarea de băuturi și primul local de al doilea și împărțiți fiecare parte doar între participanți. Sumele sunt atunci ușor de explicat.',
      event: 'Ieșire în oraș',
      people: {
        a: 'Elena',
        b: 'Ioana',
        c: 'Andrei',
        d: 'Ana',
      },
      memos: {
        food: 'Mâncare la restaurant',
        drinks: 'Băuturi la restaurant',
        second: 'Al doilea bar',
      },
      note: 'Ioana nu a băut, iar Ana a venit la al doilea bar.',
      sections: {
        first: {
          title: 'Cum împărțiți',
          body: 'Împărțiți mâncarea între cei care au mâncat și băuturile între cei care au băut. Chiar și cu o singură notă, înregistrarea ca două cheltuieli dă același rezultat.\nTratați al doilea bar ca pe o cheltuială separată pentru cei care au mers.',
        },
        second: {
          title: 'Mai ușor pentru organizator',
          body: 'Spune cum împărțiți înainte să vină nota și nu va trebui să explici după.\nTrimite rezultatele în aceeași zi. Cu cât aștepți mai mult, cu atât e mai greu să ceri banii.',
        },
      },
    },
    keisha: {
      title: 'Împărțirea proporțională a notei când cineva plătește mai mult',
      description:
        'Șefa plătește mai mult, noul venit mai puțin. Cum împărțiți proporțional o notă, cu un exemplu calculat.',
      lead: 'Când veniturile sau funcțiile diferă, o proporție poate părea mai corectă decât sumele egale. Stabiliți mai întâi proporția și aceeași regulă funcționează oricare ar fi totalul.',
      event: 'Cină de bun venit',
      people: {
        a: 'Șefa',
        b: 'Seniora',
        c: 'Coleg',
        d: 'Nou-venit',
      },
      memos: {
        dinner: 'Cină',
      },
      note: 'Proporția este șefa 3, colega senioră 2, colegul 2, noul venit 1. Nota a plătit-o colega senioră.',
      sections: {
        first: {
          title: 'Calculul proporțional',
          body: '1. Dați fiecăruia un număr. Dacă ezitați, folosiți 2 pentru o parte obișnuită, 3 pentru una mai mare și 1 pentru una mai mică.\n2. Împărțiți totalul la suma numerelor.\n3. Înmulțiți cu numărul fiecăruia. Hotărâți dinainte cine preia restul.',
        },
        second: {
          title: 'Sau stabiliți unele sume',
          body: 'Puteți și să stabiliți suma unei persoane și să împărțiți egal restul. Scădeți suma fixă din total, apoi împărțiți la numărul persoanelor rămase.\nÎn WARICA poți alege oricare dintre variante la fiecare cheltuială.',
        },
      },
    },
    hasuu: {
      title: 'Cum împarți o notă care nu se împarte exact',
      description:
        'Cine plătește banii rămași? Cum tratați sumele care nu se împart exact și cum verificați dacă totalul e corect.',
      lead: 'Împărțiți 10,00 la trei persoane: ies câte 3,33 și rămâne 0,01. E puțin, dar dacă îl ignorați, totalul nu mai iese. Stabiliți cum procedați și calculați o singură dată.',
      event: 'Cafenea',
      people: {
        a: 'Maria',
        b: 'Andrei',
        c: 'Matei',
      },
      memos: {
        cake: 'Tort',
      },
      note: 'Restul revine persoanelor în ordinea adăugării, așa că Maria plătește unitatea în plus.',
      sections: {
        first: {
          title: 'Trei moduri obișnuite',
          body: 'Distribuire: unii plătesc cu o unitate mai mult. Totalul iese mereu. Așa face WARICA.\nAcoperă plătitorul: se rotunjește în jos pentru toți, iar cel care a plătit preia restul.\nRotunjire în sus: mai ușor când strângeți numerar. Stabiliți mai întâi ce faceți cu surplusul.',
        },
        second: {
          title: 'Verificarea rezultatului',
          body: 'Adunați „plătit minus parte” pentru toți și obțineți mereu zero. Dacă nu, s-a pierdut undeva un rest.',
        },
      },
    },
  },
};
