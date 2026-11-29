import { mkdirSync, writeFileSync } from 'node:fs';
import { getDocs } from '../lib/docs.mjs';
const docs = getDocs().map(({ content, allHeadings, headings, anchorTitles, aliases, ...meta }) => ({ ...meta, text: content }));
mkdirSync('public', { recursive: true });
writeFileSync('public/docs-search.json', JSON.stringify(docs));
console.log(`Search index: ${docs.length} complete documents (no truncated bodies).`);
