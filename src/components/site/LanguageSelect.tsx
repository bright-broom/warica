'use client';
import { usePathname } from 'next/navigation';
import { Field, SelectInput } from '@/components/ui';
import { NativeSelectOption } from '@/components/ui/native-select';
import { useI18n } from '@/i18n/context';
import { locales } from '@/i18n/locales';
import { openInLanguage } from '@/i18n/preference';

export function LanguageSelect() {
  const { messages, locale } = useI18n();
  const path = usePathname();
  return (
    <div className="ms-auto max-w-56 sm:ms-0">
      <Field id="language" label={messages.common.language}>
        <SelectInput
          id="language"
          value={locale}
          onChange={(event) => {
            // 入力欄の文字ではなく、一覧にある値を URL に使う
            const next = locales.find(({ code }) => code === event.target.value);
            if (next) openInLanguage(next.code, path);
          }}
        >
          {locales.map(({ code, name }) => (
            <NativeSelectOption key={code} value={code} lang={code}>
              {name}
            </NativeSelectOption>
          ))}
        </SelectInput>
      </Field>
    </div>
  );
}
