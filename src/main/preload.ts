import { contextBridge, ipcRenderer } from 'electron';

interface AppInfo {
  appVersion: string;
  electronVersion: string;
  nodeVersion: string;
  chromeVersion: string;
  platform: string;
}

contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => process.env.npm_package_version,
  platform: process.platform,
  getAppInfo: (): Promise<AppInfo> => ipcRenderer.invoke('get-app-info'),
  onFileOpened: (callback: (filePath: string) => void) => {
    ipcRenderer.on('file-opened', (_event, filePath) => {
      callback(filePath);
    });
    
    return () => {
      ipcRenderer.removeAllListeners('file-opened');
    };
  }
});
