import type { Content } from './types';

export const de: Content = {
  about: {
    title: 'WARICA | Kosten teilen, kostenlos, ohne Werbung und Anmeldung',
    description:
      'Das ist WARICA, die App, die nach einer Reise oder einem Essen zeigt, wer wem etwas schuldet. Teile gleichmäßig, nach Verhältnis oder nach Betrag, markiere bezahlte Beträge und teile die Ergebnisse per Link.',
    heading: 'Wer schuldet wem wie viel?',
    lead: 'Erfasse einfach, wer bezahlt hat, und rechne am Ende alles auf einmal ab. Kostenlos Kosten teilen, ohne Werbung und ohne Konto.',
    start: 'Im Browser verwenden',
    screenResult: 'Abrechnung, die mit Pfeilen zeigt, wer wem wie viel zahlt',
    screenPayment: 'Eine Ausgabe, die nach Verhältnis aufgeteilt ist',
    featuresTitle: 'Das kann die App',
    features: {
      settle: {
        title: 'Weniger Zahlungen',
        body: 'Auch wenn alle etwas bezahlt haben, werden die Differenzen verrechnet. Es sind nie mehr Zahlungen nötig als die Zahl der Personen minus eins.',
      },
      fair: {
        title: 'Fair für alle',
        body: 'Lass Personen aus, die nichts getrunken haben, lass jemanden einen größeren Anteil zahlen oder lege genaue Beträge fest. Du entscheidest bei jeder Ausgabe.',
      },
      exact: {
        title: 'Summen, die stimmen',
        body: 'Restbeträge werden bis auf den letzten Cent verteilt, und du kannst den Anteil jeder Person prüfen.',
      },
      link: {
        title: 'Gemeinsam erfassen, ganz ohne App',
        body: 'Schick einen Link, und alle können im Browser Ausgaben hinzufügen. Du kannst auch nur das Ergebnis teilen.',
      },
      paid: {
        title: 'Bezahltes im Blick',
        body: 'Markiere Zahlungen als bezahlt. Die Zahlungen der anderen ändern sich dadurch nicht.',
      },
      abroad: {
        title: 'Funktioniert überall',
        body: 'Wähle für jedes Event aus mehr als 60 Währungen. Erfassen und Rechnen klappt auch ohne Verbindung. Ausgaben in einer anderen Währung lassen sich mit einem Kurs umrechnen, den du selbst eingibst.',
      },
    },
    stepsTitle: 'Drei Schritte',
    steps: {
      members: 'Füge die Namen aller hinzu',
      payments: 'Erfasse jede Ausgabe gleich nach dem Bezahlen',
      send: 'Sieh dir die Ergebnisse an und sende sie deinen Freunden',
    },
    privacyTitle: 'Auf deinem Gerät, bis du teilst',
    privacyBody:
      'Namen und Beträge werden erst an einen WARICA-Server gesendet, wenn du „Gemeinsam erfassen“ startest. Diese Events werden verschlüsselt gespeichert, sodass wir sie nicht lesen können, und 90 Tage nach der letzten Änderung gelöscht.',
    endTitle: 'Probiere es bei der nächsten Rechnung aus',
  },
  support: {
    title: 'FAQ und Hilfe | WARICA',
    description:
      'Antworten zur Nutzung von WARICA, zum Speicherort deiner Daten, zu geteilten Links und Währungen sowie zur Kontaktaufnahme.',
    questions: {
      price: {
        q: 'Kostet es etwas oder brauche ich ein Konto?',
        a: 'Weder noch. Es gibt auch keine Werbung und keine In-App-Käufe.',
      },
      friends: {
        q: 'Brauchen meine Freunde die App?',
        a: 'Nein. Schick einen Link über „Gemeinsam erfassen“, dann können sie im Browser Ausgaben hinzufügen. Es kann auch eine Person alles erfassen und das Ergebnis als Text oder Link senden.',
      },
      link: {
        q: 'Was enthält ein geteilter Link?',
        a: 'Den Eventnamen, die Gesamtsumme, die Zahl der Personen und Ausgaben und wer wem etwas schuldet. Einzelne Ausgaben sind nicht enthalten. Jeder mit dem Link kann den Inhalt sehen, achte also darauf, wem du ihn sendest. Der Inhalt steckt im Link selbst und wird beim Öffnen nicht an einen WARICA-Server gesendet.',
      },
      data: {
        q: 'Wo werden meine Daten gespeichert?',
        a: 'Auf deinem Gerät. Nur Events, für die du „Gemeinsam erfassen“ gestartet hast, werden verschlüsselt auch auf unserem Server gespeichert und auf den beigetretenen Geräten abgeglichen. Sie werden 90 Tage nach der letzten Änderung vom Server gelöscht oder sobald du das Teilen für alle beendest.',
      },
      split: {
        q: 'Kann eine Person mehr zahlen als die anderen?',
        a: 'Ja. Wähle unter „Aufteilung“ ein Verhältnis oder lege Beträge fest. Beim Festlegen von Beträgen teilen sich alle mit leerem Feld den Rest gleichmäßig.',
      },
      currency: {
        q: 'Kann ich andere Währungen verwenden?',
        a: 'Du kannst pro Event eine Währung wählen. Lege sie auf dem Bildschirm „Personen“ fest, bevor du Ausgaben erfasst. Ausgaben in einer anderen Währung lassen sich mit einem Kurs umrechnen, den du selbst eingibst.',
      },
      next: {
        q: 'Wie nutze ich es beim nächsten Treffen?',
        a: 'Öffne oben „Events“ und wähle „Mit denselben Personen starten“. Das aktuelle Event bleibt in der Liste. Der kreisförmige Pfeil oben leert nur die Ausgaben des aktuellen Events.',
      },
      send: {
        q: 'Kann ich mit der App Geld senden?',
        a: 'WARICA bewegt kein Geld. Sende es selbst per Bezahl-App oder Überweisung. Bei Events in japanischen Yen kannst du den Ergebnissen einen PayPay-Anforderungslink beifügen.',
      },
    },
    contact: 'Kontakt',
    contactBody:
      'Melde Probleme oder Ideen in GitHub Issues. Der Ort ist öffentlich, gib also bitte keine persönlichen Daten wie Namen oder Beträge an.',
    contactLink: 'GitHub Issues öffnen',
  },
  privacy: {
    title: 'Datenschutzerklärung | WARICA',
    lead: 'WARICA funktioniert ohne Konto. Deine Eingaben werden auf deinem Gerät gespeichert. Nur Events, für die du „Gemeinsam erfassen“ startest, werden verschlüsselt auf unserem Server gespeichert.',
    heading: 'Umgang mit Daten',
    sections: {
      collect: {
        title: '1. Daten, die wir erheben',
        body: 'Die App braucht weder Konto noch Anmeldung und erfasst keine E-Mail-Adressen, Standorte, Werbe-IDs oder Nutzungsprotokolle. Wenn du „Gemeinsam erfassen“ nutzt, speichern wir die in Punkt 2 beschriebenen Inhalte verschlüsselt. Der Schlüssel befindet sich nur im Einladungslink und wird nie an den Server gesendet, daher kann der Entwickler die Inhalte nicht lesen.',
      },
      storage: {
        title: '2. Wo Daten gespeichert werden',
        body: 'Eventnamen, Namen der Personen, Ausgaben und PayPay-Anforderungslinks werden auf deinem Gerät gespeichert. Nur bei Events, für die du „Gemeinsam erfassen“ startest, werden Eventname, Namen der Personen, Währung, Ausgaben und erledigte Zahlungen verschlüsselt und auf Servern von Cloudflare, Inc. gespeichert (PayPay-Links sind nicht enthalten). Alle mit dem Einladungslink können sie ansehen und bearbeiten. Deine IP-Adresse, die bei jeder Verbindung an den Server übermittelt wird, dient nur der Abwehr von Missbrauch und wird von WARICA nicht gespeichert.',
      },
      external: {
        title: '3. Andere Dienste',
        body: 'Ein geteilter Link enthält den Eventnamen, die Gesamtsumme, die Zahl der Personen und Ausgaben und wer wem etwas schuldet. Der Inhalt steht nach dem „#“ im Link und wird beim Öffnen nicht an unseren Server gesendet. Jeder mit dem Link kann ihn sehen. Das Teilen von Ergebnissen oder Öffnen eines PayPay-Anforderungslinks führt dich nur dann zum Teilen-Menü deines Geräts, zu einer anderen App oder zum Browser, wenn du darauf tippst. Für diese Dienste gelten deren eigene Datenschutzerklärungen.',
      },
      remove: {
        title: '4. Daten löschen',
        body: 'Du kannst alles auf deinem Gerät Gespeicherte jederzeit löschen, indem du es in der App leerst oder die App deinstallierst. Auf dem Server gespeicherte Inhalte werden sofort gelöscht, wenn du „Teilen für alle beenden“ wählst, sonst 90 Tage nach der letzten Änderung. Das Deinstallieren der App löscht sie nicht sofort. Kopien, die bereits auf anderen Geräten sind, bleiben dort.',
      },
    },
  },
  guide: {
    step: 'Anleitung',
    example: 'Beispiel: {event} ({members})',
    paidBy: 'Bezahlt von {name}',
    byAll: 'Auf alle aufgeteilt',
    bySome: 'Aufgeteilt auf {names}',
    transfers: 'Ergebnis: Anzahl der Zahlungen: {count}',
    start: 'Eigene Rechnung teilen',
  },
  guides: {
    ryokou: {
      title: 'Reisekosten teilen, wenn alle etwas bezahlt haben',
      description:
        'Du hast das Hotel gebucht, ein Freund den Mietwagen bezahlt. So rechnet ihr eine Reise am Ende auf einmal ab, mit Rechenbeispiel.',
      lead: 'Auf einer Reise zahlen verschiedene Personen für Hotel, Fahrt und Essen. Statt jedes Mal Geld zurückzugeben, erfasst ihr alles und gleicht die Differenzen am Ende einmal aus. Das bedeutet weniger Zahlungen und weniger Rechnerei.',
      event: 'Zweitägige Reise',
      people: {
        a: 'Mia',
        b: 'Ben',
        c: 'Noah',
        d: 'Lena',
      },
      memos: {
        stay: 'Hotel',
        car: 'Mietwagen',
        drinks: 'Getränke beim Abendessen',
        lunch: 'Mittagessen am 2. Tag',
      },
      note: 'Lena hat nichts getrunken und wird daher bei „Getränke beim Abendessen“ ausgelassen.',
      sections: {
        first: {
          title: 'Drei Schritte',
          body: '1. Wenn jemand bezahlt, erfasse wer, wie viel, wofür und für wen.\n2. Ziehe nach der Reise von dem, was jede Person bezahlt hat, ihren Anteil ab. Wer im Plus ist, bekommt Geld zurück; wer im Minus ist, schuldet es.\n3. Wer im Minus ist, zahlt an die im Plus, bis alle bei null sind. Bei n Personen sind nie mehr als n − 1 Zahlungen nötig.',
        },
        second: {
          title: 'Streit vermeiden',
          body: 'Lass Personen bei Ausgaben aus, an denen sie nicht beteiligt waren. Das gleich beim Erfassen zu tun ist zuverlässiger, als es später zu korrigieren.\nBewahre Belege auf, bis alles beglichen ist, damit sich Beträge leicht prüfen lassen.',
        },
      },
    },
    nomikai: {
      title: 'Restaurantrechnung teilen, wenn nicht alle trinken',
      description:
        'Manche trinken nichts, manche kommen später. So teilt ihr einen Abend fair, indem ihr Essen, Getränke und die zweite Station trennt.',
      lead: 'Gleichmäßig zu teilen ist unfair für alle, die nichts getrunken haben oder später kamen. Trennt Essen von Getränken und die erste Station von der zweiten und teilt alles nur unter den Beteiligten auf. Dann lassen sich die Beträge leicht erklären.',
      event: 'Abend mit Freunden',
      people: {
        a: 'Emma',
        b: 'Lena',
        c: 'Ben',
        d: 'Clara',
      },
      memos: {
        food: 'Essen im Restaurant',
        drinks: 'Getränke im Restaurant',
        second: 'Zweite Bar',
      },
      note: 'Lena hat nichts getrunken, und Clara kam erst zur zweiten Bar dazu.',
      sections: {
        first: {
          title: 'So teilt ihr auf',
          body: 'Teilt das Essen unter allen, die gegessen haben, und die Getränke unter allen, die getrunken haben. Auch bei einer einzigen Rechnung führt das Erfassen als zwei Ausgaben zum gleichen Ergebnis.\nBehandelt die zweite Bar als eigene Ausgabe für alle, die dabei waren.',
        },
        second: {
          title: 'Damit es für die Organisation leichter wird',
          body: 'Sag vor der Rechnung, wie geteilt wird, dann musst du später nichts erklären.\nSende die Ergebnisse noch am selben Tag. Je länger du wartest, desto schwerer fällt das Nachfragen.',
        },
      },
    },
    keisha: {
      title: 'Rechnung nach Verhältnis teilen, wenn jemand mehr zahlt',
      description:
        'Die Chefin zahlt mehr, der Neue weniger. So teilt ihr eine Rechnung nach Verhältnis, mit Rechenbeispiel.',
      lead: 'Bei unterschiedlichen Einkommen oder Rollen kann ein Verhältnis fairer wirken als gleiche Beträge. Einigt euch zuerst auf das Verhältnis, dann gilt dieselbe Regel, egal wie hoch die Summe wird.',
      event: 'Willkommensessen',
      people: {
        a: 'Chefin',
        b: 'Erfahrene',
        c: 'Kollege',
        d: 'Neuer',
      },
      memos: {
        dinner: 'Abendessen',
      },
      note: 'Das Verhältnis ist Chefin 3, Erfahrene 2, Kollege 2, Neuer 1. Die erfahrene Kollegin hat die Rechnung bezahlt.',
      sections: {
        first: {
          title: 'Nach Verhältnis rechnen',
          body: '1. Gib jeder Person eine Zahl. Im Zweifel 2 für einen normalen Anteil, 3 für einen größeren und 1 für einen kleineren.\n2. Teile die Gesamtsumme durch die Summe der Zahlen.\n3. Multipliziere mit der Zahl jeder Person. Legt vorher fest, wer den Rest übernimmt.',
        },
        second: {
          title: 'Oder einzelne Beträge festlegen',
          body: 'Du kannst auch den Betrag einer Person festlegen und den Rest gleichmäßig teilen. Ziehe den festen Betrag von der Summe ab und teile durch die übrigen Personen.\nIn WARICA kannst du bei jeder Ausgabe zwischen beiden Wegen wählen.',
        },
      },
    },
    hasuu: {
      title: 'Rechnung teilen, die nicht glatt aufgeht',
      description:
        'Wer zahlt die übrigen Cent? Möglichkeiten für Beträge, die sich nicht genau teilen lassen, und wie du die Summe prüfst.',
      lead: 'Teilt man 10,00 durch drei Personen, sind es je 3,33, und 0,01 bleibt übrig. Das ist wenig, aber wenn man es ignoriert, stimmt die Summe nicht mehr. Einigt euch vorher, dann müsst ihr nur einmal rechnen.',
      event: 'Café',
      people: {
        a: 'Mia',
        b: 'Ben',
        c: 'Noah',
      },
      memos: {
        cake: 'Kuchen',
      },
      note: 'Der Restbetrag geht in der Reihenfolge des Hinzufügens an die Personen, also zahlt Mia die zusätzliche Einheit.',
      sections: {
        first: {
          title: 'Drei gängige Wege',
          body: 'Verteilen: Einige zahlen eine Einheit mehr. Die Summe stimmt immer. So macht es WARICA.\nWer bezahlt hat, übernimmt den Rest: Alle Beträge werden abgerundet, und die zahlende Person trägt die Differenz.\nAufrunden: praktischer beim Einsammeln von Bargeld. Klärt vorher, was mit dem Überschuss passiert.',
        },
        second: {
          title: 'Das Ergebnis prüfen',
          body: 'Addiert für alle „bezahlt minus Anteil“, und es kommt immer null heraus. Wenn nicht, ist irgendwo ein Restbetrag verloren gegangen.',
        },
      },
    },
  },
};
