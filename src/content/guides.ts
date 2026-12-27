import type { Member, Payment, WarikanState } from '@/lib/domain/types';

type Entry = [payer: number, amount: number, memo: string, participants?: number[]];

/** 記事の計算例。送金額は手で書かず、アプリと同じ計算から出す。 */
function example(eventName: string, names: string[], entries: Entry[]): WarikanState {
  const members: Member[] = names.map((name, index) => ({ id: `m${index}`, name }));
  const payments: Payment[] = entries.map(([payer, amount, memo, participants], index) => ({
    id: `p${index}`,
    payerId: `m${payer}`,
    amount,
    memo,
    participantIds: (participants ?? names.map((_, i) => i)).map((i) => `m${i}`),
    createdAt: '2026-12-25T00:00:00.000Z',
  }));
  return { eventName, members, payments, lastUpdated: '2026-12-25T00:00:00.000Z' };
}

export interface Guide {
  readonly slug: string;
  readonly title: string;
  readonly heading: string;
  readonly description: string;
  readonly lead: string;
  readonly example: WarikanState;
  readonly exampleNote: string;
  readonly sections: readonly { readonly title: string; readonly body: readonly string[] }[];
}

export const guides: readonly Guide[] = [
  {
    slug: 'ryokou',
    title: '旅行の割り勘のやり方｜立て替えがバラバラでも一度で精算する方法',
    heading: '旅行の割り勘のやり方',
    description:
      '宿は自分、レンタカーは友人、と立て替えがバラバラな旅行の割り勘を、最後に一度で精算する方法を計算例つきで説明します。',
    lead: '旅行では、宿・交通費・食事を別々の人が立て替えます。その都度返し合うより、記録だけしておいて最後に差額をまとめて送るほうが、送金の回数も計算の手間も減ります。',
    example: example(
      '箱根1泊2日',
      ['あおい', 'はる', 'りく', 'ゆい'],
      [
        [0, 48000, '宿泊'],
        [1, 12000, 'レンタカー'],
        [2, 9600, '夕食のお酒', [0, 1, 2]],
        [1, 6400, '2日目の昼食'],
      ],
    ),
    exampleNote: 'お酒を飲まなかったゆいさんは、「夕食のお酒」の割り勘から外しています。',
    sections: [
      {
        title: '手順は3つだけ',
        body: [
          '1. 立て替えたら、その場で「誰が・いくら・何に・誰の分」を記録します。',
          '2. 旅行が終わったら、1人ずつ「支払った額 − 負担する額」を出します。プラスの人は受け取り、マイナスの人は送ります。',
          '3. マイナスの人からプラスの人へ送って、差額をゼロにします。人数が n 人なら、送金は多くても n − 1 回で終わります。',
        ],
      },
      {
        title: 'もめないためのコツ',
        body: [
          '途中から合流した人や、参加しなかった予定は、支払いごとに対象者から外します。全員で割ってから後で直すより、記録するときに分けるほうが確実です。',
          'レシートは精算が終わるまで残しておくと、金額の確認がすぐ済みます。',
        ],
      },
    ],
  },
  {
    slug: 'nomikai',
    title: '飲み会の割り勘｜飲まない人・途中参加の人がいるときの分け方',
    heading: '飲み会の割り勘の分け方',
    description:
      'お酒を飲まない人や、2次会から参加した人がいる飲み会の割り勘を、料理とお酒・1次会と2次会に分けて計算する方法を説明します。',
    lead: '全員で同じ額にすると、飲まない人や途中から来た人の負担が重くなります。会計を「料理とお酒」「1次会と2次会」に分けて、それぞれ関係する人だけで割ると、理由を説明しやすい金額になります。',
    example: example(
      '忘年会',
      ['幹事', 'さき', 'けん', 'みお'],
      [
        [0, 14000, '1次会の料理', [0, 1, 2]],
        [0, 7000, '1次会のお酒', [0, 2]],
        [2, 9200, '2次会'],
      ],
    ),
    exampleNote: 'さきさんはお酒なし、みおさんは2次会からの参加です。',
    sections: [
      {
        title: '分け方の考え方',
        body: [
          '料理は食べた人で、お酒は飲んだ人で割ります。会計が1枚でも、金額を2件に分けて記録すれば同じように計算できます。',
          '2次会は別の会計として、参加した人だけで割ります。',
        ],
      },
      {
        title: '幹事が楽になる進め方',
        body: [
          '分け方は会計の前に伝えておくと、後から金額の理由を説明せずに済みます。',
          '精算の結果は、その日のうちにグループへ送ります。日が空くほど、集金の声をかけにくくなります。',
        ],
      },
    ],
  },
  {
    slug: 'hasuu',
    title: '割り勘の計算方法と端数の扱い｜割り切れない1円は誰が払う？',
    heading: '割り勘の計算方法と端数の扱い',
    description:
      '割り勘で割り切れない端数を誰が負担するか、1円単位・切り上げなどの決め方と、合計を合わせる計算方法を説明します。',
    lead: '1,000円を3人で割ると333円で、1円余ります。小さな額ですが、切り捨てたままにすると合計が合いません。先に端数の決め方をそろえておけば、計算は一度で終わります。',
    example: example('カフェ', ['あおい', 'はる', 'りく'], [[0, 1000, 'ケーキ']]),
    exampleNote:
      '負担額はあおいさんが334円、はるさんとりくさんが333円です。余った1円は、対象者の登録順に配っています。',
    sections: [
      {
        title: '端数の決め方は大きく3つ',
        body: [
          '1円単位で配る：何人かが1円多く払います。合計が必ず合い、送金アプリで払うなら手間も変わりません。WARICA はこの方法です。',
          '立て替えた人が負担する：全員の額を切り捨ててそろえ、余りは立て替えた人が持ちます。',
          '100円単位に切り上げる：現金で集めやすい方法です。余った分の使い道は先に決めておきます。',
        ],
      },
      {
        title: '計算の確かめ方',
        body: [
          '1人ずつの「支払った額 − 負担額」をすべて足すと、必ず0円になります。0円にならないときは、どこかで端数が落ちています。',
        ],
      },
    ],
  },
];
