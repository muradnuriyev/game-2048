import { contextBridge } from "electron"
contextBridge.exposeInMainWorld("env", { appName: "2048" })
