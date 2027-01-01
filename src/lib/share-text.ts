import type { I18n } from '@/i18n/create';
import { site } from '@/config/site';
import { settlementPlan, totalAmount } from './domain/calculations';
import { defaultCurrency } from './domain/currency';
import { retainPayPayReceivers } from './domain/paypay';
import { plainText } from './plain-text';
import type { WarikanState } from './domain/types';

/** 共有する文章。最後に、何で計算したかと開き方を付ける */
export function settlementText(state: WarikanState, { messages, t, money, href }: I18n): string {
  const { text, common } = messages;
  const currency = state.currency ?? defaultCurrency;
  const { pending, paid } = settlementPlan(state);
  // 受け取った人がそのまま送れるように、受け取る人のリンクを1人1回だけ付ける
  const links = retainPayPayReceivers(state).flatMap(({ memberId, url }) => {
    const transfer = pending.find(({ toId }) => toId === memberId);
    return transfer ? ['', `PayPay → ${plainText(transfer.to)}`, url] : [];
  });
  return [
    t(text.heading, { event: state.eventName || common.defaultEvent }),
    t(text.summary, {
      total: money(totalAmount(state.payments), currency),
      members: t(common.people, { count: state.members.length }),
      payments: t(common.items, { count: state.payments.length }),
    }),
    '',
    ...(pending.length
      ? pending.map(({ from, to, amount }) =>
          t(text.transfer, { from, to, amount: money(amount, currency) }),
        )
      : [paid.length ? text.allPaid : text.none]),
    ...links,
    ...(state.payments.some((payment) => payment.needsReview) ? ['', text.legacy] : []),
    '',
    text.credit,
    site.origin + href('/').replace(/^\/$/, ''),
  ].join('\n');
}
