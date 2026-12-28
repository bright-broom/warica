import { useEffect, useState, type RefObject } from 'react';
import { splitLocale, type Locale } from '@/i18n/locales';
import { openInLanguage, preferredLocale, savedLocale } from '@/i18n/preference';
import {
  initNativePlatform,
  isInstalledApp,
  isNativeApp,
  registerOfflineSupport,
} from '@/lib/platform';

/** 起動時の準備をして、切り替えを勧める言語があれば返す */
export function useStartup(locale: Locale, pathname: string): Locale | null {
  useEffect(() => {
    void initNativePlatform();
  }, []);
  useEffect(() => registerOfflineSupport(), []);
  const [suggested, setSuggested] = useState<Locale | null>(null);
  useEffect(() => {
    const preferred = preferredLocale();
    if (preferred === locale) return;
    // アプリは端末の言語で始める。Web は URL の言語を優先し、切り替えの案内だけを出す
    if (isNativeApp() || isInstalledApp()) {
      // その言語の URL を開いても別の言語が出たときは、開き直しを繰り返さない
      if (splitLocale(window.location.pathname).locale !== preferred)
        openInLanguage(preferred, pathname, false);
    } else if (!savedLocale()) setSuggested(preferred);
    // 起動したときに一度だけ確かめる
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return suggested;
}

/** 入力中の欄を、キーボードに隠れないようにする */
export function useVisibleField(mainRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    // キーボードが出て本文が縮んだとき、入力中の欄をキーボードより上に出す。
    // iOS では window の resize が本文の高さより先に届くため、本文そのものの大きさを見る
    const main = mainRef.current;
    if (!main) return;
    let height = main.clientHeight;
    const observer = new ResizeObserver(() => {
      const shrunk = main.clientHeight < height;
      height = main.clientHeight;
      const field = document.activeElement;
      if (shrunk && field?.matches('input, textarea, select') && main.contains(field))
        field.scrollIntoView({ block: 'nearest' });
    });
    observer.observe(main);
    return () => observer.disconnect();
  }, [mainRef]);
}

/** 保存できていない入力があるとき、ページを離れる前に確かめる */
export function useLeaveWarning(unsaved: boolean) {
  useEffect(() => {
    if (!unsaved) return;
    const protect = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', protect);
    return () => window.removeEventListener('beforeunload', protect);
  }, [unsaved]);
}
