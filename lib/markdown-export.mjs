import { createHash } from 'node:crypto';

export const completeMarkdownPath = '/mozhi-complete-docs.md';
export const markdownIndexPath = '/markdown/index.json';
export function markdownPath(slug) { return `/markdown/${slug}.md`; }
export function markdownDocument(doc) {
  const context = doc.imported
    ? doc.scope === 'native-3.11'
      ? 'Recorded native 3.11.0 documentation. Plans are not implemented features.'
      : 'Historical documentation. Release-specific claims are not promises of native 3.11.0 support.'
    : 'Current documentation-site guide. See the roadmap for experimental native support.';
  const source = doc.sourcePath ? `\nOriginal source: [${doc.sourcePath}](/reference/${doc.sourcePath})\n` : '';
  return `# ${doc.title}\n\n> ${context}\n\nCategory: ${doc.section}\n\nRead online: [${doc.title}](${doc.href})\n${source}\n${doc.content}`;
}
export function completeMarkdown(docs) {
  const imported = docs.filter(doc => doc.imported);
  const toc = docs.map(doc => `- [${doc.title.replaceAll('[', '\\[').replaceAll(']', '\\]')}](${doc.href}) — ${doc.section}`).join('\n');
  const body = docs.map(doc => `<!-- mozhi-doc:${doc.slug}:start -->\n${markdownDocument(doc)}\n<!-- mozhi-doc:${doc.slug}:end -->`).join('\n\n---\n\n');
  return `# Complete Mozhi documentation\n\n${docs.length} complete pages, including ${imported.length} imported documents from the saved repository.\n\nThe backup's 60 Markdown and 98 HTML documents are included as Markdown below, without truncating their article bodies. Historical HTML has been converted to readable Markdown; unchanged source copies remain available under /reference/. Source code, supporting assets, and compiled executables are not represented as documentation chapters.\n\nHistorical interpreter features and experimental native 3.11.0 scope are different. Each chapter carries its own context. Original external URLs and commands may be outdated.\n\n## Contents\n\n${toc}\n\n---\n\n${body}`;
}
export function markdownMetadata(doc) {
  const markdown = markdownDocument(doc);
  return {
    slug: doc.slug, title: doc.title, section: doc.section, href: doc.href,
    markdown: markdownPath(doc.slug), sourcePath: doc.sourcePath || null,
    imported: Boolean(doc.imported), scope: doc.scope || 'guide',
    bytes: Buffer.byteLength(markdown), sha256: createHash('sha256').update(markdown).digest('hex'),
  };
}
