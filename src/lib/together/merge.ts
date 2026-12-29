import { keepForeign } from '../domain/foreign';
import type { WarikanState } from '../domain/types';

/** 共有する内容。PayPay の請求リンクと、この端末だけの項目は含めない */
export type SharedEvent = Pick<
  WarikanState,
  'eventName' | 'members' | 'payments' | 'currency' | 'paidTransfers'
>;

export const toShared = (state: SharedEvent): SharedEvent => ({
  eventName: state.eventName,
  members: state.members,
  payments: state.payments,
  ...(state.currency ? { currency: state.currency } : {}),
  paidTransfers: state.paidTransfers ?? [],
});

/** 項目の並び順によらない比較 */
const stable = (value: unknown): string =>
  JSON.stringify(value, (_, item: unknown) =>
    item && typeof item === 'object' && !Array.isArray(item)
      ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : 1)))
      : item,
  );
export const sameShared = (a: SharedEvent, b: SharedEvent) =>
  stable(toShared(a)) === stable(toShared(b));

type Item = { readonly id?: string };
const byId = <T extends Item>(items: readonly T[] = []) =>
  new Map(items.map((item) => [item.id ?? stable(item), item]));

/**
 * 前回そろえた内容（base）からの、自分（local）と相手（remote）の変更を合わせる。
 * 片方が消し、もう片方が直した項目は残す。お金の記録が黙って消えるのを避けるため。
 * base がないときは何を消したか分からないので、どちらかにある項目をすべて残す。
 */
function mergeItems<T extends Item>(
  base: readonly T[] | undefined,
  local: readonly T[] = [],
  remote: readonly T[] = [],
): T[] {
  const [before, mine, theirs] = [byId(base), byId(local), byId(remote)];
  const result: T[] = [];
  for (const [id, their] of theirs) {
    const [old, my] = [before.get(id), mine.get(id)];
    if (my) result.push(base && (!old || stable(my) !== stable(old)) ? my : their);
    else if (!old || stable(their) !== stable(old)) result.push(their);
  }
  for (const [id, my] of mine) {
    if (theirs.has(id)) continue;
    const old = before.get(id);
    if (!old || stable(my) !== stable(old)) result.push(my);
  }
  return result;
}

const MAX_NAME = 20;
/** 別々の端末で同じ名前を足したときは、後の人に番号を付けて区別する */
function distinctNames(members: SharedEvent['members']): SharedEvent['members'] {
  const used = new Set<string>();
  return members.map((member) => {
    let name = member.name;
    for (let n = 2; used.has(name.toLocaleLowerCase()); n++) {
      const suffix = ` ${n}`;
      name = member.name.slice(0, MAX_NAME - suffix.length).trimEnd() + suffix;
    }
    used.add(name.toLocaleLowerCase());
    return name === member.name ? member : { ...member, name };
  });
}

export function mergeShared(
  base: SharedEvent | undefined,
  local: SharedEvent,
  remote: SharedEvent,
): SharedEvent {
  const mine = byId(local.payments);
  const payments = mergeItems(
    base?.payments,
    local.payments,
    remote.payments.map((payment) => keepForeign(payment, mine.get(payment.id))),
  );
  const paidTransfers = payments.length
    ? mergeItems(base?.paidTransfers, local.paidTransfers, remote.paidTransfers)
    : [];
  const members = mergeItems(base?.members, local.members, remote.members);
  // 片方が消したメンバーでも、もう片方の支払いや送金に出てくるなら残す
  const known = byId([...(base?.members ?? []), ...local.members, ...remote.members]);
  const present = new Set(members.map(({ id }) => id));
  for (const id of [
    ...payments.flatMap(({ payerId, participantIds }) => [payerId, ...participantIds]),
    ...paidTransfers.flatMap(({ fromId, toId }) => [fromId, toId]),
  ]) {
    const member = known.get(id);
    if (!member || present.has(id)) continue;
    present.add(id);
    members.push(member);
  }
  return toShared({
    eventName: base && local.eventName !== base.eventName ? local.eventName : remote.eventName,
    members: distinctNames(members),
    payments,
    // 通貨は共有中に変えられないので、いつも同じ
    currency: remote.currency,
    paidTransfers,
  });
}
