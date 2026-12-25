import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync(process.env.MAKEFUN_INPUT_DIR)) writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + file.slice(0, -3) + '.out', Array.from(readFileSync(process.env.MAKEFUN_INPUT_DIR + '/' + file, 'utf8').replace(/([^\n])$/, '$1\n')).reverse().join('').split('\n').reverse().join('\n'));
