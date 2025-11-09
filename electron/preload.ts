import { contextBridge } from "electron"
// Expose a minimal, safe API on window for the renderer
contextBridge.exposeInMainWorld("env", { appName: "2048" })
