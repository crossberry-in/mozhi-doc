import { mkdirSync, writeFileSync } from 'node:fs';
import { getDocs } from '../lib/docs.mjs';
import { completeMarkdown, markdownDocument, markdownMetadata } from '../lib/markdown-export.mjs';

const pages = getDocs();
const search = pages.map(({ content, allHeadings, headings, anchorTitles, aliases, ...meta }) => ({ ...meta, text: content }));
mkdirSync('public/markdown', { recursive: true });
writeFileSync('public/docs-search.json', JSON.stringify(search));
for (const doc of pages) writeFileSync(`public/markdown/${doc.slug}.md`, markdownDocument(doc));
writeFileSync('public/markdown/index.json', JSON.stringify({ total: pages.length, documents: pages.map(markdownMetadata) }, null, 2) + '\n');
writeFileSync('public/mozhi-complete-docs.md', completeMarkdown(pages));
console.log(`Generated full search index, ${pages.length} individual Markdown files, and mozhi-complete-docs.md (no truncated bodies).`);
