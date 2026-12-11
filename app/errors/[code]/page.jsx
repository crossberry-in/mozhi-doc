import Link from 'next/link';
import { notFound } from 'next/navigation';
import { families, specific, resolveCode } from '../../../lib/error-codes.mjs';

// Every family code and every specific member code gets a static page —
// the CLI's docs: links carry the specific code (e.g. /errors/PKG012).
export const dynamicParams = false;
export function generateStaticParams() {
  const familyCodes = families.map(f => ({ code: f.code }));
  const memberCodes = Object.keys(specific).map(code => ({ code }));
  return [...familyCodes, ...memberCodes];
}

export async function generateMetadata({ params }) {
  const { code } = await params;
  const r = resolveCode(code);
  return r ? { title: `${code.toUpperCase()} — ${r.title}`, description: r.detail ? r.detail.meaning : r.family.cause } : {};
}

export default async function ErrorCodePage({ params }) {
  const { code } = await params;
  const r = resolveCode(code);
  if (!r) notFound();
  const f = r.family;
  const isMember = Boolean(r.specificCode);
  return (
    <article className="doc-article">
      <div className="article-title">
        <span className="eyebrow">{f.family.toUpperCase()} FAMILY{isMember ? ` · ${r.specificCode}` : ''}</span>
        <h1>{isMember ? r.specificCode : f.code}<span className="title-period">.</span></h1>
        <p className="article-description">{r.title}</p>
      </div>
      <div className="markdown">
        {isMember && r.detail && (
          <section>
            <h2>Why it happens</h2>
            <p>{r.detail.meaning}</p>
          </section>
        )}
        {isMember && r.detail?.fixes?.length > 0 && (
          <section>
            <h2>What to do</h2>
            <ul>{r.detail.fixes.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </section>
        )}
        <section>
          <h2>{isMember ? `Family ${f.code} — ${f.title}` : 'Cause'}</h2>
          <p>{f.cause}</p>
        </section>
        <section>
          <h2>Suggestion</h2>
          <p>{f.suggestion}</p>
        </section>
        {f.fix && (
          <section>
            <h2>Fix</h2>
            <p><code>{f.fix}</code></p>
          </section>
        )}
        {!isMember && (
          <section>
            <h2>Applies to</h2>
            {f.members.length ? (
              <ul>{f.members.map(m => <li key={m}><Link href={`/errors/${m}/`}><code>{m}</code></Link> — {specific[m] || m}</li>)}</ul>
            ) : (
              <p><code>{f.code}</code> is emitted directly.</p>
            )}
          </section>
        )}
        <section>
          <h2>See also</h2>
          <p><Link href="/errors/">All error codes</Link> · run <code>mz explain {isMember ? r.specificCode : f.code}</code> in your terminal.</p>
        </section>
      </div>
    </article>
  );
}
