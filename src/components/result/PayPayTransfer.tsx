'use client';
import { useI18n } from '@/i18n/context';
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Check, ExternalLink, Link2, Pencil, Trash2 } from 'lucide-react';
import { useWarikanStore } from '@/state/warikan-store';
import { PAYPAY_GUIDE_URL, settlementKey } from '@/lib/domain/paypay';
import type { Settlement } from '@/lib/domain/types';
import { ActionButton } from '@/components/actions';
import { Field, Help, Notice, TextInput } from '@/components/ui';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible';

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
  const link = store.state.paypayLinks?.find(
    (item) => settlementKey(item) === settlementKey(settlement),
  );
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState<string>('');
  const inputId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const needsReview = store.state.payments.some((payment) => payment.needsReview);

  function close() {
    setOpen(false);
    setError('');
    trigger.current?.focus();
  }
  function edit() {
    setInput(link?.url ?? '');
    setError('');
    setOpen(true);
  }
  function save(event: FormEvent) {
    event.preventDefault();
    const result = store.savePayPayLink(settlement, input);
    if (result.ok) close();
    else setError(explain(result.error));
  }
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="col-span-full min-w-0">
      <div className="flex flex-wrap items-center justify-end gap-1">
        {link && (
          <Button asChild variant="outline" className="gap-2 rounded-control">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              aria-label={t(m.openLabel, names)}
              onClick={(event) => {
                if (!store.preparePayPayHandoff(settlement, link.url)) {
                  event.preventDefault();
                  setError(m.openFailed);
                }
              }}
            >
              {m.open} <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </Button>
        )}
        <Button
          ref={trigger}
          variant="ghost"
          size={link ? 'icon' : 'default'}
          className="gap-2 rounded-control"
          aria-label={t(link ? m.edit : m.register, names)}
          aria-expanded={open}
          aria-controls={`${inputId}-editor`}
          onClick={open ? close : edit}
          disabled={needsReview}
          title={needsReview ? m.blocked : undefined}
        >
          {link ? (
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
      {link && !open && <p className="mt-2 text-end text-xs text-muted-foreground">{m.check}</p>}
      {error && !open && (
        <div className="mt-2">
          <Notice alert>{error}</Notice>
        </div>
      )}
      <CollapsibleContent id={`${inputId}-editor`}>
        <form
          onSubmit={save}
          className="mt-3 space-y-3 rounded-control border border-border bg-muted p-3"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              close();
            }
          }}
        >
          <p className="text-sm leading-6 wrap-anywhere">
            {t(m.madeBy, { name: settlement.to, amount: money(settlement.amount, 'JPY') })}
          </p>
          <Field id={inputId} label={m.field}>
            <TextInput
              id={inputId}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={2048}
              placeholder="https://…"
              autoFocus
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
            <ActionButton
              type="submit"
              icon={Check}
              variant="primary"
              aria-label={m.save}
              disabled={!input.trim()}
            >
              {m.saveShort}
            </ActionButton>
            <ActionButton variant="ghost" aria-label={m.cancel} onClick={close}>
              {messages.common.cancel}
            </ActionButton>
            {link && (
              <ActionButton
                icon={Trash2}
                variant="ghost"
                aria-label={t(m.remove, names)}
                onClick={() => {
                  const result = store.removePayPayLink(settlement);
                  if (result.ok) close();
                  else setError(explain(result.error));
                }}
              >
                {m.removeShort}
              </ActionButton>
            )}
          </div>
          <Help label={m.howTo}>
            {m.howToBody}
            <a
              href={PAYPAY_GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ms-1 underline underline-offset-4"
            >
              {m.guide}
            </a>
          </Help>
        </form>
      </CollapsibleContent>
    </Collapsible>
  );
}
