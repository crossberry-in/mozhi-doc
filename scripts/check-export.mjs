import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getDocs } from '../lib/docs.mjs';
import { completeMarkdown, markdownDocument, markdownMetadata } from '../lib/markdown-export.mjs';

const docs = getDocs();
const pages = new Map();
const unescape = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'");
for (const href of new Set(['/', '/docs/', '/docs/introduction/', ...docs.map(d => d.href)])) {
  const file = path.join('out', href, 'index.html');
  assert.ok(fs.existsSync(file), `Missing exported page: ${href}`);
  const html = fs.readFileSync(file, 'utf8');
  const ids = [...html.matchAll(/<[^>]+\bid="([^"]*)"/g)].map(m => unescape(m[1]));
  assert.equal(new Set(ids).size, ids.length, `Duplicate HTML ID: ${href}`);
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map(m => unescape(m[1]));
  pages.set(href, { ids: new Set(ids), links });
}
let checked = 0;
for (const [href, page] of pages) {
  for (const link of page.links) {
    const target = new URL(link, `https://docs.example${href}`);
    if (target.origin !== 'https://docs.example') continue;
    if (pages.has(target.pathname)) {
      if (target.hash) assert.ok(pages.get(target.pathname).ids.has(decodeURIComponent(target.hash.slice(1))), `${href}: missing anchor ${link}`);
    } else {
      const source = path.join('public', decodeURIComponent(target.pathname));
      const exported = path.join('out', decodeURIComponent(target.pathname));
      assert.ok(fs.existsSync(source) && fs.statSync(source).isFile(), `${href}: missing source or download ${link}`);
      assert.ok(fs.existsSync(exported), `${href}: missing exported download ${link}`);
    }
    checked++;
  }
}
const index = JSON.parse(fs.readFileSync('out/docs-search.json', 'utf8'));
assert.equal(index.length, docs.length);
for (const doc of docs) assert.equal(index.find(d => d.slug === doc.slug)?.text, doc.content, `Incomplete search content: ${doc.slug}`);
assert.equal(fs.readFileSync('out/mozhi-complete-docs.md', 'utf8'), completeMarkdown(docs));
const downloads = JSON.parse(fs.readFileSync('out/markdown/index.json', 'utf8'));
assert.equal(downloads.total, docs.length);
assert.deepEqual(downloads.documents, docs.map(markdownMetadata));
for (const doc of docs) assert.equal(fs.readFileSync(`out/markdown/${doc.slug}.md`, 'utf8'), markdownDocument(doc));
assert.ok(!fs.existsSync('out/.repo-backup'));
console.log(`Export verified: ${pages.size} page routes, ${checked} internal links and source downloads, complete search index and Markdown exports.`);
