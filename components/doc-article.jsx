import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowRight, ArrowLeft, ArrowUpRight, BookOpen, Download, Zap, Code2, Terminal, Info, Sparkles } from 'lucide-react';
import CodeBlock from './code-block';
import PageActions from './page-actions';
import Feedback from './feedback';
import { headingId } from '../lib/docs.mjs';

const GH_PAGES_BASE = process.env.GITHUB_PAGES === 'true' ? '/mozhi-doc' : '';

function plainText(node) { if (typeof node === 'string' || typeof node === 'number') return String(node); if (Array.isArray(node)) return node.map(plainText).join(''); return node?.props ? plainText(node.props.children) : ''; }
function Markdown({ content }) { return <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
  h2: ({ children }) => <h2 id={headingId(plainText(children))}><a href={`#${headingId(plainText(children))}`}>{children}<span className="heading-hash">#</span></a></h2>,
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, node }) => className || node?.position?.start.line !== node?.position?.end.line ? <CodeBlock className={className}>{children}</CodeBlock> : <code>{children}</code>,
  a: ({ href, children }) => href?.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href} {...(href?.startsWith('https://') ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>,
  img: ({ src, alt }) => src?.startsWith('/images/') ? <figure className="doc-figure"><img src={`${GH_PAGES_BASE}${src}`} alt={alt} loading="lazy" /><figcaption>{alt}</figcaption></figure> : <img src={src} alt={alt} />,
  table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
}}>{content}</ReactMarkdown>; }

function StartCards() { return <div className="start-cards"><Link href="/docs/installation/" className="start-card"><span className="card-icon"><Download size={20} /></span><h3>Install Mozhi <ArrowUpRight size={16} /></h3><p>Choose your platform and get ready to write your first line.</p><span className="card-cta">Get set up <ArrowRight size={14} /></span></Link><Link href="/docs/quick-start/" className="start-card"><span className="card-icon"><Zap size={20} /></span><h3>Take the quick start <ArrowUpRight size={16} /></h3><p>Learn the basics with a small program you can make your own.</p><span className="card-cta">Start building <ArrowRight size={14} /></span></Link></div>; }
function Introduction({ doc }) {
  const parts = doc.content.split(/(?=^## )/m);
  return <>
    <Markdown content={parts[0]} />
    <div className="welcome-note"><span className="welcome-note-icon"><Sparkles size={17} /></span><p><strong>New here? You’re in good company.</strong><br />You don’t need to know everything. Just bring your curiosity.</p></div>
    {parts.slice(1).map((part, i) => <div key={i}><Markdown content={part} />{part.startsWith('## Meet Mozhi') && <div className="feature-strip"><span><Code2 size={16} />Readable by design</span><span><Terminal size={16} />Native at heart</span><span><BookOpen size={16} />Made for learning</span></div>}{part.startsWith('## Find your path') && <StartCards />}</div>)}
    <div className="version-note"><Info size={17} /><p><strong>Latest documented release: 3.16.0.</strong> The detailed native feature notes still describe the verified experimental 3.11.0 baseline; check release notes for later changes. <Link href="/docs/roadmap/">Explore the roadmap <ArrowRight size={12} /></Link></p></div>
  </>;
}
export default function DocArticle({ doc, previous, next }) {
  return <article className="doc-article">
    <div className="article-topline"><div className="breadcrumb"><span>{doc.section}</span><span className="breadcrumb-slash">/</span><span>{doc.title}</span></div><PageActions title={doc.title} content={`# ${doc.title}\n\n${doc.content}`} /></div>
    <div className="article-title"><span className="eyebrow">THE MOZHI DOCUMENTATION</span><h1>{doc.title}<span className="title-period">.</span></h1><p className="article-description">{doc.description}</p></div>
    <div className="markdown">{doc.slug === 'introduction' ? <Introduction doc={doc} /> : <Markdown content={doc.content} />}</div>
    <Feedback slug={doc.slug} />
    <nav className="page-pagination" aria-label="Adjacent documentation pages">{previous ? <Link href={previous.href} className="pager previous"><span><ArrowLeft size={13} />Previous</span><strong>{previous.title}</strong></Link> : <div />}{next && <Link href={next.href} className="pager next"><span>Up next<ArrowRight size={13} /></span><strong>{next.title}</strong></Link>}</nav>
  </article>;
}
