const path = require('path');

// ЯВНО укажем ts-node, какой tsconfig использовать
process.env.TS_NODE_PROJECT = path.join(__dirname, '..', 'tsconfig.electron.json');

// Регистрируем компилятор и резолвер путей
require('ts-node/register');
require('tsconfig-paths/register');

// Запускаем твой TS-энтрипоинт
require('./main.ts');
