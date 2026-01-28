import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'se.embedl.svampid',
  appName: 'SvampIDOffline',
  webDir: 'dist',
  // No server URL - app runs fully offline from local WebView
  android: {
    // Allow file input for image selection
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: true, // Disable in production
  },
  plugins: {
    // No plugins requiring network access
  },
};

export default config;
