import { mkdirSync, writeFileSync } from 'node:fs';

// The judged text: a Node 22 program (standard library only) that reads a
// JSON array of objects from stdin, keeps the first record for each id,
// sorts survivors by ascending numeric id, and writes the JSON array to
// stdout with every field preserved.
const solution = `const fs = require('node:fs');
const records = JSON.parse(fs.readFileSync(0, 'utf8'));

// Index the first record per id; later duplicates never replace it,
// and records are kept whole so every field survives.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Explicit comparison: exact for every safe-integer id, negatives included.
const byIdAscending = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const survivors = [...firstById.values()];
survivors.sort(byIdAscending);

process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', solution, 'utf8');
