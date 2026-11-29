import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowRight, ArrowLeft, ArrowUpRight, BookOpen, Download, Zap, Code2, Terminal, Info, Sparkles } from 'lucide-react';
import CodeBlock from './code-block';
import PageActions from './page-actions';
import Feedback from './feedback';
import GithubSlugger from 'github-slugger';
import { markdownDocument, markdownPath, completeMarkdownPath } from '../lib/markdown-export.mjs';

function plainText(node) { if (typeof node === 'string' || typeof node === 'number') return String(node); if (Array.isArray(node)) return node.map(plainText).join(''); return node?.props ? plainText(node.props.children) : ''; }
function Markdown({ content, aliases = {} }) {
  const slugger = new GithubSlugger();
  function heading(level, { children }) {
    const id = slugger.slug(plainText(children));
    const Tag = `h${Math.max(2, level)}`;
    return <Tag id={id}>{aliases[id]?.map(alias => <span className="anchor-alias" id={alias} key={alias} />)}{level <= 2 ? <a href={`#${id}`}>{children}<span className="heading-hash">#</span></a> : children}</Tag>;
  }
  return <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
  h1: props => heading(1, props), h2: props => heading(2, props),
  h3: props => heading(3, props), h4: props => heading(4, props),
  h5: props => heading(5, props), h6: props => heading(6, props),
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children, node }) => className || node?.position?.start.line !== node?.position?.end.line ? <CodeBlock className={className}>{children}</CodeBlock> : <code>{children}</code>,
  a: ({ href, children }) => (href === '/' || href?.startsWith('/docs/')) ? <Link href={href}>{children}</Link> : <a href={href} {...(href === completeMarkdownPath || (href?.startsWith('/markdown/') && href.endsWith('.md')) ? { download: true } : {})} {...(href?.startsWith('https://') ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>,
  table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
}}>{content}</ReactMarkdown>; }

function StartCards() { return <div className="start-cards"><Link href="/docs/installation/" className="start-card"><span className="card-icon"><Download size={20} /></span><h3>Install Mozhi <ArrowUpRight size={16} /></h3><p>Choose your platform and get ready to write your first line.</p><span className="card-cta">Get set up <ArrowRight size={14} /></span></Link><Link href="/docs/quick-start/" className="start-card"><span className="card-icon"><Zap size={20} /></span><h3>Take the quick start <ArrowUpRight size={16} /></h3><p>Learn the basics with a small program you can make your own.</p><span className="card-cta">Start building <ArrowRight size={14} /></span></Link></div>; }
function Introduction({ doc }) {
  const parts = doc.content.split(/(?=^## )/m);
  return <>
    <Markdown content={parts[0]} />
    <div className="welcome-note"><span className="welcome-note-icon"><Sparkles size={17} /></span><p><strong>New here? You’re in good company.</strong><br />You don’t need to know everything. Just bring your curiosity.</p></div>
    {parts.slice(1).map((part, i) => <div key={i}><Markdown content={part} />{part.startsWith('## Meet Mozhi') && <div className="feature-strip"><span><Code2 size={16} />Readable by design</span><span><Terminal size={16} />Native at heart</span><span><BookOpen size={16} />Made for learning</span></div>}{part.startsWith('## Find your path') && <StartCards />}</div>)}
    <div className="version-note"><Info size={17} /><p><strong>Experimental, not everything.</strong> Native 3.11.0 is a focused starting point. <Link href="/docs/roadmap/">Explore the current scope <ArrowRight size={12} /></Link></p></div>
  </>;
}
export default function DocArticle({ doc, previous, next }) {
  return <article className="doc-article">
    <div className="article-topline"><div className="breadcrumb"><span>{doc.section}</span><span className="breadcrumb-slash">/</span><span>{doc.title}</span></div><div className="article-actions"><a className="download-markdown" href={markdownPath(doc.slug)} download><Download size={13} /><span>Markdown</span></a><PageActions title={doc.title} content={markdownDocument(doc)} /></div></div>
    <div className="article-title"><span className="eyebrow">THE MOZHI DOCUMENTATION</span><h1>{doc.title}<span className="title-period">.</span></h1><p className="article-description">{doc.description}</p></div>
    {doc.imported && <div className={`source-banner ${doc.scope === 'native-3.11' ? 'native-source' : ''}`}><Info size={18} /><div><strong>{doc.scope === 'native-3.11' ? 'Recorded native 3.11.0 documentation' : 'Historical documentation · release-specific'}</strong><p>{doc.scope === 'native-3.11' ? 'Full roadmap text from the saved snapshot. Plans are not implemented features.' : 'Preserved from the previous documentation. Syntax, commands, versions, URLs, and runtime features may be outdated; they are not promises of native 3.11.0 support.'}</p><a href={`/reference/${doc.sourcePath}`} download>Download the unchanged original <ArrowUpRight size={12} /></a><span className="source-filename">{doc.sourcePath}</span></div></div>}
    <div className="markdown">{doc.slug === 'introduction' ? <Introduction doc={doc} /> : <Markdown content={doc.content} aliases={doc.aliases} />}</div>
    <Feedback slug={doc.slug} />
    <nav className="page-pagination" aria-label="Adjacent documentation pages">{previous ? <Link href={previous.href} className="pager previous"><span><ArrowLeft size={13} />Previous</span><strong>{previous.title}</strong></Link> : <div />}{next && <Link href={next.href} className="pager next"><span>Up next<ArrowRight size={13} /></span><strong>{next.title}</strong></Link>}</nav>
  </article>;
}
