import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: 'WARICA',
  webDir: 'out',
  ios: {
    contentInset: 'never',
    backgroundColor: '#FFFDF6',
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#FFFDF6',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
