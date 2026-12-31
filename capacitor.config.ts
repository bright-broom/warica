import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: 'WARICA',
  webDir: 'out',
  ios: {
    contentInset: 'never',
    // 起動画面から最初の表示までの間も、柚子色のまま続ける
    backgroundColor: '#FFCE2E',
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#FFFFFE',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
