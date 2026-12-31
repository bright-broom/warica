/** 人数と倍率だけで分けるときの、同じ額を払う人のまとまり。倍率は10倍した整数（1.5倍は15） */
export interface SplitGroup {
  readonly count: number;
  readonly ratio: number;
}

export interface QuickSplit {
  /** まとまりごとの、1人が払う額。0人のまとまりは null */
  readonly each: readonly (number | null)[];
  /** 全員から集めたときに、会計より多くなる額 */
  readonly extra: number;
}

/**
 * 会計を倍率で分け、1人分を unit 円の単位に切り上げる。
 * 切り上げるのは、集めた額が会計に足りなくならないようにするため。余りは extra で返す。
 */
export function splitByGroups(
  amount: number,
  groups: readonly SplitGroup[],
  unit: number,
): QuickSplit | null {
  const total = groups.reduce((sum, { count, ratio }) => sum + count * ratio, 0);
  if (!Number.isSafeInteger(amount) || amount <= 0 || total <= 0) return null;
  const each = groups.map(({ count, ratio }) =>
    count > 0 ? Math.ceil((amount * ratio) / (total * unit)) * unit : null,
  );
  const collected = each.reduce<number>((sum, value, i) => sum + (value ?? 0) * groups[i].count, 0);
  return { each, extra: collected - amount };
}
