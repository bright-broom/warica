import type { Content } from './types';

export const ca: Content = {
  about: {
    title: 'WARICA | Divideix despeses gratis, sense anuncis ni registre',
    description:
      'Coneix WARICA, l’app que mostra qui deu a qui després d’un viatge o un sopar. Divideix a parts iguals, per proporció o per import, marca el que s’ha pagat i comparteix els resultats amb un enllaç.',
    heading: 'Qui deu a qui, i quant?',
    lead: 'Només cal registrar qui ha pagat i saldar-ho tot al final. Una app gratuïta per dividir despeses, sense anuncis ni compte.',
    start: 'Fes-la servir al navegador',
    screenResult: 'Resultats que mostren amb fletxes qui paga a qui i quant',
    screenPayment: 'Una despesa dividida entre persones per proporció',
    featuresTitle: 'Què fa',
    features: {
      settle: {
        title: 'Menys pagaments',
        body: 'Encara que tothom hagi pagat alguna cosa, compensa les diferències. Mai calen més pagaments que el nombre de persones menys un.',
      },
      fair: {
        title: 'Just per a tothom',
        body: 'Exclou qui no ha begut, deixa que algú pagui una part més gran o fixa imports exactes. Tria-ho en cada despesa.',
      },
      exact: {
        title: 'Totals que quadren',
        body: 'El que sobra es reparteix fins a l’últim cèntim, i pots comprovar la part de cada persona.',
      },
      link: {
        title: 'Anoteu junts, sense l’app',
        body: 'Envia un enllaç i tothom podrà afegir despeses des del navegador. També pots compartir només el resultat.',
      },
      paid: {
        title: 'Controla el que s’ha pagat',
        body: 'Marca els pagaments fets. Els pagaments dels altres no canvien.',
      },
      abroad: {
        title: 'Funciona a tot arreu',
        body: 'Tria entre més de 60 monedes per a cada esdeveniment. Pots registrar i calcular sense connexió. Les despeses pagades en una altra moneda es poden convertir amb el canvi que introdueixis.',
      },
    },
    stepsTitle: 'Tres passos',
    steps: {
      members: 'Afegeix els noms de tothom',
      payments: 'Registra cada despesa al moment',
      send: 'Mira els resultats i envia’ls als amics',
    },
    privacyTitle: 'Al teu dispositiu fins que comparteixis',
    privacyBody:
      'Els noms i els imports no s’envien a cap servidor de WARICA fins que fas servir «Anotar junts». Aquests esdeveniments es desen xifrats, de manera que no els podem llegir, i s’eliminen 90 dies després de l’últim canvi.',
    endTitle: 'Prova-la amb el pròxim compte',
  },
  support: {
    title: 'Preguntes freqüents i ajuda | WARICA',
    description:
      'Respostes sobre com fer servir WARICA, on es desen les teves dades, els enllaços compartits i les monedes, i com contactar.',
    questions: {
      price: {
        q: 'Costa res o cal un compte?',
        a: 'Ni una cosa ni l’altra. Tampoc hi ha anuncis ni compres dins de l’app.',
      },
      friends: {
        q: 'Els meus amics necessiten l’app?',
        a: 'No. Envia un enllaç de «Anotar junts» i podran afegir despeses des del navegador. També ho pot anotar tot una sola persona i enviar el resultat com a text o enllaç.',
      },
      link: {
        q: 'Què conté un enllaç compartit?',
        a: 'El nom de l’esdeveniment, el total, el nombre de persones i de despeses, i qui deu a qui. No inclou les despeses una per una. Qualsevol que tingui l’enllaç ho pot veure, així que vigila a qui l’envies. El contingut és dins del mateix enllaç i no s’envia a un servidor de WARICA quan s’obre.',
      },
      data: {
        q: 'On es desen les meves dades?',
        a: 'Al teu dispositiu. Només els esdeveniments en què fas servir «Anotar junts» es desen també, xifrats, al nostre servidor i es mantenen iguals als dispositius que s’hi han unit. S’eliminen del servidor 90 dies després de l’últim canvi o quan deixes de compartir per a tothom.',
      },
      split: {
        q: 'Pot una persona pagar més que les altres?',
        a: 'Sí. A «Com dividir», tria una proporció o fixa imports. Quan fixes imports, qui queda en blanc es reparteix la resta a parts iguals.',
      },
      currency: {
        q: 'Puc fer servir altres monedes?',
        a: 'Pots triar una moneda per esdeveniment. Selecciona-la a la pantalla Persones abans de registrar despeses. Les despeses pagades en una altra moneda es poden convertir amb el canvi que introdueixis.',
      },
      next: {
        q: 'Com la faig servir per a la pròxima trobada?',
        a: 'Obre «Esdeveniments» a la part superior i tria «Comença amb les mateixes persones». L’esdeveniment actual es queda a la llista. La fletxa circular de dalt només esborra les despeses de l’esdeveniment actual.',
      },
      send: {
        q: 'Puc enviar diners des de l’app?',
        a: 'WARICA no mou diners. Envia’ls amb una app de pagaments o per transferència. En esdeveniments en iens japonesos pots adjuntar als resultats un enllaç de cobrament de PayPay.',
      },
    },
    contact: 'Contacte',
    contactBody:
      'Explica problemes o idees a GitHub Issues. És un lloc públic, així que no hi posis dades personals com noms o imports.',
    contactLink: 'Obre GitHub Issues',
  },
  privacy: {
    title: 'Política de privadesa | WARICA',
    lead: 'WARICA funciona sense compte. El que escrius es desa al teu dispositiu. Només els esdeveniments en què fas servir «Anotar junts» es desen al nostre servidor, de forma xifrada.',
    heading: 'Com es tracten les dades',
    sections: {
      collect: {
        title: '1. Dades que recollim',
        body: 'L’app no necessita compte ni inici de sessió i no recull adreces electròniques, ubicació, identificadors publicitaris ni registres d’ús. Quan fas servir «Anotar junts», desem de forma xifrada el contingut descrit al punt 2. La clau de xifratge només és a l’enllaç d’invitació i no s’envia mai al servidor, per la qual cosa el desenvolupador no pot llegir el contingut.',
      },
      storage: {
        title: '2. On es desen les dades',
        body: 'Els noms dels esdeveniments i de les persones, les despeses i els enllaços de PayPay es desen al teu dispositiu. Només en els esdeveniments en què fas servir «Anotar junts», el nom de l’esdeveniment, els noms de les persones, la moneda, les despeses i els pagaments fets es xifren i es desen en servidors de Cloudflare, Inc. (els enllaços de PayPay no s’hi inclouen). Qualsevol persona amb l’enllaç d’invitació els pot veure i editar. La teva adreça IP, que arriba al servidor en cada connexió, només s’utilitza per evitar abusos i WARICA no la desa.',
      },
      external: {
        title: '3. Altres serveis',
        body: 'Un enllaç compartit conté el nom de l’esdeveniment, el total, el nombre de persones i de despeses, i qui deu a qui. El contingut va després de «#» a l’enllaç i no s’envia al nostre servidor quan s’obre. Qualsevol que tingui l’enllaç el pot veure. Compartir resultats o obrir un enllaç de cobrament de PayPay et porta al menú per compartir del dispositiu o a una altra app o navegador només quan ho toques. Aquests serveis segueixen les seves pròpies polítiques de privadesa.',
      },
      remove: {
        title: '4. Eliminar les dades',
        body: 'Pots eliminar en qualsevol moment tot el que hi ha desat al dispositiu esborrant-ho a l’app o desinstal·lant-la. El contingut desat al servidor s’elimina immediatament quan tries «Acaba per a tothom» o, si no, 90 dies després de l’últim canvi. Desinstal·lar l’app no l’elimina a l’instant. Les còpies que ja han arribat a altres dispositius s’hi queden.',
      },
    },
  },
  guide: {
    step: 'Guia',
    example: 'Exemple: {event} ({members})',
    paidBy: 'Pagat per {name}',
    byAll: 'Dividit entre tothom',
    bySome: 'Dividit entre {names}',
    transfers: 'Resultat: nombre de pagaments: {count}',
    start: 'Divideix el teu compte',
  },
  guides: {
    ryokou: {
      title: 'Com dividir les despeses d’un viatge quan tothom ha pagat alguna cosa',
      description:
        'Tu has reservat l’hotel i un amic ha pagat el cotxe. Com saldar un viatge d’un sol cop al final, amb un exemple resolt.',
      lead: 'En un viatge, l’hotel, el transport i el menjar els paguen persones diferents. En lloc de tornar els diners cada vegada, registreu-ho i saldeu les diferències un sol cop al final. Així hi ha menys pagaments i menys comptes.',
      event: 'Viatge de dos dies',
      people: {
        a: 'Laia',
        b: 'Marc',
        c: 'Pol',
        d: 'Júlia',
      },
      memos: {
        stay: 'Hotel',
        car: 'Cotxe de lloguer',
        drinks: 'Begudes del sopar',
        lunch: 'Dinar del segon dia',
      },
      note: 'La Júlia no ha begut, així que no s’inclou a «Begudes del sopar».',
      sections: {
        first: {
          title: 'Tres passos',
          body: '1. Quan algú pagui, registreu qui ha pagat, quant, per a què i per a qui.\n2. Després del viatge, resteu del que ha pagat cada persona la seva part. Qui té saldo positiu rep diners; qui el té negatiu, en deu.\n3. Qui té saldo negatiu paga qui el té positiu fins que tothom queda a zero. Amb n persones, mai calen més de n − 1 pagaments.',
        },
        second: {
          title: 'Evitar discussions',
          body: 'Deixeu fora de cada despesa qui no hi ha participat. És més fiable fer-ho en registrar-la que corregir-ho després.\nGuardeu els tiquets fins que tot estigui saldat per poder comprovar els imports.',
        },
      },
    },
    nomikai: {
      title: 'Com dividir el compte quan alguns no beuen',
      description:
        'Hi ha qui no beu i qui arriba tard. Com repartir una sortida de manera justa separant el menjar, les begudes i el segon local.',
      lead: 'Dividir a parts iguals perjudica qui no ha begut o ha arribat tard. Separeu el menjar de les begudes i el primer local del segon, i dividiu cada cosa només entre qui hi ha participat. Així els imports són fàcils d’explicar.',
      event: 'Sortida de nit',
      people: {
        a: 'Martina',
        b: 'Júlia',
        c: 'Marc',
        d: 'Aina',
      },
      memos: {
        food: 'Menjar del restaurant',
        drinks: 'Begudes del restaurant',
        second: 'Segon bar',
      },
      note: 'La Júlia no ha begut i l’Aina s’hi ha afegit al segon bar.',
      sections: {
        first: {
          title: 'Com repartir-ho',
          body: 'Dividiu el menjar entre qui ha menjat i les begudes entre qui ha begut. Encara que hi hagi un sol compte, registrar-lo com a dues despeses dona el mateix resultat.\nTracteu el segon bar com una despesa a part per a qui hi ha anat.',
        },
        second: {
          title: 'Per facilitar-ho a qui organitza',
          body: 'Digues com ho dividireu abans que arribi el compte i no caldrà explicar-ho després.\nEnvia els resultats el mateix dia. Com més esperes, més costa demanar-ho.',
        },
      },
    },
    keisha: {
      title: 'Dividir un compte per proporció quan algú paga més',
      description:
        'La cap paga més i el nouvingut, menys. Com dividir un compte per proporció, amb un exemple resolt.',
      lead: 'Quan els ingressos o els càrrecs són diferents, una proporció pot semblar més justa que parts iguals. Acordeu primer la proporció, i la mateixa regla funcionarà sigui quin sigui el total.',
      event: 'Sopar de benvinguda',
      people: {
        a: 'Cap',
        b: 'Veterana',
        c: 'Company',
        d: 'Nouvingut',
      },
      memos: {
        dinner: 'Sopar',
      },
      note: 'La proporció és cap 3, veterana 2, company 2, nouvingut 1. La veterana ha pagat el compte.',
      sections: {
        first: {
          title: 'Calcular-ho per proporció',
          body: '1. Assigneu un número a cada persona. En cas de dubte, feu servir 2 per a una part normal, 3 per a una de més gran i 1 per a una de més petita.\n2. Dividiu el total per la suma dels números.\n3. Multipliqueu pel número de cada persona. Decidiu abans qui es queda el que sobri.',
        },
        second: {
          title: 'O fixar alguns imports',
          body: 'També podeu fixar l’import d’una persona i dividir la resta a parts iguals. Resteu l’import fix del total i dividiu entre les persones que queden.\nA WARICA pots triar qualsevol de les dues maneres en cada despesa.',
        },
      },
    },
    hasuu: {
      title: 'Com dividir un compte que no es divideix exactament',
      description:
        'Qui paga els cèntims que sobren? Maneres de tractar els imports que no es divideixen exactament i com comprovar que el total és correcte.',
      lead: 'Dividiu 10,00 entre tres persones i surten 3,33 cadascuna, amb 0,01 de sobra. És poc, però si ho ignoreu el total ja no quadra. Acordeu com tractar-ho i només caldrà calcular una vegada.',
      event: 'Cafeteria',
      people: {
        a: 'Laia',
        b: 'Marc',
        c: 'Pol',
      },
      memos: {
        cake: 'Pastís',
      },
      note: 'El que sobra s’assigna en l’ordre en què s’han afegit les persones, així que la Laia paga la unitat extra.',
      sections: {
        first: {
          title: 'Tres maneres habituals',
          body: 'Repartir-ho: algunes persones paguen una unitat més. El total sempre quadra. És el que fa WARICA.\nHo cobreix qui ha pagat: s’arrodoneix tothom a la baixa i qui ha pagat es queda la resta.\nArrodonir a l’alça: més còmode quan es recullen diners en efectiu. Acordeu abans què feu amb l’excedent.',
        },
        second: {
          title: 'Comprovar el resultat',
          body: 'Sumeu «pagat menys part» de tothom i sempre surt zero. Si no, s’ha perdut algun residu pel camí.',
        },
      },
    },
  },
};
