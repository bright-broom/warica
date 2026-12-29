'use client';
import { notice, type Notice } from '@/i18n/error';
import { defaultCurrency } from '@/lib/domain/currency';
import { amountToInput } from '@/lib/domain/input';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useWarikanStore } from '@/state/warikan-store';
import { keepEveryone } from '@/lib/domain/late-member';
import type { Payment } from '@/lib/domain/types';
import {
  DRAFT_KEY,
  captureDraftSelection,
  emptyWorkspace,
  readDraft,
  serializeDraft,
  type DraftWorkspace,
  type PaymentDraft,
} from '@/lib/persistence/payment-draft';

function useWorkspace() {
  const store = useWarikanStore();
  const [value, setValue] = useState(emptyWorkspace);
  const current = useRef(value);
  const revision = useRef<number | null>(null);
  const readBlocked = useRef(false);
  const roster = useRef<readonly string[]>([]);
  const [storageError, setStorageError] = useState<Notice | null>(null);

  function persist(next = current.current): boolean {
    if (readBlocked.current) return false;
    try {
      window.sessionStorage.setItem(
        DRAFT_KEY,
        serializeDraft(next, store.getCurrentState().lastUpdated),
      );
      setStorageError(null);
      return true;
    } catch {
      setStorageError(notice('errors.draftNotSaved'));
      return false;
    }
  }
  function restore(): boolean {
    try {
      const result = readDraft(
        window.sessionStorage.getItem(DRAFT_KEY),
        store.getCurrentState().lastUpdated,
        store.getCurrentState().members,
      );
      if (!result.ok) throw new Error(result.error.key);
      current.current = result.data;
      setValue(result.data);
      readBlocked.current = false;
      setStorageError(null);
      return true;
    } catch {
      readBlocked.current = true;
      setStorageError(notice('errors.draftUnreadable'));
      return false;
    }
  }
  /** 次の支払いで全員を選んでいるときは、増えた人も入れる。割り方を決めた入力と、編集中の支払いは変えない */
  function includeNewMembers() {
    const { draft } = current.current;
    if (!draft.participantIds || draft.split) return;
    const participantIds = keepEveryone(
      draft.participantIds,
      roster.current,
      store.getCurrentState().members.map(({ id }) => id),
    );
    if (!participantIds) return;
    current.current = { ...current.current, draft: { ...draft, participantIds } };
    setValue(current.current);
  }
  // The provider persists across routes. Initial hydration restores the tab's draft;
  // explicit event replacement clears it, including imports of the same event.
  useEffect(() => {
    if (!store.isLoaded || store.loadBlocked) return;
    if (revision.current === null && store.eventRevision === 0) restore();
    else if (revision.current !== store.eventRevision) {
      current.current = emptyWorkspace();
      setValue(current.current);
      readBlocked.current = false;
      persist();
    } else {
      includeNewMembers();
      if (!readBlocked.current) persist();
    }
    revision.current = store.eventRevision;
    roster.current = store.getCurrentState().members.map(({ id }) => id);
    // Store functions read current refs; these lifecycle transitions are the dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.isLoaded, store.loadBlocked, store.eventRevision, store.state.lastUpdated]);

  function update(next: DraftWorkspace) {
    current.current = next;
    setValue(next);
    persist(next);
  }
  return {
    draft: value.editing?.draft ?? value.draft,
    editingId: value.editing?.id,
    hasDraft: !!value.editing || !!value.draft.amount.trim() || !!value.draft.memo.trim(),
    storageError,
    readBlocked: readBlocked.current,
    retryStorage() {
      return readBlocked.current ? restore() : persist();
    },
    discardDrafts(): boolean {
      // Called only after explicit confirmation. Keep memory intact if deletion fails.
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        setStorageError(notice('errors.draftNotCleared'));
        return false;
      }
      current.current = emptyWorkspace();
      setValue(current.current);
      readBlocked.current = false;
      setStorageError(null);
      return true;
    },
    updateDraft(patch: Partial<PaymentDraft>) {
      const previous = current.current;
      const draft = {
        ...captureDraftSelection(
          previous.editing?.draft ?? previous.draft,
          store.getCurrentState().members,
        ),
        ...patch,
      };
      update(
        previous.editing
          ? {
              ...previous,
              editing: { ...previous.editing, draft },
            }
          : { ...previous, draft },
      );
    },
    startEditing(payment: Payment) {
      const { foreign } = payment;
      const currency = foreign?.currency ?? store.getCurrentState().currency ?? defaultCurrency;
      const fixed = foreign?.values ?? payment.split?.values;
      update({
        ...current.current,
        editing: {
          id: payment.id,
          draft: {
            payerId: payment.payerId,
            amount: amountToInput(foreign?.amount ?? payment.amount, currency),
            memo: payment.memo,
            participantIds: payment.participantIds,
            ...(foreign ? { foreign: { currency, rate: foreign.rate } } : {}),
            ...(payment.split
              ? {
                  split: {
                    type: payment.split.type,
                    inputs: Object.fromEntries(
                      payment.participantIds.map((id, i) => [
                        id,
                        payment.split!.type === 'amount'
                          ? amountToInput(fixed![i], currency)
                          : String(payment.split!.values[i]),
                      ]),
                    ),
                  },
                }
              : {}),
          },
        },
      });
    },
    cancelEditing() {
      update({ ...current.current, editing: null });
    },
    /** rate は、直した後の金額から逆算したときのレート。次の支払いに引き継ぐ */
    complete(rate?: string) {
      const previous = current.current;
      update(
        previous.editing
          ? { ...previous, editing: null }
          : {
              ...previous,
              draft: {
                ...previous.draft,
                amount: '',
                memo: '',
                split: undefined,
                // 旅先では続けて同じ通貨で払うので、通貨とレートは残す
                ...(previous.draft.foreign
                  ? {
                      foreign: {
                        currency: previous.draft.foreign.currency,
                        rate: rate ?? previous.draft.foreign.rate,
                      },
                    }
                  : {}),
              },
            },
      );
    },
  };
}
const WorkspaceContext = createContext<ReturnType<typeof useWorkspace> | null>(null);
export function PaymentWorkspaceProvider({ children }: { children: ReactNode }) {
  const workspace = useWorkspace();
  return <WorkspaceContext.Provider value={workspace}>{children}</WorkspaceContext.Provider>;
}
export function usePaymentWorkspace() {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error('PaymentWorkspaceProvider is required');
  return workspace;
}
