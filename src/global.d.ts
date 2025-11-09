// src/global.d.ts (опционально)
// Global TypeScript declarations available across the app
export {}

declare global {
  interface Window {
    env?: { appName: string }
  }
}
