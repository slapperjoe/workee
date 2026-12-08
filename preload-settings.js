const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  toggle: (key) => ipcRenderer.send('settings-toggle', key),
  zoom: (p) => ipcRenderer.send('settings-zoom', p),
  keepalive: (p) => ipcRenderer.send('settings-keepalive', p),
  action: (name) => ipcRenderer.send('settings-action', name),
  onState: (cb) => ipcRenderer.on('settings-state', (_e, d) => cb(d)),
});
