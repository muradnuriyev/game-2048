const path = require('path');

// Point ts-node to the Electron-specific tsconfig
process.env.TS_NODE_PROJECT = path.join(__dirname, '..', 'tsconfig.electron.json');

// Enable TypeScript support at runtime
require('ts-node/register');
// Support for TS path aliases
require('tsconfig-paths/register');

// Запускаем твой TS-энтрипоинт
// Launch Electron using the TypeScript main file
require('./main.ts');
