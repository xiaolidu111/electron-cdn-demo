interface AppInfo {
  appVersion: string;
  electronVersion: string;
  nodeVersion: string;
  chromeVersion: string;
  platform: string;
}

interface Window {
  electronAPI: {
    getAppVersion: () => string | undefined;
    platform: NodeJS.Platform;
    getAppInfo: () => Promise<AppInfo>;
    onFileOpened: (callback: (filePath: string) => void) => () => void;
  }
}

declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production';
  }
}