import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: 'WARICA',
  webDir: 'out',
  ios: {
    contentInset: 'never',
    backgroundColor: '#F8F6FB',
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#F8F6FB',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
