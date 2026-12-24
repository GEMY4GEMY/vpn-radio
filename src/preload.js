const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("radioApp", Object.freeze({
  platform: process.platform,
  version: "0.1.0",
  searchStations: (filters) => ipcRenderer.invoke("radio:search", filters),
  openNogoumOfficial: () => ipcRenderer.invoke("radio:open-nogoum"),
  openReciterPage: (name) => ipcRenderer.invoke("radio:open-reciter", name)
}));
