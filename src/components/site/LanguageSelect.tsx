'use client';
import { usePathname } from 'next/navigation';
import { SelectInput } from '@/components/ui';
import { Label } from '@/components/ui/label';
import { NativeSelectOption } from '@/components/ui/native-select';
import { useI18n } from '@/i18n/context';
import { locales } from '@/i18n/locales';
import { openInLanguage } from '@/i18n/preference';

export function LanguageSelect() {
  const { messages, locale } = useI18n();
  const path = usePathname();
  return (
    <div className="flex min-w-32 flex-1 items-center gap-2 sm:max-w-64">
      <Label htmlFor="language" className="shrink-0 text-xs font-semibold">
        {messages.common.language}
      </Label>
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
    </div>
  );
}
