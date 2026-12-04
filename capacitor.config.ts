import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: 'WARICA',
  webDir: 'out',
  ios: {
    contentInset: 'never',
    backgroundColor: '#F4F8F7',
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#F4F8F7',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
