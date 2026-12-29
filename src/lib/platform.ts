import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Keyboard } from '@capacitor/keyboard';
import { InAppReview } from '@capacitor-community/in-app-review';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

/** Windows・Android・ブラウザから、アプリとしてインストールして開いているか */
export function isInstalledApp(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches;
}

/** 電波がないときも開けるようにする。iOS アプリは画面を同梱しているので使わない */
export function registerOfflineSupport(): void {
  if (isNativeApp() || process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator))
    return;
  navigator.serviceWorker.register('/sw.js').catch(() => {
    /* 使えないブラウザでは、通信があるときだけ開ける */
  });
}

/** Configure iOS status bar and keyboard behavior once on native startup. */
export async function initNativePlatform(): Promise<void> {
  if (!isNativeApp()) return;
  await Promise.allSettled([
    StatusBar.setStyle({ style: Style.Light }),
    StatusBar.setOverlaysWebView({ overlay: true }),
    Keyboard.setAccessoryBarVisible({ isVisible: true }),
  ]);
}

/** Light tactile feedback on native iOS; no-op on web. */
export async function triggerHaptic(kind: 'light' | 'success'): Promise<void> {
  if (!isNativeApp()) return;
  try {
    if (kind === 'success') {
      await Haptics.notification({ type: NotificationType.Success });
    } else {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
  } catch {
    /* Haptics are best-effort and may be unavailable in simulators. */
  }
}

/**
 * Mirror the latest valid serialized ledger into native iOS UserDefaults so OS WebView
 * storage eviction cannot silently wipe user data.
 */
export async function mirrorToNative(key: string, value: string): Promise<void> {
  if (!isNativeApp()) return;
  try {
    await Preferences.set({ key, value });
  } catch {
    /* Best-effort durability mirror; localStorage remains primary synchronous store. */
  }
}

/** Read mirrored ledger from native UserDefaults if localStorage was evicted by iOS. */
export async function readMirrorFromNative(key: string): Promise<string | null> {
  if (!isNativeApp()) return null;
  try {
    const { value } = await Preferences.get({ key });
    return value;
  } catch {
    return null;
  }
}

/** dismissed：利用者が共有画面を閉じた。代わりのコピーはしない。unavailable：共有画面を使えない */
export type ShareOutcome = 'shared' | 'dismissed' | 'unavailable';
type ShareText = { title: string; text: string };

/** iOS アプリの共有画面を開く。ブラウザでは unavailable */
export async function shareNativeText({ title, text }: ShareText): Promise<ShareOutcome> {
  if (!isNativeApp()) return 'unavailable';
  try {
    if (!(await Share.canShare()).value) return 'unavailable';
    await Share.share({ title, text, dialogTitle: title });
    return 'shared';
  } catch (error) {
    // プラグインは、閉じただけのときも「Share canceled」で失敗を返す
    return error instanceof Error && /cancel/i.test(error.message) ? 'dismissed' : 'unavailable';
  }
}

/** 端末の共有画面（LINE・メール・コピーなど）を、アプリでもブラウザでも開く */
export async function shareText(options: ShareText): Promise<ShareOutcome> {
  if (isNativeApp()) return shareNativeText(options);
  if (typeof navigator.share !== 'function') return 'unavailable';
  try {
    await navigator.share(options);
    return 'shared';
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError'
      ? 'dismissed'
      : 'unavailable';
  }
}

const REVIEW_KEY = 'warica-review-requested';

/** 同じ人に続けて頼まない間隔。年間の回数の上限は iOS が守る */
const REVIEW_INTERVAL = 30 * 24 * 60 * 60 * 1000;

/**
 * 結果を共有した後、すべての送金が済んだ後、次のイベントを始めた後に、iOS 標準の評価の案内を頼む。
 * 表示するかどうかは iOS が決める。
 */
export async function requestReview(): Promise<void> {
  if (!isNativeApp()) return;
  try {
    const { value } = await Preferences.get({ key: REVIEW_KEY });
    if (value && Date.now() - Date.parse(value) < REVIEW_INTERVAL) return;
    await Preferences.set({ key: REVIEW_KEY, value: new Date().toISOString() });
    await InAppReview.requestReview();
  } catch {
    /* 評価の案内は出なくても、共有の操作には影響しない。 */
  }
}

/**
 * Export a JSON backup file.
 * Uses native Filesystem + Share Sheet on iOS, and standard anchor download on Web.
 */
export async function exportJsonBackup(
  filename: string,
  content: string,
  labels: { title: string; share: string },
): Promise<boolean> {
  if (isNativeApp()) {
    try {
      const saved = await Filesystem.writeFile({
        path: filename,
        data: content,
        directory: Directory.Cache,
        encoding: Encoding.UTF8,
      });
      await Share.share({
        title: labels.title,
        url: saved.uri,
        dialogTitle: labels.share,
      });
      return true;
    } catch {
      return false;
    }
  }
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

/** App Store を開ける端末のブラウザか。iPad は Mac と名乗るので、タッチの有無で見分ける */
export function isAppleMobileBrowser(): boolean {
  const { userAgent, maxTouchPoints } = navigator;
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}
