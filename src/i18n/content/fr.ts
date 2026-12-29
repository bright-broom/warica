import type { Content } from './types';

export const fr: Content = {
  about: {
    title: 'WARICA | Partage de frais gratuit, sans publicité ni inscription',
    description:
      'Découvrez WARICA, l’application qui montre qui doit à qui après un voyage ou un dîner. Partagez à parts égales, par ratio ou par montant, suivez les paiements faits et partagez les résultats avec un lien.',
    heading: 'Qui doit combien à qui ?',
    lead: 'Notez simplement qui a payé et réglez tout à la fin. Un partage de frais gratuit, sans publicité ni compte.',
    start: 'Utiliser dans le navigateur',
    screenResult: 'Résultats montrant avec des flèches qui paie qui et combien',
    screenPayment: 'Une dépense partagée entre plusieurs personnes par ratio',
    featuresTitle: 'Ce qu’elle fait',
    features: {
      settle: {
        title: 'Moins de paiements',
        body: 'Même quand tout le monde a payé quelque chose, elle compense les différences. Il ne faut jamais plus de paiements que le nombre de personnes moins un.',
      },
      fair: {
        title: 'Équitable pour tous',
        body: 'Excluez ceux qui n’ont pas bu, laissez quelqu’un payer une plus grande part ou fixez des montants exacts. Le choix se fait pour chaque dépense.',
      },
      exact: {
        title: 'Des totaux justes',
        body: 'Le reste est réparti jusqu’au dernier centime, et vous pouvez vérifier la part de chacun.',
      },
      link: {
        title: 'Notez ensemble, sans installer l’application',
        body: 'Envoyez un lien et chacun peut ajouter des dépenses dans son navigateur. Vous pouvez aussi partager seulement le résultat.',
      },
      paid: {
        title: 'Suivez ce qui est payé',
        body: 'Marquez les paiements faits. Ceux des autres ne changent pas.',
      },
      abroad: {
        title: 'Fonctionne partout',
        body: 'Choisissez parmi plus de 60 devises pour chaque événement. L’enregistrement et le calcul fonctionnent sans connexion. Les dépenses payées dans une autre devise peuvent être converties au taux que vous saisissez.',
      },
    },
    stepsTitle: 'Trois étapes',
    steps: {
      members: 'Ajoutez le nom de chacun',
      payments: 'Enregistrez chaque dépense sur le moment',
      send: 'Consultez les résultats et envoyez-les à vos amis',
    },
    privacyTitle: 'Sur votre appareil tant que vous ne partagez pas',
    privacyBody:
      'Les noms et les montants ne sont pas envoyés à un serveur de WARICA tant que vous n’utilisez pas « Noter ensemble ». Ces événements sont enregistrés chiffrés : nous ne pouvons pas les lire. Ils sont supprimés 90 jours après la dernière modification.',
    endTitle: 'Essayez-la pour votre prochaine addition',
  },
  support: {
    title: 'FAQ et assistance | WARICA',
    description:
      'Des réponses sur l’utilisation de WARICA, l’emplacement de vos données, les liens de partage et les devises, et comment nous contacter.',
    questions: {
      price: {
        q: 'Est-ce payant ou faut-il un compte ?',
        a: 'Ni l’un ni l’autre. Il n’y a pas non plus de publicité ni d’achats intégrés.',
      },
      friends: {
        q: 'Mes amis ont-ils besoin de l’application ?',
        a: 'Non. Envoyez un lien « Noter ensemble » et ils pourront ajouter des dépenses dans leur navigateur. Une seule personne peut aussi tout noter, puis envoyer le résultat sous forme de texte ou de lien.',
      },
      link: {
        q: 'Que contient un lien de partage ?',
        a: 'Le nom de l’événement, le total, le nombre de personnes et de dépenses, et qui doit à qui. Il ne contient pas le détail des dépenses. Toute personne qui a le lien peut le voir : faites attention à qui vous l’envoyez. Le contenu est dans le lien lui-même et n’est pas envoyé à un serveur WARICA à l’ouverture.',
      },
      data: {
        q: 'Où sont conservées mes données ?',
        a: 'Sur votre appareil. Seuls les événements pour lesquels vous utilisez « Noter ensemble » sont aussi enregistrés, chiffrés, sur notre serveur et tenus à jour sur les appareils qui les ont rejoints. Ils sont supprimés du serveur 90 jours après la dernière modification, ou lorsque vous mettez fin au partage pour tous.',
      },
      split: {
        q: 'Une personne peut-elle payer plus que les autres ?',
        a: 'Oui. Sous « Mode de partage », choisissez un ratio ou fixez les montants. Quand vous fixez les montants, les personnes laissées vides se partagent le reste à parts égales.',
      },
      currency: {
        q: 'Puis-je utiliser d’autres devises ?',
        a: 'Vous pouvez choisir une devise par événement. Sélectionnez-la sur l’écran Personnes avant d’enregistrer des dépenses. Les dépenses payées dans une autre devise peuvent être converties au taux que vous saisissez.',
      },
      next: {
        q: 'Comment l’utiliser pour la prochaine sortie ?',
        a: 'Ouvrez « Événements » en haut et choisissez « Commencer avec les mêmes personnes ». L’événement actuel reste dans la liste. La flèche circulaire en haut efface uniquement les dépenses de l’événement actuel.',
      },
      send: {
        q: 'Puis-je envoyer de l’argent depuis l’application ?',
        a: 'WARICA ne transfère pas d’argent. Envoyez-le avec une application de paiement ou par virement. Pour les événements en yens japonais, vous pouvez joindre un lien de demande PayPay aux résultats.',
      },
    },
    contact: 'Contact',
    contactBody:
      'Signalez un problème ou proposez une idée dans GitHub Issues. C’est un lieu public : n’indiquez pas de données personnelles comme des noms ou des montants.',
    contactLink: 'Ouvrir GitHub Issues',
  },
  privacy: {
    title: 'Politique de confidentialité | WARICA',
    lead: 'WARICA fonctionne sans compte. Vos saisies sont enregistrées sur votre appareil. Seuls les événements pour lesquels vous utilisez « Noter ensemble » sont enregistrés sur notre serveur, sous forme chiffrée.',
    heading: 'Traitement des données',
    sections: {
      collect: {
        title: '1. Données collectées',
        body: 'L’application ne demande ni compte ni connexion et ne collecte pas d’adresses e-mail, de position, d’identifiants publicitaires ni de journaux d’utilisation. Lorsque vous utilisez « Noter ensemble », nous enregistrons sous forme chiffrée le contenu décrit au point 2. La clé de chiffrement se trouve uniquement dans le lien d’invitation et n’est jamais envoyée au serveur : le développeur ne peut donc pas lire le contenu.',
      },
      storage: {
        title: '2. Emplacement des données',
        body: 'Les noms d’événements et de personnes, les dépenses et les liens de demande PayPay sont enregistrés sur votre appareil. Uniquement pour les événements où vous utilisez « Noter ensemble », le nom de l’événement, les noms des personnes, la devise, les dépenses et les virements effectués sont chiffrés et enregistrés sur des serveurs de Cloudflare, Inc. (les liens PayPay n’en font pas partie). Toute personne ayant le lien d’invitation peut les voir et les modifier. Votre adresse IP, transmise au serveur à chaque connexion, sert uniquement à prévenir les abus et n’est pas conservée par WARICA.',
      },
      external: {
        title: '3. Autres services',
        body: 'Un lien de partage contient le nom de l’événement, le total, le nombre de personnes et de dépenses, et qui doit à qui. Ce contenu se trouve après le « # » du lien et n’est pas envoyé à notre serveur à l’ouverture. Toute personne qui a le lien peut le voir. Partager les résultats ou ouvrir un lien de demande PayPay vous dirige vers le menu de partage de votre appareil, une autre application ou un navigateur uniquement lorsque vous touchez le bouton. Ces services suivent leurs propres politiques de confidentialité.',
      },
      remove: {
        title: '4. Suppression des données',
        body: 'Vous pouvez supprimer à tout moment tout ce qui est enregistré sur votre appareil en l’effaçant dans l’application ou en désinstallant celle-ci. Le contenu enregistré sur le serveur est supprimé immédiatement si vous choisissez « Mettre fin au partage pour tous », sinon 90 jours après la dernière modification. Désinstaller l’application ne le supprime pas tout de suite. Les copies déjà arrivées sur d’autres appareils y restent.',
      },
    },
  },
  guide: {
    step: 'Guide',
    example: 'Exemple : {event} ({members})',
    paidBy: 'Payé par {name}',
    byAll: 'Partagé entre tous',
    bySome: 'Partagé entre {names}',
    transfers: 'Résultat : nombre de paiements : {count}',
    start: 'Partager votre propre addition',
  },
  guides: {
    ryokou: {
      title: 'Partager les frais d’un voyage quand tout le monde a payé quelque chose',
      description:
        'Vous avez réservé l’hôtel, un ami a payé la voiture. Comment régler un voyage en une seule fois à la fin, avec un exemple détaillé.',
      lead: 'En voyage, l’hôtel, les transports et les repas sont payés par des personnes différentes. Au lieu de vous rembourser à chaque fois, notez tout et réglez les différences une seule fois à la fin. Il y a moins de paiements et moins de calculs.',
      event: 'Voyage de deux jours',
      people: {
        a: 'Camille',
        b: 'Lucas',
        c: 'Hugo',
        d: 'Léa',
      },
      memos: {
        stay: 'Hôtel',
        car: 'Voiture de location',
        drinks: 'Boissons du dîner',
        lunch: 'Déjeuner du deuxième jour',
      },
      note: 'Léa n’a pas bu : elle n’est pas comptée dans « Boissons du dîner ».',
      sections: {
        first: {
          title: 'Trois étapes',
          body: '1. Quand quelqu’un paie, notez qui a payé, combien, pour quoi et pour qui.\n2. Après le voyage, prenez ce que chacun a payé et soustrayez sa part. Un résultat positif : la personne reçoit de l’argent. Un résultat négatif : elle en doit.\n3. Les personnes en négatif paient celles en positif jusqu’à ce que tout le monde soit à zéro. Avec n personnes, il ne faut jamais plus de n − 1 paiements.',
        },
        second: {
          title: 'Éviter les disputes',
          body: 'Ne comptez pas les personnes dans les dépenses qui ne les concernent pas. Le faire dès l’enregistrement est plus fiable que de corriger après coup.\nGardez les reçus jusqu’à ce que tout soit réglé pour vérifier facilement les montants.',
        },
      },
    },
    nomikai: {
      title: 'Partager l’addition quand certains ne boivent pas',
      description:
        'Certains ne boivent pas, d’autres arrivent en retard. Comment partager équitablement une soirée en séparant les plats, les boissons et le deuxième lieu.',
      lead: 'Partager à parts égales désavantage ceux qui n’ont pas bu ou sont arrivés tard. Séparez les plats des boissons, et le premier lieu du deuxième, puis partagez chaque partie uniquement entre les personnes concernées. Les montants sont alors faciles à expliquer.',
      event: 'Soirée entre amis',
      people: {
        a: 'Chloé',
        b: 'Léa',
        c: 'Lucas',
        d: 'Emma',
      },
      memos: {
        food: 'Plats au restaurant',
        drinks: 'Boissons au restaurant',
        second: 'Deuxième bar',
      },
      note: 'Léa n’a pas bu, et Emma est arrivée au deuxième bar.',
      sections: {
        first: {
          title: 'Comment répartir',
          body: 'Partagez les plats entre ceux qui ont mangé et les boissons entre ceux qui ont bu. Même avec une seule addition, l’enregistrer en deux dépenses donne le même résultat.\nTraitez le deuxième bar comme une dépense à part pour ceux qui y sont allés.',
        },
        second: {
          title: 'Simplifier la vie de l’organisateur',
          body: 'Dites comment vous allez partager avant l’arrivée de l’addition, et vous n’aurez rien à expliquer ensuite.\nEnvoyez les résultats le jour même. Plus vous attendez, plus il est difficile de demander.',
        },
      },
    },
    keisha: {
      title: 'Partager une addition par ratio quand quelqu’un paie plus',
      description:
        'La responsable paie plus, le nouveau paie moins. Comment partager une addition par ratio, avec un exemple détaillé.',
      lead: 'Quand les revenus ou les fonctions diffèrent, un ratio peut sembler plus juste que des parts égales. Mettez-vous d’accord sur le ratio d’abord, et la même règle fonctionne quel que soit le total.',
      event: 'Dîner de bienvenue',
      people: {
        a: 'Responsable',
        b: 'Ancienne',
        c: 'Collègue',
        d: 'Nouveau',
      },
      memos: {
        dinner: 'Dîner',
      },
      note: 'Le ratio est : responsable 3, ancienne 2, collègue 2, nouveau 1. L’ancienne a payé l’addition.',
      sections: {
        first: {
          title: 'Calculer par ratio',
          body: '1. Donnez un nombre à chacun. En cas de doute, 2 pour une part normale, 3 pour une plus grande et 1 pour une plus petite.\n2. Divisez le total par la somme des nombres.\n3. Multipliez par le nombre de chacun. Décidez à l’avance qui prend le reste.',
        },
        second: {
          title: 'Ou fixer certains montants',
          body: 'Vous pouvez aussi fixer le montant d’une personne et partager le reste à parts égales. Soustrayez le montant fixe du total, puis divisez par le nombre de personnes restantes.\nDans WARICA, vous choisissez l’une ou l’autre méthode pour chaque dépense.',
        },
      },
    },
    hasuu: {
      title: 'Partager une addition qui ne tombe pas juste',
      description:
        'Qui paie les centimes restants ? Des façons de gérer les montants qui ne se divisent pas exactement, et comment vérifier le total.',
      lead: 'Partagez 10,00 entre trois personnes : 3,33 chacune, et il reste 0,01. C’est peu, mais si vous l’ignorez, le total ne correspond plus. Mettez-vous d’accord sur la méthode et vous ne calculerez qu’une fois.',
      event: 'Café',
      people: {
        a: 'Camille',
        b: 'Lucas',
        c: 'Hugo',
      },
      memos: {
        cake: 'Gâteau',
      },
      note: 'Le reste est attribué dans l’ordre d’ajout des personnes : Camille paie donc l’unité supplémentaire.',
      sections: {
        first: {
          title: 'Trois méthodes courantes',
          body: 'Répartir : certaines personnes paient une unité de plus. Le total est toujours juste. C’est ce que fait WARICA.\nLe payeur prend le reste : on arrondit tout le monde à l’inférieur, et la personne qui a payé couvre la différence.\nArrondir au supérieur : plus simple pour collecter des espèces. Décidez d’abord quoi faire du surplus.',
        },
        second: {
          title: 'Vérifier le résultat',
          body: 'Additionnez « payé moins part » pour tout le monde : le résultat est toujours zéro. Sinon, un reste a été oublié quelque part.',
        },
      },
    },
  },
};
