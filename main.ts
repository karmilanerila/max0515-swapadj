import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input')) {
    writeFileSync('/output/' + file.slice(0, -2) + 'out', (readFileSync('/input/' + file) + '\n').replace(/([^\n])([^\n])/gu, '$2$1').replace(/\n\n$/, '\n'));
}
