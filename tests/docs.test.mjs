import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getDocs, getDoc, headingId, sections } from '../lib/docs.mjs';

test('documentation metadata is complete and consistently ordered', () => {
  const docs = getDocs();
  assert.equal(docs.length, 9);
  assert.equal(docs[0].slug, 'introduction');
  assert.equal(docs[0].href, '/');
  assert.equal(new Set(docs.map(d => d.slug)).size, docs.length);
  assert.equal(new Set(docs.map(d => d.order)).size, docs.length);
  for (const doc of docs) {
    assert.ok(doc.title && doc.description && doc.icon && doc.content.trim());
    assert.ok(sections.includes(doc.section));
    assert.ok(doc.headings.length > 0);
    assert.equal(new Set(doc.headings.map(h => h.id)).size, doc.headings.length);
  }
});

test('headings produce predictable URL fragments', () => {
  assert.equal(headingId('A note on versions'), 'a-note-on-versions');
  assert.equal(headingId('Variables & `values`'), 'variables-values');
});

test('all internal documentation links resolve', () => {
  const docs = getDocs();
  const hrefs = new Set(docs.map(d => d.href));
  for (const doc of docs) {
    for (const [, href] of doc.content.matchAll(/\]\((\/[^)]+)\)/g)) {
      assert.ok(hrefs.has(href), `${doc.slug}: unknown link ${href}`);
    }
  }
});

test('unknown pages are not resolved from filesystem paths', () => {
  assert.equal(getDoc('../package'), undefined);
  assert.equal(getDoc('missing'), undefined);
});

test('production source cannot accidentally include the old backup', () => {
  assert.ok(fs.readFileSync('.gitignore', 'utf8').includes('.repo-backup/'));
  assert.equal(fs.existsSync('public/.repo-backup'), false);
  assert.ok(fs.readFileSync('netlify.toml', 'utf8').includes('publish = "out"'));
});
