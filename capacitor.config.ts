import type { CapacitorConfig } from '@capacitor/cli';
import { palette } from './src/design/theme';
import { site } from './src/config/site';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: site.name,
  webDir: 'out',
  ios: {
    contentInset: 'never',
    // 起動画面から最初の表示までの間も、柚子色のまま続ける
    backgroundColor: palette.accent,
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
