import type { Content } from './types';

export const it: Content = {
  about: {
    title: 'WARICA | Dividi le spese gratis, senza pubblicità né registrazione',
    description:
      'Scopri WARICA, l’app che mostra chi deve a chi dopo un viaggio o una cena. Dividi in parti uguali, in proporzione o per importo, segna i pagamenti fatti e condividi i risultati con un link.',
    heading: 'Chi deve quanto a chi?',
    lead: 'Registra chi ha pagato e chiudi tutti i conti alla fine. Un’app gratuita per dividere le spese, senza pubblicità né account.',
    start: 'Usa nel browser',
    screenResult: 'Risultati che mostrano con le frecce chi paga chi e quanto',
    screenPayment: 'Una spesa divisa tra più persone in proporzione',
    featuresTitle: 'Cosa fa',
    features: {
      settle: {
        title: 'Meno pagamenti',
        body: 'Anche se tutti hanno pagato qualcosa, compensa le differenze. Non servono mai più pagamenti del numero di persone meno uno.',
      },
      fair: {
        title: 'Equa per tutti',
        body: 'Escludi chi non ha bevuto, lascia che qualcuno paghi una parte maggiore o fissa importi esatti. Scegli per ogni spesa.',
      },
      exact: {
        title: 'Totali che tornano',
        body: 'Ciò che avanza viene distribuito fino all’ultimo centesimo e puoi controllare la parte di ogni persona.',
      },
      link: {
        title: 'Registrate insieme, senza app',
        body: 'Invia un link e tutti possono aggiungere spese dal browser. Puoi anche condividere solo il risultato.',
      },
      paid: {
        title: 'Tieni traccia dei pagamenti',
        body: 'Segna i pagamenti fatti. Quelli degli altri non cambiano.',
      },
      abroad: {
        title: 'Funziona ovunque',
        body: 'Scegli tra più di 60 valute per ogni evento. Puoi registrare e calcolare anche senza connessione. Le spese pagate in un’altra valuta si possono convertire con il cambio che inserisci.',
      },
    },
    stepsTitle: 'Tre passaggi',
    steps: {
      members: 'Aggiungi i nomi di tutti',
      payments: 'Registra ogni spesa quando avviene',
      send: 'Guarda i risultati e inviali agli amici',
    },
    privacyTitle: 'Sul tuo dispositivo finché non condividi',
    privacyBody:
      'Nomi e importi non vengono inviati a un server di WARICA finché non usi “Registrare insieme”. Quegli eventi vengono salvati cifrati, quindi non possiamo leggerli, ed eliminati 90 giorni dopo l’ultima modifica.',
    endTitle: 'Provala con il prossimo conto',
  },
  support: {
    title: 'Domande frequenti e assistenza | WARICA',
    description:
      'Risposte su come usare WARICA, dove si trovano i tuoi dati, i link condivisi e le valute, e come contattarci.',
    questions: {
      price: {
        q: 'È a pagamento o serve un account?',
        a: 'Né l’uno né l’altro. Non ci sono nemmeno pubblicità o acquisti in-app.',
      },
      friends: {
        q: 'Ai miei amici serve l’app?',
        a: 'No. Invia un link di “Registrare insieme” e potranno aggiungere spese dal browser. Oppure una sola persona può registrare tutto e inviare il risultato come testo o link.',
      },
      link: {
        q: 'Cosa contiene un link condiviso?',
        a: 'Il nome dell’evento, il totale, il numero di persone e di spese, e chi deve a chi. Non include le singole spese. Chiunque abbia il link può vederlo, quindi fai attenzione a chi lo invii. Il contenuto è nel link stesso e non viene inviato a un server di WARICA quando si apre.',
      },
      data: {
        q: 'Dove sono conservati i miei dati?',
        a: 'Sul tuo dispositivo. Solo gli eventi per cui usi “Registrare insieme” vengono salvati, cifrati, anche sul nostro server e mantenuti uguali sui dispositivi che partecipano. Vengono eliminati dal server 90 giorni dopo l’ultima modifica o quando termini la condivisione per tutti.',
      },
      split: {
        q: 'Una persona può pagare più delle altre?',
        a: 'Sì. In «Come dividere» scegli la proporzione o gli importi fissi. Con gli importi fissi, chi resta vuoto divide il resto in parti uguali.',
      },
      currency: {
        q: 'Posso usare altre valute?',
        a: 'Puoi scegliere una valuta per evento. Selezionala nella schermata Persone prima di registrare le spese. Le spese pagate in un’altra valuta si possono convertire con il cambio che inserisci.',
      },
      next: {
        q: 'Come la uso per la prossima uscita?',
        a: 'Apri «Eventi» in alto e scegli «Inizia con le stesse persone». L’evento attuale resta nell’elenco. La freccia circolare in alto cancella solo le spese dell’evento attuale.',
      },
      send: {
        q: 'Posso inviare denaro dall’app?',
        a: 'WARICA non sposta denaro. Invialo con un’app di pagamento o un bonifico. Per gli eventi in yen giapponesi puoi allegare ai risultati un link di richiesta PayPay.',
      },
    },
    contact: 'Contatti',
    contactBody:
      'Segnala problemi o idee in GitHub Issues. È un luogo pubblico, quindi non inserire dati personali come nomi o importi.',
    contactLink: 'Apri GitHub Issues',
  },
  privacy: {
    title: 'Informativa sulla privacy | WARICA',
    lead: 'WARICA funziona senza account. Ciò che inserisci è salvato sul tuo dispositivo. Solo gli eventi per cui usi “Registrare insieme” vengono salvati sul nostro server, in forma cifrata.',
    heading: 'Come vengono trattati i dati',
    sections: {
      collect: {
        title: '1. Dati che raccogliamo',
        body: 'L’app non richiede account né accesso e non raccoglie indirizzi e-mail, posizione, identificatori pubblicitari o registri di utilizzo. Quando usi “Registrare insieme”, salviamo in forma cifrata i contenuti descritti al punto 2. La chiave di cifratura si trova solo nel link di invito e non viene mai inviata al server, quindi lo sviluppatore non può leggere i contenuti.',
      },
      storage: {
        title: '2. Dove sono conservati i dati',
        body: 'I nomi degli eventi e delle persone, le spese e i link di richiesta PayPay sono salvati sul tuo dispositivo. Solo per gli eventi in cui usi “Registrare insieme”, il nome dell’evento, i nomi delle persone, la valuta, le spese e i pagamenti effettuati vengono cifrati e salvati su server di Cloudflare, Inc. (i link PayPay non sono inclusi). Chiunque abbia il link di invito può vederli e modificarli. Il tuo indirizzo IP, che raggiunge il server a ogni connessione, serve solo a prevenire abusi e non viene conservato da WARICA.',
      },
      external: {
        title: '3. Altri servizi',
        body: 'Un link condiviso contiene il nome dell’evento, il totale, il numero di persone e di spese, e chi deve a chi. Il contenuto si trova dopo «#» nel link e non viene inviato al nostro server quando si apre. Chiunque abbia il link può vederlo. La condivisione dei risultati o l’apertura di un link di richiesta PayPay ti porta al menu di condivisione del dispositivo, a un’altra app o al browser solo quando tocchi il pulsante. Questi servizi seguono le proprie informative sulla privacy.',
      },
      remove: {
        title: '4. Eliminazione dei dati',
        body: 'Puoi eliminare in qualsiasi momento tutto ciò che è salvato sul dispositivo cancellandolo nell’app o disinstallandola. I contenuti salvati sul server vengono eliminati subito scegliendo “Termina per tutti”, altrimenti 90 giorni dopo l’ultima modifica. Disinstallare l’app non li elimina subito. Le copie già arrivate su altri dispositivi restano lì.',
      },
    },
  },
  guide: {
    step: 'Guida',
    example: 'Esempio: {event} ({members})',
    paidBy: 'Pagato da {name}',
    byAll: 'Diviso tra tutti',
    bySome: 'Diviso tra {names}',
    transfers: 'Risultato: numero di pagamenti: {count}',
    start: 'Dividi il tuo conto',
  },
  guides: {
    ryokou: {
      title: 'Come dividere le spese di viaggio quando tutti hanno pagato qualcosa',
      description:
        'Tu hai prenotato l’hotel, un amico ha pagato l’auto. Come chiudere i conti di un viaggio in una volta sola alla fine, con un esempio svolto.',
      lead: 'In viaggio, hotel, trasporti e pasti li pagano persone diverse. Invece di restituirsi i soldi ogni volta, registra tutto e salda le differenze una sola volta alla fine. Così ci sono meno pagamenti e meno calcoli.',
      event: 'Viaggio di due giorni',
      people: {
        a: 'Giulia',
        b: 'Luca',
        c: 'Marco',
        d: 'Anna',
      },
      memos: {
        stay: 'Hotel',
        car: 'Auto a noleggio',
        drinks: 'Bevande a cena',
        lunch: 'Pranzo del secondo giorno',
      },
      note: 'Anna non ha bevuto, quindi è esclusa da «Bevande a cena».',
      sections: {
        first: {
          title: 'Tre passaggi',
          body: '1. Quando qualcuno paga, registra chi ha pagato, quanto, per cosa e per chi.\n2. Dopo il viaggio, sottrai da quanto ha pagato ogni persona la sua parte. Chi è in positivo riceve denaro, chi è in negativo lo deve.\n3. Chi è in negativo paga chi è in positivo finché tutti arrivano a zero. Con n persone non servono mai più di n − 1 pagamenti.',
        },
        second: {
          title: 'Evitare discussioni',
          body: 'Escludi le persone dalle spese a cui non hanno partecipato. Farlo al momento della registrazione è più affidabile che correggere dopo.\nConserva gli scontrini finché non è tutto saldato, così è facile controllare gli importi.',
        },
      },
    },
    nomikai: {
      title: 'Come dividere il conto quando qualcuno non beve',
      description:
        'C’è chi non beve e chi arriva tardi. Come dividere equamente una serata separando cibo, bevande e secondo locale.',
      lead: 'Dividere in parti uguali penalizza chi non ha bevuto o è arrivato tardi. Separa il cibo dalle bevande e il primo locale dal secondo, e dividi ogni voce solo tra chi ha partecipato. Così gli importi sono facili da spiegare.',
      event: 'Serata fuori',
      people: {
        a: 'Sofia',
        b: 'Anna',
        c: 'Luca',
        d: 'Chiara',
      },
      memos: {
        food: 'Cibo al ristorante',
        drinks: 'Bevande al ristorante',
        second: 'Secondo bar',
      },
      note: 'Anna non ha bevuto e Chiara si è unita al secondo bar.',
      sections: {
        first: {
          title: 'Come suddividere',
          body: 'Dividi il cibo tra chi ha mangiato e le bevande tra chi ha bevuto. Anche con un conto unico, registrarlo come due spese dà lo stesso risultato.\nTratta il secondo bar come una spesa a parte per chi c’era.',
        },
        second: {
          title: 'Semplificare la vita a chi organizza',
          body: 'Di’ come dividerete prima che arrivi il conto, così non dovrai spiegarlo dopo.\nInvia i risultati il giorno stesso. Più aspetti, più è difficile chiedere.',
        },
      },
    },
    keisha: {
      title: 'Dividere un conto in proporzione quando qualcuno paga di più',
      description:
        'La responsabile paga di più, il nuovo arrivato di meno. Come dividere un conto in proporzione, con un esempio svolto.',
      lead: 'Quando redditi o ruoli sono diversi, una proporzione può sembrare più equa delle parti uguali. Accordatevi prima sulla proporzione e la stessa regola funziona qualunque sia il totale.',
      event: 'Cena di benvenuto',
      people: {
        a: 'Responsabile',
        b: 'Veterana',
        c: 'Collega',
        d: 'Nuovo',
      },
      memos: {
        dinner: 'Cena',
      },
      note: 'La proporzione è responsabile 3, veterana 2, collega 2, nuovo 1. Ha pagato il conto la veterana.',
      sections: {
        first: {
          title: 'Calcolare in proporzione',
          body: '1. Assegna un numero a ogni persona. Nel dubbio usa 2 per una parte normale, 3 per una maggiore e 1 per una minore.\n2. Dividi il totale per la somma dei numeri.\n3. Moltiplica per il numero di ogni persona. Decidete prima chi prende ciò che avanza.',
        },
        second: {
          title: 'Oppure fissare alcuni importi',
          body: 'Puoi anche fissare l’importo di una persona e dividere il resto in parti uguali. Sottrai l’importo fisso dal totale, poi dividi per le persone rimaste.\nIn WARICA puoi scegliere uno dei due modi per ogni spesa.',
        },
      },
    },
    hasuu: {
      title: 'Come dividere un conto che non torna esatto',
      description:
        'Chi paga i centesimi che avanzano? I modi per gestire gli importi che non si dividono esattamente e come controllare che il totale sia giusto.',
      lead: 'Dividi 10,00 tra tre persone e ottieni 3,33 a testa, con 0,01 che avanza. È poco, ma se lo ignori il totale non torna più. Accordatevi su come gestirlo e basterà calcolare una volta.',
      event: 'Caffetteria',
      people: {
        a: 'Giulia',
        b: 'Luca',
        c: 'Marco',
      },
      memos: {
        cake: 'Torta',
      },
      note: 'Ciò che avanza va alle persone nell’ordine in cui sono state aggiunte, quindi Giulia paga l’unità in più.',
      sections: {
        first: {
          title: 'Tre modi comuni',
          body: 'Distribuirlo: alcune persone pagano un’unità in più. Il totale torna sempre. È quello che fa WARICA.\nLo copre chi ha pagato: si arrotonda tutti per difetto e chi ha pagato si prende il resto.\nArrotondare per eccesso: più comodo quando si raccolgono contanti. Accordatevi prima su cosa fare dell’eccedenza.',
        },
        second: {
          title: 'Controllare il risultato',
          body: 'Somma «pagato meno parte» per tutti e ottieni sempre zero. Se non è così, da qualche parte si è perso un resto.',
        },
      },
    },
  },
};
