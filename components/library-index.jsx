'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';

export default function LibraryIndex({ docs, sections }) {
  const [query, setQuery] = useState('');
  const [section, setSection] = useState('all');
  const filtered = docs.filter(doc => (section === 'all' || doc.section === section) && `${doc.title} ${doc.description} ${doc.sourcePath || ''}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="library-filter"><Search size={17} aria-hidden="true" /><input value={query} onChange={e => setQuery(e.target.value)} aria-label="Filter documentation library" placeholder="Find a guide, package, error code…" /><select aria-label="Documentation category" value={section} onChange={e => setSection(e.target.value)}><option value="all">All categories</option>{sections.map(s => <option key={s}>{s}</option>)}</select></div>
    <p className="library-badge" role="status">Showing {filtered.length} of {docs.length} pages. Use the sidebar search for full-text search.</p>
    {sections.map(s => {
      const list = filtered.filter(d => d.section === s);
      return list.length ? <section key={s} className="library-group"><h2>{s}<small>{list.length} pages</small></h2><div className="start-cards">{list.map(d => <div className="start-card" key={d.slug}><Link prefetch={false} className="library-read-link" href={d.href}><h3>{d.title}<ArrowUpRight size={14} /></h3><span className="library-badge">{d.imported ? d.scope === 'native-3.11' ? 'Recorded native 3.11.0 scope' : 'Historical · release-specific' : 'Getting oriented'}</span><p>{d.description}</p>{d.sourcePath && <p className="library-source">{d.sourcePath}</p>}</Link><a className="library-markdown-link" href={`/markdown/${d.slug}.md`} download>Download Markdown ↓</a></div>)}</div></section> : null;
    })}
    {!filtered.length && <p className="library-empty">No pages found. Try a different title, path, or category.</p>}
  </>;
}
