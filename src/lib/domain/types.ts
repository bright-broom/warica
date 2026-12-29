import type { Notice } from '@/i18n/error';
import type { Currency } from './currency';

type MemberId = string;
type PaymentId = string;

export interface Member {
  readonly id: MemberId;
  readonly name: string;
}

/** ratio は比率、amount は1人ずつの負担額（合計は支払いの額と同じ） */
export interface Split {
  readonly type: 'ratio' | 'amount';
  readonly values: readonly number[];
}

/** 済んだ送金。後から支払いが変わっても、送った事実として計算に残す */
export interface PaidTransfer {
  /** 共有しているときに、別々の端末で付けた印を見分ける */
  readonly id?: string;
  readonly fromId: MemberId;
  readonly toId: MemberId;
  readonly amount: number;
}

/** 外貨で払った支払いの、元の金額。Payment の amount は、レートで直した後のイベントの通貨の額 */
export interface Foreign {
  readonly currency: Currency;
  /** 外貨の最小単位 */
  readonly amount: number;
  /** 外貨1単位あたりの、イベントの通貨の額。入力した文字のまま持つ */
  readonly rate: string;
  /** 金額を決めて割ったときの、1人ずつの外貨の額。participantIds と同じ並び */
  readonly values?: readonly number[];
}

export interface Payment {
  readonly id: PaymentId;
  readonly payerId: MemberId;
  readonly amount: number;
  readonly participantIds: readonly MemberId[];
  /** 均等でない割り方。values は participantIds と同じ並び。ないときは均等に割る */
  readonly split?: Split;
  readonly foreign?: Foreign;
  readonly memo: string;
  readonly createdAt: string;
  /** Old records did not store participants; ask the user to review them. */
  readonly needsReview?: boolean;
}

export type PaymentInput = Omit<Payment, 'id' | 'createdAt' | 'needsReview'>;

export interface WarikanState {
  readonly eventName: string;
  readonly members: readonly Member[];
  readonly payments: readonly Payment[];
  readonly lastUpdated: string;
  /** ないときは円（通貨を選べなかった版の記録） */
  readonly currency?: Currency;
  readonly paidTransfers?: readonly PaidTransfer[];
  /** 送金ごとの請求リンク。以前の版で登録したもの */
  readonly paypayLinks?: readonly PayPayRequestLink[];
  /** 受け取る人ごとのリンク。その人への送金すべてで使う */
  readonly paypayReceivers?: readonly PayPayReceiver[];
  /** 「みんなで記録」の合言葉。ないときは、この端末だけの記録 */
  readonly room?: string;
}

export interface MemberBalance {
  readonly memberId: MemberId;
  readonly memberName: string;
  readonly paid: number;
  readonly share: number;
  readonly balance: number;
}

export interface Settlement {
  readonly fromId: MemberId;
  readonly toId: MemberId;
  readonly from: string;
  readonly to: string;
  readonly amount: number;
}

export interface PayPayRequestLink extends Settlement {
  readonly url: string;
}

export interface PayPayReceiver {
  readonly memberId: MemberId;
  readonly url: string;
}

export type Result<T> = { ok: true; data: T } | { ok: false; error: Notice };

export const emptyState = (): WarikanState => ({
  eventName: '',
  members: [],
  payments: [],
  lastUpdated: new Date().toISOString(),
});

/** 初回の見本。lastUpdated が変わらない間は、読み直しても入力途中の下書きを引き継げる */
export const initialState = (eventName = '', currency?: Currency): WarikanState => ({
  eventName,
  members: [
    { id: 'initial-a', name: 'A' },
    { id: 'initial-b', name: 'B' },
  ],
  payments: [],
  ...(currency ? { currency } : {}),
  lastUpdated: '1970-01-01T00:00:00.000Z',
});
