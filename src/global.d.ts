// src/global.d.ts (опционально)
export {}

declare global {
  interface Window {
    env?: { appName: string }
  }
}
