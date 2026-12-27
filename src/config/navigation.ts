import { ArrowRightLeft, ReceiptText, Users, type LucideIcon } from 'lucide-react';
import type { Messages } from '@/i18n/types';
import type { WarikanState } from '@/lib/domain/types';

export const routes = {
  members: '/',
  payments: '/payments',
  result: '/result',
  events: '/events',
  join: '/join',
} as const;

/** iOS アプリ用の書き出しは URL の末尾に / が付く。画面の判定では外してそろえる。 */
export const normalizePath = (path: string): string => path.replace(/(.)\/$/, '$1');

export type Step = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** この画面を開ける条件を満たしているか */
  ready: boolean;
  /** 開けないときに出す見出し・理由・戻り先 */
  blockedTitle?: string;
  blockedReason?: string;
  recoveryLabel?: string;
  recoveryHref?: string;
};

/** 3つの画面の順番と、それぞれを開ける条件。ナビゲーションと各画面の案内はここから作る。 */
export function navigation(state: WarikanState, m: Messages['steps']): readonly Step[] {
  const setupReady = !!state.eventName.trim() && state.members.length >= 2;
  return [
    { href: routes.members, label: m.members, icon: Users, ready: true },
    {
      href: routes.payments,
      label: m.payments,
      icon: ReceiptText,
      ready: setupReady,
      blockedTitle: m.membersMissing,
      blockedReason: m.membersMissingReason,
      recoveryLabel: m.addMembers,
      recoveryHref: routes.members,
    },
    {
      href: routes.result,
      label: m.result,
      icon: ArrowRightLeft,
      ready: setupReady && state.payments.length > 0,
      blockedTitle: m.paymentsMissing,
      blockedReason: setupReady ? m.paymentsMissingReason : m.resultNeedsMembers,
      recoveryLabel: setupReady ? m.addPayments : m.addMembers,
      recoveryHref: setupReady ? routes.payments : routes.members,
    },
  ];
}

/** 画面を開ける条件だけを調べる（文は要らないとき） */
export const canOpen = (state: WarikanState, href: string): boolean => {
  const setupReady = !!state.eventName.trim() && state.members.length >= 2;
  return (
    href === routes.members ||
    (setupReady && (href === routes.payments || state.payments.length > 0))
  );
};
