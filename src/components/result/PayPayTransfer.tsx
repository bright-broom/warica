'use client';
import { useI18n } from '@/i18n/context';
import { useId, useRef, useState, type ReactNode } from 'react';
import { Check, ClipboardPaste, ExternalLink, Link2, Pencil, Trash2 } from 'lucide-react';
import { useWarikanStore } from '@/state/warikan-store';
import { findPayPayUrl, PAYPAY_GUIDE_URL, payPayUrlFor } from '@/lib/domain/paypay';
import type { Settlement } from '@/lib/domain/types';
import { ActionButton } from '@/components/actions';
import { Field, Notice, TextInput } from '@/components/ui';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible';

/** 案内の文ごと貼り付けられるように、URL の上限より長くする */
const MAX_INPUT = 4096;

export function PayPayTransfer({
  settlement,
  children,
}: {
  settlement: Settlement;
  /** 同じ行の右端に並べる、この送金への操作 */
  children?: ReactNode;
}) {
  const { messages, t, money, explain } = useI18n();
  const m = messages.paypay;
  const names = { from: settlement.from, to: settlement.to };
  const store = useWarikanStore();
  const url = payPayUrlFor(store.state, settlement);
  const [open, setOpen] = useState(false);
  const [handedOff, setHandedOff] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState<string>('');
  const inputId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const needsReview = store.state.payments.some((payment) => payment.needsReview);

  function close() {
    setOpen(false);
    setError('');
    trigger.current?.focus();
  }
  function edit() {
    setInput(url ?? '');
    setError('');
    setOpen(true);
  }
  function save(text: string) {
    const result = store.setPayPayReceiver(settlement.toId, text);
    if (result.ok) close();
    else setError(explain(result.error));
  }
  /** コピーしたリンクを1回で登録する。読み取れない端末では、入力欄に貼り付けてもらう */
  async function pasteAndSave() {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text.slice(0, MAX_INPUT));
      save(text);
    } catch {
      setError(m.pasteBlocked);
      field.current?.focus();
    }
  }
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="col-span-full min-w-0">
      <div className="flex flex-wrap items-center justify-end gap-1">
        {url && (
          <Button asChild variant="outline" className="gap-2 rounded-control">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              aria-label={t(m.openLabel, names)}
              onClick={(event) => {
                const ready = store.preparePayPayHandoff(settlement, url);
                if (!ready) event.preventDefault();
                setError(ready ? '' : m.openFailed);
                setHandedOff(ready);
              }}
            >
              {m.open} <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </Button>
        )}
        <Button
          ref={trigger}
          variant="ghost"
          size={url ? 'icon' : 'default'}
          className="gap-2 rounded-control"
          aria-label={t(url ? m.edit : m.register, names)}
          aria-expanded={open}
          aria-controls={`${inputId}-editor`}
          onClick={open ? close : edit}
          disabled={needsReview}
          title={needsReview ? m.blocked : undefined}
        >
          {url ? (
            <Pencil className="size-5" aria-hidden="true" />
          ) : (
            <>
              <Link2 className="size-4" aria-hidden="true" />
              {m.link}
            </>
          )}
        </Button>
        {children}
      </div>
      {url && !open && (
        <p
          role="status"
          className={
            handedOff
              ? 'mt-2 text-end text-sm font-semibold'
              : 'mt-2 text-end text-xs text-muted-foreground'
          }
        >
          {handedOff
            ? t(m.afterOpen, {
                amount: money(settlement.amount, 'JPY'),
                done: messages.result.markPaidShort,
              })
            : m.check}
        </p>
      )}
      {error && !open && (
        <div className="mt-2">
          <Notice alert>{error}</Notice>
        </div>
      )}
      <CollapsibleContent id={`${inputId}-editor`}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            save(input);
          }}
          className="mt-3 space-y-3 rounded-control border border-border bg-muted p-3"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              close();
            }
          }}
        >
          <p className="text-sm leading-6 wrap-anywhere">{t(m.forAll, { name: settlement.to })}</p>
          <p className="text-xs leading-5 text-muted-foreground">
            {m.howToBody}{' '}
            <a
              href={PAYPAY_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              {m.guide}
            </a>
          </p>
          <ActionButton
            icon={ClipboardPaste}
            variant="primary"
            className="w-full"
            onClick={() => void pasteAndSave()}
          >
            {m.paste}
          </ActionButton>
          <Field id={inputId} label={m.field}>
            <TextInput
              ref={field}
              id={inputId}
              value={input}
              onPaste={(event) => {
                // 貼り付けた文に PayPay のリンクがあれば、登録ボタンを押さなくてよい
                const text = event.clipboardData.getData('text');
                if (!findPayPayUrl(text).ok) return;
                event.preventDefault();
                save(text);
              }}
              onChange={(event) => setInput(event.target.value)}
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={MAX_INPUT}
              placeholder="https://…"
              aria-invalid={!!error}
              aria-describedby={error ? `${inputId}-error` : undefined}
            />
          </Field>
          {error && (
            <p id={`${inputId}-error`} role="alert" className="text-sm font-medium text-main">
              {error}
            </p>
          )}
          <div className="ms-auto flex w-fit flex-col items-stretch gap-2 sm:flex-row-reverse sm:items-center">
            <ActionButton type="submit" icon={Check} aria-label={m.save} disabled={!input.trim()}>
              {m.saveShort}
            </ActionButton>
            <ActionButton variant="ghost" aria-label={m.cancel} onClick={close}>
              {messages.common.cancel}
            </ActionButton>
            {url && (
              <ActionButton
                icon={Trash2}
                variant="ghost"
                aria-label={t(m.remove, names)}
                onClick={() => {
                  const result = store.setPayPayReceiver(settlement.toId, null);
                  if (result.ok) close();
                  else setError(explain(result.error));
                }}
              >
                {m.removeShort}
              </ActionButton>
            )}
          </div>
        </form>
      </CollapsibleContent>
    </Collapsible>
  );
}
