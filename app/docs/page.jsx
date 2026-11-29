import Link from 'next/link';
import { getDocs, sections } from '../../lib/docs.mjs';
export const metadata = { title: 'All documentation' };
export default function Docs() { const docs = getDocs(); return <article className="doc-article"><div className="article-title"><span className="eyebrow">FIND YOUR NEXT STEP</span><h1>Documentation<span className="title-period">.</span></h1><p className="article-description">Everything you need to find your way around Mozhi.</p></div><div className="markdown">{sections.map(section => <section key={section}><h2>{section}</h2><div className="start-cards">{docs.filter(d => d.section === section).map(d => <Link className="start-card" key={d.slug} href={d.href}><h3>{d.title} ↗</h3><p>{d.description}</p></Link>)}</div></section>)}</div></article>; }
