'use client';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { NativeSelectOption } from '@/components/ui/native-select';
import { currencies, currencyNames, isCurrency } from '@/lib/domain/currency';
import { useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, House, Pencil, Plane, Plus, Utensils, X } from 'lucide-react';
import { ChoiceChips } from '@/components/ChoiceChips';
import { ActionButton, ActionLink, IconAction } from '@/components/actions';
import {
  NextStep,
  Avatar,
  Badge,
  Field,
  Notice,
  PageHeader,
  Panel,
  SectionHeader,
  SelectInput,
  TextInput,
} from '@/components/ui';
import { JoinPayments } from '@/components/payments/JoinPayments';
import { TogetherPanel } from '@/components/together/TogetherPanel';
import { Label } from '@/components/ui/label';
import { navigation, routes } from '@/config/navigation';
import { hasJoined, joinablePayments } from '@/lib/domain/late-member';
import { isSharedStorageError, useWarikanStore } from '@/state/warikan-store';
import type { Result } from '@/lib/domain/types';

/** IME の変換確定の Enter で送信しない */
const composing = (e: React.KeyboardEvent) => e.nativeEvent.isComposing || e.keyCode === 229;

export default function MembersPage() {
  const i18n = useI18n();
  const { t, href, explain, locale } = i18n;
  const m = i18n.messages.members;
  const {
    state,
    currency,
    setCurrency,
    setEventName,
    addMember,
    editMember,
    removeMember,
    getCurrentState,
  } = useWarikanStore();
  const eventChoices = [
    { label: m.trip, short: m.tripShort, icon: Plane },
    { label: m.meal, short: m.mealShort, icon: Utensils },
    { label: m.party, short: m.partyShort, icon: House },
  ];
  const nameOfCurrency = useMemo(() => currencyNames(locale), [locale]);
  const currencyLocked = !!state.payments.length || !!state.room;
  const [name, setName] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState<Problem | null>(null);
  const [joining, setJoining] = useState<string | null>(null);
  const canJoin = (id: string) =>
    !hasJoined(state.payments, id) && !!joinablePayments(state.payments, id).length;
  const payments = navigation(state, i18n.messages.steps).find(
    (step) => step.href === routes.payments,
  )!;
  // 保存容量の超過などは画面上部の共通の案内に出るので、ここでは重ねて出さない
  const show = (result: Result<void>) =>
    setError(result.ok || isSharedStorageError(result.error) ? null : result.error);

  function add(event: FormEvent) {
    event.preventDefault();
    const result = addMember(name);
    show(result);
    if (result.ok) {
      setName('');
      // 記録を始めた後に増えた人は、続けて、含める支払いを選べるようにする。
      // キーボードが欄を隠さないよう、そのときは入力欄から離れる
      const added = getCurrentState().members.at(-1)!.id;
      if (joinablePayments(state.payments, added).length) {
        setJoining(added);
        nameRef.current?.blur();
      } else nameRef.current?.focus();
    }
  }
  function saveEdit() {
    if (!editId) return;
    const result = editMember(editId, editName);
    show(result);
    if (result.ok) setEditId(null);
  }
  return (
    <>
      <PageHeader title={m.title} />
      <Panel>
        <Field id="event-name" label={m.eventName}>
          <TextInput
            id="event-name"
            className="text-lg font-semibold"
            value={state.eventName}
            onChange={(e) => show(setEventName(e.target.value))}
            placeholder={m.eventPlaceholder}
            maxLength={50}
            autoComplete="off"
          />
        </Field>
        <div className="mt-2">
          <ChoiceChips
            label={m.suggestions}
            hint={m.pick}
            value={state.eventName}
            onValueChange={(value) => show(setEventName(value))}
            choices={eventChoices}
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 sm:block">
          <Label htmlFor="currency" className="shrink-0 text-sm font-semibold sm:mb-2">
            {m.currency}
          </Label>
          <div className="min-w-0 flex-1">
            <SelectInput
              id="currency"
              value={currency}
              disabled={currencyLocked}
              aria-describedby={currencyLocked ? 'currency-hint' : undefined}
              onChange={(e) => {
                if (isCurrency(e.target.value)) show(setCurrency(e.target.value));
              }}
            >
              {currencies.map((code) => (
                <NativeSelectOption key={code} value={code}>
                  {`${code} — ${nameOfCurrency(code)}`}
                </NativeSelectOption>
              ))}
            </SelectInput>
          </div>
        </div>
        {currencyLocked && (
          <p id="currency-hint" className="mt-1 text-xs text-muted-foreground">
            {state.payments.length ? m.currencyLocked : i18n.messages.together.currencyLocked}
          </p>
        )}
      </Panel>
      <Panel>
        <SectionHeader title={m.title}>
          <Badge>{t(i18n.messages.common.people, { count: state.members.length })}</Badge>
        </SectionHeader>
        <form className="flex items-end gap-2" onSubmit={add}>
          <div className="min-w-0 flex-1">
            <Field id="member-name" label={m.name}>
              <TextInput
                id="member-name"
                ref={nameRef}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(null);
                }}
                placeholder={m.namePlaceholder}
                maxLength={20}
                autoComplete="off"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && composing(e)) e.preventDefault();
                }}
              />
            </Field>
          </div>
          <ActionButton type="submit" icon={Plus} disabled={!name.trim()}>
            {m.add}
          </ActionButton>
        </form>
        {error && (
          <div className="mt-3">
            <Notice alert>{explain(error)}</Notice>
          </div>
        )}
        {state.members.length ? (
          <ul data-testid="member-list" className="mt-2 divide-y divide-border">
            {state.members.map((member, index) => (
              <li key={member.id} className="min-w-0 py-1">
                <div className="flex min-h-10 min-w-0 items-center gap-2">
                  {editId === member.id ? (
                    <div className="flex min-w-0 flex-1 items-center gap-1">
                      <Label htmlFor="edit-member" className="sr-only">
                        {m.newName}
                      </Label>
                      <TextInput
                        id="edit-member"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        maxLength={20}
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !composing(e)) {
                            e.preventDefault();
                            saveEdit();
                          }
                          if (e.key === 'Escape') setEditId(null);
                        }}
                      />
                      <IconAction
                        label={m.saveName}
                        icon={Check}
                        variant="primary"
                        onClick={saveEdit}
                      />
                      <IconAction label={m.cancelEdit} icon={X} onClick={() => setEditId(null)} />
                    </div>
                  ) : (
                    <>
                      <Avatar name={member.name} index={index} />
                      <span className="ms-1 min-w-0 flex-1 font-semibold wrap-anywhere">
                        {member.name}
                      </span>
                      <IconAction
                        icon={Pencil}
                        label={t(m.editName, { name: member.name })}
                        onClick={() => {
                          setEditId(member.id);
                          setEditName(member.name);
                          setError(null);
                        }}
                      />
                      <IconAction
                        icon={X}
                        label={t(m.remove, { name: member.name })}
                        onClick={() => show(removeMember(member.id))}
                      />
                    </>
                  )}
                </div>
                {canJoin(member.id) && (
                  <JoinPayments
                    member={member}
                    open={joining === member.id}
                    onOpenChange={(open) => setJoining(open ? member.id : null)}
                  />
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-muted-foreground">{m.empty}</p>
        )}
      </Panel>
      <TogetherPanel />
      {!payments.ready && (
        <p className="px-1 text-end text-sm text-muted-foreground" role="status">
          {payments.blockedReason}
        </p>
      )}
      <NextStep>
        {payments.ready ? (
          <ActionLink href={href(routes.payments)} icon={ArrowRight} trailingIcon variant="primary">
            {i18n.messages.steps.addPayments}
          </ActionLink>
        ) : (
          <ActionButton icon={ArrowRight} trailingIcon variant="primary" disabled>
            {i18n.messages.steps.addPayments}
          </ActionButton>
        )}
      </NextStep>
    </>
  );
}
