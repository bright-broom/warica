'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { ActionButton } from '@/components/actions';
import { Field, Notice, Panel, TextInput } from '@/components/ui';
import { routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import { secretFrom } from '@/lib/together/secret';

/** 受け取った参加リンクを貼り付けて開く。リンクがブラウザで開く iPhone アプリでも参加できる */
export function OpenLink() {
  const { messages, href } = useI18n();
  const m = messages.together;
  const router = useRouter();
  const [value, setValue] = useState('');
  const [invalid, setInvalid] = useState(false);
  function open(event: FormEvent) {
    event.preventDefault();
    const secret = secretFrom(value);
    setInvalid(!secret);
    if (secret) router.push(`${href(routes.join)}#${secret}`);
  }
  return (
    <Panel>
      <form className="space-y-3" onSubmit={open}>
        <div className="flex flex-wrap items-end justify-end gap-2">
          <div className="min-w-36 flex-1">
            <Field id="join-link" label={m.linkField}>
              <TextInput
                id="join-link"
                value={value}
                dir="ltr"
                autoComplete="off"
                onChange={(event) => {
                  setValue(event.target.value);
                  setInvalid(false);
                }}
              />
            </Field>
          </div>
          <ActionButton type="submit" icon={ArrowRight} trailingIcon disabled={!value.trim()}>
            {m.openLink}
          </ActionButton>
        </div>
        {invalid && <Notice alert>{messages.errors.linkUnreadable}</Notice>}
      </form>
    </Panel>
  );
}
