import { Avatar, Field, SelectInput } from '@/components/ui';
import { NativeSelectOption } from '@/components/ui/native-select';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useI18n } from '@/i18n/context';
import type { Member } from '@/lib/domain/types';

/** 並べて出す人数。これより多いと入力欄が下がりすぎるので、一覧から選ぶ */
const MAX_CHIPS = 8;

/** 支払った人。1回押すだけで替えられるように、名前を並べる */
export function PayerField({
  members,
  value,
  onChange,
}: {
  members: readonly Member[];
  /** 選び直してもらうときは空 */
  value: string;
  onChange: (id: string) => void;
}) {
  const { messages } = useI18n();
  const m = messages.payments;
  if (members.length > MAX_CHIPS)
    return (
      <Field id="payer" label={m.payer}>
        <SelectInput
          id="payer"
          className="text-lg font-semibold"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {!value && (
            <NativeSelectOption value="" disabled>
              {m.choosePayer}
            </NativeSelectOption>
          )}
          {members.map((member) => (
            <NativeSelectOption key={member.id} value={member.id}>
              {member.name}
            </NativeSelectOption>
          ))}
        </SelectInput>
      </Field>
    );
  return (
    <div className="space-y-2">
      <p aria-hidden="true" className="text-sm font-semibold">
        {m.payer}
      </p>
      <ToggleGroup
        type="single"
        spacing={1}
        aria-label={m.payer}
        className="flex w-full flex-wrap justify-end gap-1.5 sm:justify-start"
        value={value}
        onValueChange={(next) => {
          if (next) onChange(next);
        }}
      >
        {members.map((member, index) => (
          <ToggleGroupItem
            key={member.id}
            value={member.id}
            data-payer
            aria-label={member.name}
            className="h-control max-w-full min-w-0 gap-1.5 rounded-control ps-1.5 pe-3 text-sm font-semibold"
          >
            <Avatar name={member.name} index={index} size="sm" />
            <span className="truncate">{member.name}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
