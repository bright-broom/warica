import { checkShared } from './room';
import { isSecret } from './secret';
import type { SharedEvent } from './merge';

/*
 * 前回サーバーとそろえた内容。自分の変更を見分けるために、共有イベントごとに端末へ残す。
 * なくなっても記録は失われない（どちらかにある項目をすべて残して合わせ直す）。
 */
const KEY = 'warica-together-v1';
export interface Base {
  readonly revision: number;
  readonly event: SharedEvent;
}

function readAll(): Record<string, Base> {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? '{}');
    return value && typeof value === 'object' ? (value as Record<string, Base>) : {};
  } catch {
    return {};
  }
}
function writeAll(all: Record<string, Base>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // 古い内容を残すと、受け取った変更を自分の変更と取り違える。書けないときは全部消す
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* 保存領域が使えないときは、共有の状態も持てない */
    }
  }
}
export function readBase(secret: string): Base | undefined {
  const base = readAll()[secret];
  if (!base || !Number.isSafeInteger(base.revision)) return undefined;
  const event = checkShared(base.event);
  return event ? { revision: base.revision, event } : undefined;
}
export function writeBase(secret: string, base: Base) {
  if (isSecret(secret)) writeAll({ ...readAll(), [secret]: base });
}
export function forgetBase(secret: string) {
  const all = readAll();
  delete all[secret];
  writeAll(all);
}
