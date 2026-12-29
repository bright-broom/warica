import type { Content } from './types';

export const en: Content = {
  about: {
    title: 'WARICA | A free bill splitter with no ads and no sign-up',
    description:
      'Meet WARICA, the app that shows who owes whom after a trip or dinner. Split equally, by ratio or by amount, track what’s been paid, and share results with a link.',
    heading: 'Who owes whom, and how much?',
    lead: 'Just record who paid, and settle everything at the end. A free bill splitter with no ads and no account.',
    start: 'Use it in your browser',
    screenResult: 'Settlement results showing with arrows who pays whom and how much',
    screenPayment: 'An expense split between people by ratio',
    featuresTitle: 'What it does',
    features: {
      settle: {
        title: 'Fewer transfers',
        body: 'Even when everyone paid for something, it nets out the differences. You never need more transfers than one fewer than the number of people.',
      },
      fair: {
        title: 'Fair for everyone',
        body: 'Leave out people who didn’t drink, let someone pay a bigger share, or set exact amounts. Choose for each expense.',
      },
      exact: {
        title: 'Totals that match',
        body: 'Leftover cents are shared out down to the last one, and you can check each person’s share.',
      },
      link: {
        title: 'Record together, no app needed',
        body: 'Send a link and everyone can add expenses in a browser. You can also share just the results.',
      },
      paid: {
        title: 'Track what’s paid',
        body: 'Mark transfers as paid. Nobody else’s transfers change when you do.',
      },
      abroad: {
        title: 'Works anywhere',
        body: 'Choose from more than 60 currencies for each event. Recording and calculating work without a connection. Expenses paid in another currency can be converted at a rate you enter.',
      },
    },
    stepsTitle: 'Three steps',
    steps: {
      members: 'Add everyone’s names',
      payments: 'Record each expense as it happens',
      send: 'See the results and send them to your friends',
    },
    privacyTitle: 'On your device until you share',
    privacyBody:
      'Names and amounts are not sent to a WARICA server until you start “Record together”. Those events are stored encrypted, so we can’t read them, and are deleted 90 days after the last change.',
    endTitle: 'Try it with your next bill',
  },
  support: {
    title: 'FAQ and support | WARICA',
    description:
      'Answers about using WARICA, where your data is kept, share links and currencies, and how to get in touch.',
    questions: {
      price: {
        q: 'Does it cost anything, or need an account?',
        a: 'No to both. There are no ads or in-app purchases either.',
      },
      friends: {
        q: 'Do my friends need the app?',
        a: 'No. Send a “Record together” link and they can add expenses in a browser. One person can also record everything and send the results as text or a share link.',
      },
      link: {
        q: 'What does a share link contain?',
        a: 'The event name, the total, the number of people and expenses, and who owes whom. It does not include individual expenses. Anyone with the link can see it, so be careful who you send it to. The contents are in the link itself and are not sent to a WARICA server when it is opened.',
      },
      data: {
        q: 'Where is my data kept?',
        a: 'On your device. Only events where you started “Record together” are also stored on our server, encrypted, and kept in step on the devices that joined. They are deleted from the server 90 days after the last change, or when you end sharing.',
      },
      split: {
        q: 'Can one person pay more than the others?',
        a: 'Yes. Under “How to split”, choose a ratio or set amounts. When you set amounts, anyone left blank shares the rest equally.',
      },
      currency: {
        q: 'Can I use other currencies?',
        a: 'You can choose one currency per event. Pick it on the People screen before recording expenses. Expenses paid in another currency can be converted at a rate you enter.',
      },
      next: {
        q: 'How do I use it for the next get-together?',
        a: 'Open “Events” at the top and choose “Start with the same people”. The current event stays in the list. The circular arrow at the top only clears the expenses of the current event.',
      },
      send: {
        q: 'Can I send money from the app?',
        a: 'WARICA doesn’t move money. Send it yourselves with a payment app or bank transfer. For events in Japanese yen, you can attach a PayPay request link to the results.',
      },
    },
    contact: 'Contact',
    contactBody:
      'Report problems or ideas in GitHub Issues. It is a public place, so please don’t include personal details such as names or amounts.',
    contactLink: 'Open GitHub Issues',
  },
  privacy: {
    title: 'Privacy policy | WARICA',
    lead: 'WARICA works without an account. Your entries are saved on your device. Only events where you start “Record together” are stored on our server, in encrypted form.',
    heading: 'How data is handled',
    sections: {
      collect: {
        title: '1. Data we collect',
        body: 'The app needs no account or sign-in and does not collect email addresses, location, advertising identifiers or usage logs. When you use “Record together”, we store the content described in section 2 in encrypted form. The encryption key exists only in the invite link and is never sent to the server, so the developer cannot read the content.',
      },
      storage: {
        title: '2. Where data is kept',
        body: 'Event names, people’s names, expenses and PayPay request links are saved on your device. Only for events where you start “Record together”, the event name, people’s names, currency, expenses and paid transfers are encrypted and stored on servers run by Cloudflare, Inc. (PayPay request links are not included). Anyone with the invite link can view and edit them. Your IP address, which reaches the server with each request, is used only to prevent abuse and is not stored by WARICA.',
      },
      external: {
        title: '3. Other services',
        body: 'A share link contains the event name, total, number of people and expenses, and who owes whom. The contents come after the “#” in the link and are not sent to our server when it is opened. Anyone with the link can see them. Sharing results or opening a PayPay request link takes you to your device’s share menu or another app or browser only when you tap it. Those services follow their own privacy policies.',
      },
      remove: {
        title: '4. Deleting data',
        body: 'You can delete everything saved on your device at any time by clearing it in the app or uninstalling the app. Content stored on the server is deleted at once when you choose “End sharing for everyone”, or otherwise 90 days after the last change. Uninstalling the app does not delete it immediately. Copies that already reached other people’s devices stay there.',
      },
    },
  },
  guide: {
    step: 'Guide',
    example: 'Example: {event} ({members})',
    paidBy: 'Paid by {name}',
    byAll: 'Split between everyone',
    bySome: 'Split between {names}',
    transfers: 'Result: number of transfers: {count}',
    start: 'Split your own bill',
  },
  guides: {
    ryokou: {
      title: 'How to split travel costs when everyone paid for something',
      description:
        'You booked the hotel, a friend paid for the car. How to settle a trip in one go at the end, with a worked example.',
      lead: 'On a trip, different people pay for the hotel, transport and food. Instead of paying each other back every time, record it and settle the differences once at the end. That means fewer transfers and less maths.',
      event: 'Two-day trip',
      people: { a: 'Emma', b: 'Liam', c: 'Noah', d: 'Mia' },
      memos: {
        stay: 'Hotel',
        car: 'Rental car',
        drinks: 'Drinks at dinner',
        lunch: 'Lunch on day 2',
      },
      note: 'Mia didn’t drink, so she is left out of “Drinks at dinner”.',
      sections: {
        first: {
          title: 'Three steps',
          body: '1. When someone pays, record who paid, how much, what for, and who it was for.\n2. After the trip, take what each person paid and subtract their share. People with a plus get money back; people with a minus owe it.\n3. Those with a minus pay those with a plus until everyone is at zero. With n people, it never takes more than n − 1 transfers.',
        },
        second: {
          title: 'Avoiding arguments',
          body: 'Leave people out of expenses they weren’t part of. It is more reliable to do this when you record it than to fix it afterwards.\nKeep receipts until everything is settled so amounts are easy to check.',
        },
      },
    },
    nomikai: {
      title: 'How to split a dinner bill when some people don’t drink',
      description:
        'Some people don’t drink and some arrive late. How to split a night out fairly by separating food, drinks and the second stop.',
      lead: 'Splitting equally is hard on people who didn’t drink or came late. Separate food from drinks, and the first place from the second, and split each only between the people involved. The amounts are then easy to explain.',
      event: 'Night out',
      people: { a: 'Olivia', b: 'Ava', c: 'Lucas', d: 'Ella' },
      memos: {
        food: 'Food at the restaurant',
        drinks: 'Drinks at the restaurant',
        second: 'Second bar',
      },
      note: 'Ava didn’t drink, and Ella joined at the second bar.',
      sections: {
        first: {
          title: 'How to divide it',
          body: 'Split food between those who ate and drinks between those who drank. Even with a single bill, recording it as two expenses gives the same result.\nTreat the second bar as a separate expense for the people who went.',
        },
        second: {
          title: 'Making it easier for the organiser',
          body: 'Say how you will split it before the bill comes, so you don’t have to explain later.\nSend the results the same day. The longer you wait, the harder it is to ask.',
        },
      },
    },
    keisha: {
      title: 'Splitting a bill by ratio when someone pays a bigger share',
      description:
        'The boss pays more, the newcomer less. How to split a bill by ratio, with a worked example.',
      lead: 'When incomes or roles differ, a ratio can feel fairer than equal amounts. Agree on the ratio first, and the same rule works whatever the total turns out to be.',
      event: 'Welcome dinner',
      people: { a: 'Manager', b: 'Senior', c: 'Colleague', d: 'Newcomer' },
      memos: { dinner: 'Dinner' },
      note: 'The ratio is manager 3, senior 2, colleague 2, newcomer 1. The senior colleague paid the bill.',
      sections: {
        first: {
          title: 'Working it out by ratio',
          body: '1. Give each person a number. If unsure, use 2 for a normal share, 3 for a bigger one and 1 for a smaller one.\n2. Divide the total by the sum of the numbers.\n3. Multiply by each person’s number. Decide in advance who takes anything left over.',
        },
        second: {
          title: 'Or fix some amounts',
          body: 'You can also fix one person’s amount and split the rest equally. Subtract the fixed amount from the total, then divide by the people left.\nIn WARICA you can choose either way for each expense.',
        },
      },
    },
    hasuu: {
      title: 'How to split a bill that doesn’t divide evenly',
      description:
        'Who pays the leftover cents? Ways to handle amounts that don’t divide evenly, and how to check that the total is right.',
      lead: 'Split 10.00 between three people and you get 3.33 each, with 0.01 left over. It’s small, but if you ignore it the total no longer matches. Agree how to handle it and you only calculate once.',
      event: 'Café',
      people: { a: 'Emma', b: 'Liam', c: 'Noah' },
      memos: { cake: 'Cake' },
      note: 'The leftover amount goes to people in the order they were added, so Emma pays the extra unit.',
      sections: {
        first: {
          title: 'Three common ways',
          body: 'Share it out: some people pay one unit more. The total always matches. This is what WARICA does.\nThe payer covers it: round everyone down, and the person who paid takes the rest.\nRound up: easier when collecting cash. Agree first what to do with the extra.',
        },
        second: {
          title: 'Checking the result',
          body: 'Add up “paid minus share” for everyone and you always get zero. If you don’t, a leftover amount was lost somewhere.',
        },
      },
    },
  },
};
