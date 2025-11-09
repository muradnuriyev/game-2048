// Electron main process script: creates and manages the app window
import type { BrowserWindow as BrowserWindowType } from 'electron'
import electron from 'electron'
const { app, BrowserWindow } = electron
import * as path from 'path'

let win: BrowserWindowType | null = null

// Create the main BrowserWindow and load the appropriate URL/file
function createWindow() {
  win = new BrowserWindow({
    width: 520,
    height: 720,
    resizable: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  // In development, load the Vite dev server
  if (!app.isPackaged) {
    win.loadURL('http://localhost:5173/')
  } else {
    // __dirname -> .../resources/app.asar/dist-electron/electron
    // Resolve the built index.html in the app bundle
    const prodIndex = path.join(__dirname, '..', '..', 'dist', 'index.html')
    win.loadFile(prodIndex)

    // временный дебаг: покажи ошибки загрузки/консоли
    // Log renderer failures to the main process console
    win.webContents.on('did-fail-load', (_e, code, desc, url) => {
      console.error('[did-fail-load]', code, desc, url)
    })
    // Forward renderer console messages to the main process console
    win.webContents.on('console-message', (_e, level, message, line, sourceId) => {
      console.log(`[console:${level}] ${message} (${sourceId}:${line})`)
    })
    // win.webContents.openDevTools({ mode: 'detach' }) // если нужно увидеть ошибки сразу
  }

  win.on('closed', () => (win = null))
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})
// Quit the app on Windows/Linux when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
