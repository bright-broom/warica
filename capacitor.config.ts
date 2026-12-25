import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.warica.ios',
  appName: 'WARICA',
  webDir: 'out',
  ios: {
    contentInset: 'never',
    backgroundColor: '#FFF7DE',
    preferredContentMode: 'mobile',
    allowsLinkPreview: false,
    limitsNavigationsToAppBoundDomains: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'LIGHT',
      backgroundColor: '#FFF7DE',
    },
    Keyboard: {
      resizeOnFullScreen: true,
    },
  },
};

export default config;
