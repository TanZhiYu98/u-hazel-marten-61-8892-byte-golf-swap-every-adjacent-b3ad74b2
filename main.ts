import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const file of readdirSync(process.env.MAKEFUN_INPUT_DIR))
  writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + file.slice(0, -2) + 'out', readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
