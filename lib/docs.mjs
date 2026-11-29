import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import { toString } from 'mdast-util-to-string';

export const sections = [
  'Getting started', 'Language', 'Development', 'Resources',
  'Native 3.11 reference', 'Language reference', 'Build, web & apps',
  'Developer handbook', 'User handbook', 'Package library',
  'Examples & templates', 'Error reference', 'Legacy guides & tooling', 'Archived web pages',
];

export function headingId(text) {
  return text.toLowerCase().replace(/[`*_]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getHeadings(content) {
  const slugger = new GithubSlugger();
  const headings = [];
  const tree = unified().use(remarkParse).use(remarkGfm).parse(content);
  function visit(node) {
    if (node.type === 'heading') {
      const title = toString(node);
      headings.push({ title, id: slugger.slug(title), level: node.depth });
    }
    node.children?.forEach(visit);
  }
  visit(tree);
  return headings;
}

let cache;
export function getDocs() {
  if (process.env.NODE_ENV === 'production' && cache) return cache;
  const docs = fs.readdirSync(path.join(process.cwd(), 'content'))
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const { data, content } = matter(fs.readFileSync(path.join(process.cwd(), 'content', file), 'utf8'));
      const slug = file.replace(/\.md$/, '');
      const allHeadings = getHeadings(content);
      const headings = allHeadings.filter(heading => heading.level === 2);
      const aliases = {};
      const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '');
      const ids = new Set(allHeadings.map(h => h.id));
      for (const [alias, title] of Object.entries(data.anchorTitles || {})) {
        const heading = allHeadings.find(h => normalize(h.title) === normalize(title));
        if (heading && !ids.has(alias)) {
          (aliases[heading.id] ||= []).push(alias);
          ids.add(alias);
        }
      }
      return { ...data, slug, content, headings, allHeadings, aliases, href: slug === 'introduction' ? '/' : `/docs/${slug}/` };
    }).sort((a, b) => a.order - b.order);
  cache = docs;
  return docs;
}
export function getDoc(slug) { return getDocs().find(doc => doc.slug === slug); }
export function getNavigation() {
  return getDocs().map(({ content, allHeadings, anchorTitles, aliases, ...metadata }) => metadata);
}
