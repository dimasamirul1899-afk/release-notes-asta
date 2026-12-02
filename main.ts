import { mkdirSync, writeFileSync } from 'node:fs';

const entry = 'Fixed: Grocery list now unlocks on arrival home, preserving the element of surprise at the store.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
console.log(entry.length);
