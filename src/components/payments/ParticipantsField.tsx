'use client';
import { Check } from 'lucide-react';
import { ActionButton } from '@/components/actions';
import { Avatar } from '@/components/ui';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLegend, FieldSet } from '@/components/ui/field';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/i18n/context';
import type { Member } from '@/lib/domain/types';
import type { PaymentForm } from '@/lib/payment-form';

/** 割る人。メンバーから外れた人が残っているときは、確かめてもらう */
export function ParticipantsField({
  members,
  form: { participantIds, selected, participantsMissing },
  onChange,
  onConfirm,
}: {
  members: readonly Member[];
  form: PaymentForm;
  onChange: (ids: readonly string[]) => void;
  onConfirm: () => void;
}) {
  const { messages } = useI18n();
  const m = messages.payments;
  const allSelected = selected.length === members.length;
  return (
    <FieldSet className="block min-w-0 gap-0">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <FieldLegend className="sr-only">{m.participants}</FieldLegend>
        <ActionButton
          className="ms-auto h-11 px-3 t-sm"
          variant="ghost"
          onClick={() => onChange(allSelected ? [] : members.map(({ id }) => id))}
        >
          {allSelected ? m.clearAll : m.selectAll}
        </ActionButton>
      </div>
      <div className="grid gap-1.5 @sm:grid-cols-2">
        {members.map((member, index) => (
          <Label
            key={member.id}
            htmlFor={`participant-${member.id}`}
            className="relative flex min-h-control max-w-full cursor-pointer flex-row-reverse items-center gap-3 s-pick ps-2.5 pe-0 t-label has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-main"
          >
            <Checkbox
              id={`participant-${member.id}`}
              className="relative size-control s-pick-box after:absolute after:inset-3.5 [&_[data-slot=checkbox-indicator]]:relative [&_[data-slot=checkbox-indicator]]:z-10 [&_svg]:size-3.5"
              checked={participantIds.includes(member.id)}
              onCheckedChange={(checked) =>
                onChange(
                  checked === true
                    ? [...participantIds, member.id]
                    : participantIds.filter((id) => id !== member.id),
                )
              }
            />
            <span className="min-w-0 flex-1 wrap-anywhere">{member.name}</span>
            <Avatar name={member.name} index={index} size="sm" />
          </Label>
        ))}
      </div>
      {participantsMissing && (
        <div className="mt-2 flex justify-end">
          <ActionButton
            icon={Check}
            variant="primary"
            disabled={!selected.length}
            onClick={onConfirm}
          >
            {m.confirmParticipants}
          </ActionButton>
        </div>
      )}
    </FieldSet>
  );
}
