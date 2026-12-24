const { app, BrowserWindow, ipcMain, net, shell } = require("electron");
const path = require("path");

const DIRECTORY_HOSTS = [
  "https://de1.api.radio-browser.info",
  "https://at1.api.radio-browser.info",
  "https://nl1.api.radio-browser.info"
];

ipcMain.handle("radio:search", async (_event, filters = {}) => {
  const allowed = ["countrycode", "name", "tag", "order", "reverse", "hidebroken", "limit"];
  const params = new URLSearchParams();
  for (const key of allowed) {
    const value = filters[key];
    if (value !== undefined && value !== null && String(value).length <= 120) {
      params.set(key, String(value));
    }
  }
  if (!params.has("hidebroken")) params.set("hidebroken", "true");
  if (!params.has("limit")) params.set("limit", "72");

  let lastError;
  for (const host of DIRECTORY_HOSTS) {
    try {
      const response = await net.fetch(host + "/json/stations/search?" + params.toString(), {
        headers: { "User-Agent": "VPN-RADIO/0.1 (Electron desktop app)", "Accept": "application/json" },
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) throw new Error("Directory HTTP " + response.status);
      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(lastError?.message || "All radio directory servers are unavailable");
});

ipcMain.handle("radio:open-nogoum", async () => shell.openExternal("https://www.nogoumfm.net/live-radio-stream"));
ipcMain.handle("radio:open-reciter", async (_event, name) => {
  const pages = { hazza: "https://qurangallery.com/listen/ar/radio/hazza-al-balushi", nasser: "https://qurangallery.com/listen/ar/radio/radio-nasser-alqatami" };
  if (!Object.prototype.hasOwnProperty.call(pages, name)) throw new Error("Unknown reciter page");
  return shell.openExternal(pages[name]);
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1180, height: 760, minWidth: 760, minHeight: 560,
    backgroundColor: "#0b1220",
    title: "VPN RADIO",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
