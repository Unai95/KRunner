const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('kotlinRunner', {
  loadExercises: () => ipcRenderer.invoke('storage:load'),
  saveExercises: (payload) => ipcRenderer.invoke('storage:save', payload),
  runtimes: (apiUrl) => ipcRenderer.invoke('piston:runtimes', apiUrl),
  execute: (payload) => ipcRenderer.invoke('piston:execute', payload),
  executeLocal: (payload) => ipcRenderer.invoke('local:execute', payload),
});
