import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const sections = ['Getting started', 'Language', 'Development', 'Resources'];
export function headingId(text) {
  return text.toLowerCase().replace(/[`*_]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export function getDocs() {
  return fs.readdirSync(path.join(process.cwd(), 'content'))
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const { data, content } = matter(fs.readFileSync(path.join(process.cwd(), 'content', file), 'utf8'));
      const slug = file.replace(/\.md$/, '');
      const headings = [...content.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: headingId(title) }));
      return { ...data, slug, content, headings, href: slug === 'introduction' ? '/' : `/docs/${slug}/` };
    }).sort((a, b) => a.order - b.order);
}
export function getDoc(slug) { return getDocs().find(doc => doc.slug === slug); }
