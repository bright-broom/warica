import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Keyboard } from '@capacitor/keyboard';
import { InAppReview } from '@capacitor-community/in-app-review';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';
import { STORAGE_KEY } from './persistence/storage';

const NATIVE_MIRROR_KEY = STORAGE_KEY;

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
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
export async function mirrorStateToNative(serialized: string): Promise<void> {
  if (!isNativeApp()) return;
  try {
    await Preferences.set({ key: NATIVE_MIRROR_KEY, value: serialized });
  } catch {
    /* Best-effort durability mirror; localStorage remains primary synchronous store. */
  }
}

/** Read mirrored ledger from native UserDefaults if localStorage was evicted by iOS. */
export async function readMirroredStateFromNative(): Promise<string | null> {
  if (!isNativeApp()) return null;
  try {
    const { value } = await Preferences.get({ key: NATIVE_MIRROR_KEY });
    return value;
  } catch {
    return null;
  }
}

/** Present the native iOS Share Sheet when available. Returns true if handled natively. */
export async function shareNativeText(options: { title: string; text: string }): Promise<boolean> {
  if (!isNativeApp()) return false;
  try {
    const { value: canShare } = await Share.canShare();
    if (!canShare) return false;
    await Share.share({
      title: options.title,
      text: options.text,
      dialogTitle: options.title,
    });
    return true;
  } catch {
    return false;
  }
}

const REVIEW_KEY = 'warica-review-requested';

/**
 * 共有を終えた後に、iOS 標準の評価の案内を一度だけ頼む。表示するかどうかは iOS が決める。
 */
export async function requestReviewOnce(): Promise<void> {
  if (!isNativeApp()) return;
  try {
    const { value } = await Preferences.get({ key: REVIEW_KEY });
    if (value) return;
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
export async function exportJsonBackup(filename: string, content: string): Promise<boolean> {
  if (isNativeApp()) {
    try {
      const saved = await Filesystem.writeFile({
        path: filename,
        data: content,
        directory: Directory.Cache,
        encoding: Encoding.UTF8,
      });
      await Share.share({
        title: 'WARICA バックアップ',
        url: saved.uri,
        dialogTitle: 'バックアップを保存・共有',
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
