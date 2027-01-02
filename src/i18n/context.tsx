'use client';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { bundledMessages } from './bundled';
import { createI18n, type I18n } from './create';
import type { Locale } from './locales';
import type { Messages } from './types';

const I18nContext = createContext<I18n | null>(null);
export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  /** iOS アプリでは渡さず、言語のファイルから読む（bundled.ts） */
  messages?: Messages;
  children: ReactNode;
}) {
  const value = useMemo(
    () => createI18n(locale, messages ?? bundledMessages(locale)),
    [locale, messages],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error('I18nProvider is required');
  return value;
}
