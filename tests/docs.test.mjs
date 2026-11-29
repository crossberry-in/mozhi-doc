import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { getDocs, getDoc, getNavigation, getHeadings, headingId, sections } from '../lib/docs.mjs';
import { searchDocs } from '../lib/search.mjs';
import { completeMarkdown, markdownDocument, markdownMetadata, markdownPath, completeMarkdownPath, markdownIndexPath } from '../lib/markdown-export.mjs';

const docs = getDocs();
const manifest = JSON.parse(fs.readFileSync('public/reference/migration-manifest.json', 'utf8'));

test('all current and imported documentation has complete, ordered metadata', () => {
  assert.equal(docs.length, 168);
  assert.equal(docs.filter(doc => doc.imported).length, 158);
  assert.equal(docs[0].slug, 'introduction');
  assert.equal(docs[0].href, '/');
  assert.equal(new Set(docs.map(d => d.slug)).size, docs.length);
  assert.equal(new Set(docs.map(d => d.order)).size, docs.length);
  for (const doc of docs) {
    assert.ok(doc.title && doc.description && doc.icon && doc.content.trim(), doc.slug);
    assert.ok(sections.includes(doc.section), doc.slug);
    if (!doc.imported) assert.ok(doc.headings.length > 0, doc.slug);
    assert.equal(new Set(doc.allHeadings.map(h => h.id)).size, doc.allHeadings.length, doc.slug);
    if (doc.imported) assert.ok(['historical', 'native-3.11'].includes(doc.scope));
  }
});

test('headings ignore fenced code and use unique IDs for repeated sections', () => {
  assert.equal(headingId('Variables & `values`'), 'variables-values');
  const headings = getHeadings('## Setup\n\n```mz\n## Not a heading\n```\n\n## Setup\n');
  assert.deepEqual(headings.map(h => h.id), ['setup', 'setup-1']);
});

test('all internal prose links and images resolve to docs or saved assets', () => {
  const hrefs = new Set(['/', '/docs/', ...docs.map(d => d.href), completeMarkdownPath, markdownIndexPath, ...docs.map(d => markdownPath(d.slug))]);
  for (const doc of docs) {
    const tree = unified().use(remarkParse).parse(doc.content);
    function visit(node) {
      const url = node.url;
      if (url?.startsWith('/') && !url.startsWith('//')) {
        const pathname = decodeURIComponent(url.split(/[?#]/)[0]);
        assert.ok(hrefs.has(pathname) || (pathname.startsWith('/reference/') && fs.existsSync(`public${pathname}`)), `${doc.slug}: unknown link ${url}`);
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  }
});

test('every original Markdown and HTML document has an imported page', () => {
  const originals = manifest.files.filter(f => /\.(md|html)$/.test(f.path));
  assert.equal(originals.length, 158);
  assert.equal(manifest.documents.length, originals.length);
  for (const source of originals) {
    const entry = manifest.documents.find(d => d.source === source.path);
    assert.ok(entry, source.path);
    const doc = docs.find(d => d.slug === entry.slug);
    assert.ok(doc, entry.slug);
    assert.equal(doc.sourcePath, source.path);
    assert.equal(doc.scope, entry.scope);
    const file = fs.readFileSync(`content/${entry.slug}.md`);
    assert.equal(createHash('sha256').update(file).digest('hex'), entry.contentSha256, source.path);
  }
});

test('all 443 unchanged source files and image assets match their SHA-256 hashes', () => {
  assert.equal(manifest.files.length, 443);
  for (const source of manifest.files) {
    const file = fs.readFileSync(`public/reference/${source.path}`);
    assert.equal(file.length, source.bytes, source.path);
    assert.equal(createHash('sha256').update(file).digest('hex'), source.sha256, source.path);
    assert.notEqual(file.subarray(0, 4).toString('hex'), '7f454c46');
  }
  assert.equal(manifest.excluded.length, 4);
});

test('full-text search finds legacy diagnostics, packages, and deep reference text', () => {
  const index = docs.map(doc => ({ ...doc, text: doc.content }));
  assert.ok(searchDocs(index, 'PARSE001').some(doc => doc.sourcePath === 'errors/PARSE001.html'));
  assert.ok(searchDocs(index, 'gravity_simulation').some(doc => doc.sourcePath?.includes('gravity_simulation')));
  assert.ok(searchDocs(index, 'secret_app.mzb').length > 0);
  assert.ok(searchDocs(index, '1 MiB').some(doc => doc.scope === 'native-3.11'));
  assert.deepEqual(searchDocs(index, 'thereisnosuchpagezzzz'), []);
});

test('page navigation contains metadata, not every full document body', () => {
  for (const doc of getNavigation()) {
    assert.equal('content' in doc, false);
    assert.equal('allHeadings' in doc, false);
  }
});

test('unknown pages cannot resolve filesystem paths', () => {
  assert.equal(getDoc('../package'), undefined);
  assert.equal(getDoc('missing'), undefined);
});

test('the archive and compiled executables are excluded; historical HTML is sandboxed', () => {
  assert.ok(fs.readFileSync('.gitignore', 'utf8').includes('.repo-backup/'));
  assert.equal(fs.existsSync('public/.repo-backup'), false);
  assert.ok(fs.readFileSync('netlify.toml', 'utf8').includes('publish = "out"'));
  assert.ok(fs.readFileSync('netlify.toml', 'utf8').includes('sandbox; default-src'));
  assert.ok(manifest.excluded.every(file => !fs.existsSync(`public/reference/${file.path}`)));
});

test('the full Markdown bundle includes every complete article body exactly once', () => {
  const complete = completeMarkdown(docs);
  for (const doc of docs) {
    const start = `<!-- mozhi-doc:${doc.slug}:start -->\n`;
    const end = `\n<!-- mozhi-doc:${doc.slug}:end -->`;
    assert.equal(complete.split(start).length, 2, doc.slug);
    const chapter = complete.split(start)[1].split(end)[0];
    assert.equal(chapter, markdownDocument(doc), doc.slug);
    assert.ok(chapter.endsWith(doc.content), doc.slug);
    if (doc.imported) {
      assert.ok(chapter.includes(doc.sourcePath), doc.slug);
      assert.ok(chapter.includes(doc.scope === 'native-3.11' ? 'Recorded native 3.11.0' : 'Historical documentation'), doc.slug);
    }
  }
});

test('each Markdown download has an accurate filename, size, and checksum', () => {
  for (const doc of docs) {
    const text = markdownDocument(doc);
    const meta = markdownMetadata(doc);
    assert.equal(meta.markdown, `/markdown/${doc.slug}.md`);
    assert.equal(meta.bytes, Buffer.byteLength(text));
    assert.equal(meta.sha256, createHash('sha256').update(text).digest('hex'));
  }
});
