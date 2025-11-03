import type { BrowserWindow as BrowserWindowType } from 'electron'
import electron from 'electron'
const { app, BrowserWindow } = electron
import * as path from 'path'

let win: BrowserWindowType | null = null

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

  if (!app.isPackaged) {
    win.loadURL('http://localhost:5173/')
  } else {
    // __dirname -> .../resources/app.asar/dist-electron/electron
    const prodIndex = path.join(__dirname, '..', '..', 'dist', 'index.html')
    win.loadFile(prodIndex)

    // временный дебаг: покажи ошибки загрузки/консоли
    win.webContents.on('did-fail-load', (_e, code, desc, url) => {
      console.error('[did-fail-load]', code, desc, url)
    })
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
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
