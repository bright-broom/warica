import type { Content } from './types';

export const pl: Content = {
  about: {
    title: 'WARICA | Darmowe dzielenie wydatków bez reklam i rejestracji',
    description:
      'Poznaj WARICA, aplikację, która po wyjeździe lub kolacji pokazuje, kto komu jest winien. Dziel po równo, według proporcji lub kwot, oznaczaj zapłacone i udostępniaj wyniki linkiem.',
    heading: 'Kto komu ile jest winien?',
    lead: 'Wystarczy zapisywać, kto płacił, i na końcu rozliczyć wszystko naraz. Darmowe dzielenie wydatków, bez reklam i bez konta.',
    start: 'Użyj w przeglądarce',
    screenResult: 'Wyniki pokazujące strzałkami, kto komu ile płaci',
    screenPayment: 'Wydatek podzielony między osoby według proporcji',
    featuresTitle: 'Co potrafi',
    features: {
      settle: {
        title: 'Mniej płatności',
        body: 'Nawet gdy każdy za coś zapłacił, różnice są kompensowane. Nigdy nie potrzeba więcej płatności niż liczba osób minus jeden.',
      },
      fair: {
        title: 'Sprawiedliwie dla wszystkich',
        body: 'Pomiń tych, którzy nie pili, pozwól komuś zapłacić więcej albo ustal dokładne kwoty. Wybierasz przy każdym wydatku.',
      },
      exact: {
        title: 'Sumy, które się zgadzają',
        body: 'Reszta jest rozdzielana co do ostatniego grosza, a udział każdej osoby można sprawdzić.',
      },
      link: {
        title: 'Zapisujcie razem, bez aplikacji',
        body: 'Wyślij link, a wszyscy będą mogli dodawać wydatki w przeglądarce. Możesz też udostępnić sam wynik.',
      },
      paid: {
        title: 'Kontroluj, co zapłacono',
        body: 'Oznaczaj wykonane płatności. Płatności innych osób się nie zmienią.',
      },
      abroad: {
        title: 'Działa wszędzie',
        body: 'Dla każdego wydarzenia wybierz jedną z ponad 60 walut. Zapisywanie i obliczanie działa bez połączenia. Wydatki w innej walucie można przeliczyć po kursie, który wpiszesz.',
      },
    },
    stepsTitle: 'Trzy kroki',
    steps: {
      members: 'Dodaj imiona wszystkich',
      payments: 'Zapisuj każdy wydatek na bieżąco',
      send: 'Zobacz wyniki i wyślij je znajomym',
    },
    privacyTitle: 'Na Twoim urządzeniu, dopóki nie udostępnisz',
    privacyBody:
      'Imiona i kwoty nie są wysyłane na serwer WARICA, dopóki nie użyjesz funkcji „Zapisujcie razem”. Takie wydarzenia są przechowywane w postaci zaszyfrowanej, więc nie możemy ich odczytać, i usuwane 90 dni po ostatniej zmianie.',
    endTitle: 'Wypróbuj przy następnym rachunku',
  },
  support: {
    title: 'Częste pytania i pomoc | WARICA',
    description:
      'Odpowiedzi o korzystaniu z WARICA, miejscu przechowywania danych, udostępnianych linkach i walutach oraz o kontakcie.',
    questions: {
      price: {
        q: 'Czy to coś kosztuje albo wymaga konta?',
        a: 'Ani jedno, ani drugie. Nie ma też reklam ani zakupów w aplikacji.',
      },
      friends: {
        q: 'Czy moi znajomi potrzebują aplikacji?',
        a: 'Nie. Wyślij link z funkcji „Zapisujcie razem”, a będą mogli dodawać wydatki w przeglądarce. Jedna osoba może też zapisać wszystko i wysłać wynik jako tekst lub link.',
      },
      link: {
        q: 'Co zawiera udostępniony link?',
        a: 'Nazwę wydarzenia, sumę, liczbę osób i wydatków oraz to, kto komu jest winien. Nie zawiera poszczególnych wydatków. Każdy, kto ma link, może to zobaczyć, więc uważaj, komu go wysyłasz. Zawartość jest w samym linku i nie jest wysyłana na serwer WARICA przy otwarciu.',
      },
      data: {
        q: 'Gdzie są przechowywane moje dane?',
        a: 'Na Twoim urządzeniu. Tylko wydarzenia, w których używasz funkcji „Zapisujcie razem”, są też zapisywane w postaci zaszyfrowanej na naszym serwerze i uzgadniane między urządzeniami, które dołączyły. Są usuwane z serwera 90 dni po ostatniej zmianie albo gdy zakończysz udostępnianie dla wszystkich.',
      },
      split: {
        q: 'Czy jedna osoba może zapłacić więcej niż inne?',
        a: 'Tak. W części „Sposób podziału” wybierz proporcje lub ustal kwoty. Przy ustalonych kwotach osoby z pustym polem dzielą resztę po równo.',
      },
      currency: {
        q: 'Czy mogę używać innych walut?',
        a: 'Dla każdego wydarzenia możesz wybrać jedną walutę. Zrób to na ekranie Osoby przed zapisaniem wydatków. Wydatki w innej walucie można przeliczyć po kursie, który wpiszesz.',
      },
      next: {
        q: 'Jak użyć jej przy następnym spotkaniu?',
        a: 'Otwórz „Wydarzenia” u góry i wybierz „Zacznij z tymi samymi osobami”. Bieżące wydarzenie zostanie na liście. Okrągła strzałka u góry czyści tylko wydatki bieżącego wydarzenia.',
      },
      send: {
        q: 'Czy mogę wysłać pieniądze z aplikacji?',
        a: 'WARICA nie przesyła pieniędzy. Wyślij je samodzielnie przez aplikację płatniczą lub przelewem. W wydarzeniach w jenach japońskich możesz dołączyć do wyników link z prośbą o płatność PayPay.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Zgłaszaj problemy i pomysły w GitHub Issues. To miejsce publiczne, więc nie podawaj danych osobowych, takich jak imiona czy kwoty.',
    contactLink: 'Otwórz GitHub Issues',
  },
  privacy: {
    title: 'Polityka prywatności | WARICA',
    lead: 'WARICA działa bez konta. Twoje wpisy są zapisywane na Twoim urządzeniu. Tylko wydarzenia, w których używasz funkcji „Zapisujcie razem”, są zapisywane na naszym serwerze w postaci zaszyfrowanej.',
    heading: 'Jak traktowane są dane',
    sections: {
      collect: {
        title: '1. Zbierane dane',
        body: 'Aplikacja nie wymaga konta ani logowania i nie zbiera adresów e-mail, lokalizacji, identyfikatorów reklamowych ani dzienników użycia. Gdy używasz funkcji „Zapisujcie razem”, przechowujemy treści opisane w punkcie 2 w postaci zaszyfrowanej. Klucz szyfrowania znajduje się tylko w linku z zaproszeniem i nigdy nie jest wysyłany na serwer, więc twórca aplikacji nie może odczytać treści.',
      },
      storage: {
        title: '2. Gdzie są przechowywane dane',
        body: 'Nazwy wydarzeń, imiona osób, wydatki i linki PayPay są zapisywane na Twoim urządzeniu. Tylko w przypadku wydarzeń, w których używasz funkcji „Zapisujcie razem”, nazwa wydarzenia, imiona osób, waluta, wydatki i wykonane płatności są szyfrowane i zapisywane na serwerach firmy Cloudflare, Inc. (bez linków PayPay). Każdy, kto ma link z zaproszeniem, może je przeglądać i edytować. Twój adres IP, który trafia na serwer przy każdym połączeniu, służy wyłącznie do zapobiegania nadużyciom i nie jest przechowywany przez WARICA.',
      },
      external: {
        title: '3. Inne usługi',
        body: 'Udostępniony link zawiera nazwę wydarzenia, sumę, liczbę osób i wydatków oraz to, kto komu jest winien. Zawartość znajduje się po znaku „#” i nie jest wysyłana na nasz serwer przy otwarciu. Każdy, kto ma link, może ją zobaczyć. Udostępnianie wyników lub otwarcie linku PayPay przenosi do menu udostępniania urządzenia, innej aplikacji lub przeglądarki tylko wtedy, gdy tego dotkniesz. Usługi te mają własne polityki prywatności.',
      },
      remove: {
        title: '4. Usuwanie danych',
        body: 'W każdej chwili możesz usunąć wszystko, co zapisano na urządzeniu, czyszcząc dane w aplikacji lub odinstalowując ją. Treści zapisane na serwerze są usuwane od razu po wybraniu „Zakończ dla wszystkich”, a w przeciwnym razie 90 dni po ostatniej zmianie. Odinstalowanie aplikacji nie usuwa ich natychmiast. Kopie, które dotarły już na urządzenia innych osób, tam pozostają.',
      },
    },
  },
  guide: {
    step: 'Poradnik',
    example: 'Przykład: {event} ({members})',
    paidBy: 'Płaci: {name}',
    byAll: 'Podział między wszystkich',
    bySome: 'Podział między: {names}',
    transfers: 'Wynik: liczba płatności: {count}',
    start: 'Podziel własny rachunek',
  },
  guides: {
    ryokou: {
      title: 'Jak podzielić koszty wyjazdu, gdy każdy za coś zapłacił',
      description:
        'Ty rezerwujesz hotel, znajomy płaci za auto. Jak rozliczyć wyjazd za jednym razem na końcu, z przykładem obliczeń.',
      lead: 'Na wyjeździe różne osoby płacą za hotel, transport i jedzenie. Zamiast oddawać pieniądze za każdym razem, zapisujcie wydatki i wyrównajcie różnice raz na końcu. To mniej płatności i mniej liczenia.',
      event: 'Dwudniowy wyjazd',
      people: {
        a: 'Zosia',
        b: 'Kuba',
        c: 'Antek',
        d: 'Maja',
      },
      memos: {
        stay: 'Hotel',
        car: 'Wynajem auta',
        drinks: 'Napoje do kolacji',
        lunch: 'Obiad drugiego dnia',
      },
      note: 'Maja nie piła, więc nie jest uwzględniona w „Napojach do kolacji”.',
      sections: {
        first: {
          title: 'Trzy kroki',
          body: '1. Gdy ktoś płaci, zapiszcie kto, ile, za co i za kogo.\n2. Po wyjeździe od kwoty zapłaconej przez każdą osobę odejmijcie jej udział. Osoby na plusie dostają pieniądze, osoby na minusie są je winne.\n3. Osoby na minusie płacą tym na plusie, aż wszyscy wyjdą na zero. Przy n osobach nigdy nie potrzeba więcej niż n − 1 płatności.',
        },
        second: {
          title: 'Jak uniknąć sporów',
          body: 'Pomijajcie osoby w wydatkach, które ich nie dotyczyły. Pewniej zrobić to od razu przy zapisywaniu niż poprawiać później.\nZachowajcie paragony, dopóki wszystko nie zostanie rozliczone, żeby łatwo sprawdzić kwoty.',
        },
      },
    },
    nomikai: {
      title: 'Jak podzielić rachunek, gdy nie wszyscy piją',
      description:
        'Ktoś nie pije, ktoś przychodzi później. Jak sprawiedliwie podzielić wieczór, oddzielając jedzenie, napoje i drugi lokal.',
      lead: 'Równy podział jest niekorzystny dla tych, którzy nie pili lub przyszli później. Oddzielcie jedzenie od napojów i pierwszy lokal od drugiego, a każdą część podzielcie tylko między uczestników. Wtedy kwoty łatwo wyjaśnić.',
      event: 'Wieczorne wyjście',
      people: {
        a: 'Hania',
        b: 'Maja',
        c: 'Kuba',
        d: 'Ola',
      },
      memos: {
        food: 'Jedzenie w restauracji',
        drinks: 'Napoje w restauracji',
        second: 'Drugi bar',
      },
      note: 'Maja nie piła, a Ola dołączyła w drugim barze.',
      sections: {
        first: {
          title: 'Jak to podzielić',
          body: 'Jedzenie podzielcie między tych, którzy jedli, a napoje między tych, którzy pili. Nawet przy jednym rachunku zapisanie go jako dwóch wydatków da ten sam wynik.\nDrugi bar potraktujcie jako osobny wydatek dla tych, którzy tam byli.',
        },
        second: {
          title: 'Ułatwienie dla organizatora',
          body: 'Powiedz, jak dzielicie, zanim przyjdzie rachunek, a potem nie trzeba będzie tłumaczyć.\nWyślij wyniki jeszcze tego samego dnia. Im dłużej czekasz, tym trudniej poprosić.',
        },
      },
    },
    keisha: {
      title: 'Podział rachunku według proporcji, gdy ktoś płaci więcej',
      description:
        'Szefowa płaci więcej, nowy pracownik mniej. Jak podzielić rachunek według proporcji, z przykładem obliczeń.',
      lead: 'Gdy dochody lub stanowiska się różnią, proporcje mogą wydawać się sprawiedliwsze niż równe kwoty. Najpierw ustalcie proporcje, a ta sama zasada zadziała bez względu na sumę.',
      event: 'Kolacja powitalna',
      people: {
        a: 'Szefowa',
        b: 'Starsza',
        c: 'Kolega',
        d: 'Nowy',
      },
      memos: {
        dinner: 'Kolacja',
      },
      note: 'Proporcje: szefowa 3, starsza koleżanka 2, kolega 2, nowy 1. Rachunek zapłaciła starsza koleżanka.',
      sections: {
        first: {
          title: 'Obliczanie według proporcji',
          body: '1. Przypiszcie każdemu liczbę. W razie wątpliwości 2 to zwykła część, 3 większa, a 1 mniejsza.\n2. Podzielcie sumę rachunku przez sumę liczb.\n3. Pomnóżcie przez liczbę każdej osoby. Z góry ustalcie, kto bierze resztę.',
        },
        second: {
          title: 'Albo ustalcie niektóre kwoty',
          body: 'Można też ustalić kwotę jednej osoby, a resztę podzielić po równo. Odejmijcie ustaloną kwotę od sumy i podzielcie przez liczbę pozostałych osób.\nW WARICA przy każdym wydatku można wybrać dowolny z tych sposobów.',
        },
      },
    },
    hasuu: {
      title: 'Jak podzielić rachunek, który nie dzieli się równo',
      description:
        'Kto płaci pozostałe grosze? Sposoby na kwoty, które nie dzielą się równo, i jak sprawdzić, czy suma się zgadza.',
      lead: 'Podzielcie 10,00 na trzy osoby: wychodzi po 3,33 i zostaje 0,01. To niewiele, ale jeśli to pominiecie, suma przestanie się zgadzać. Ustalcie, co z tym zrobić, a wystarczy policzyć raz.',
      event: 'Kawiarnia',
      people: {
        a: 'Zosia',
        b: 'Kuba',
        c: 'Antek',
      },
      memos: {
        cake: 'Ciasto',
      },
      note: 'Reszta przypada osobom w kolejności dodania, więc Zosia płaci dodatkową jednostkę.',
      sections: {
        first: {
          title: 'Trzy popularne sposoby',
          body: 'Rozdzielenie: niektórzy płacą o jedną jednostkę więcej. Suma zawsze się zgadza. Tak działa WARICA.\nPokrywa płacący: kwoty wszystkich zaokrągla się w dół, a resztę bierze osoba, która zapłaciła.\nZaokrąglenie w górę: wygodniejsze przy zbieraniu gotówki. Najpierw ustalcie, co zrobić z nadwyżką.',
        },
        second: {
          title: 'Sprawdzenie wyniku',
          body: 'Zsumujcie „zapłacono minus udział” dla wszystkich, a zawsze wyjdzie zero. Jeśli nie, gdzieś zginęła reszta.',
        },
      },
    },
  },
};
