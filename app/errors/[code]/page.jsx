import Link from 'next/link';
import { notFound } from 'next/navigation';
import { families } from '../../../lib/error-codes.mjs';

export const dynamicParams = false;
export function generateStaticParams() {
  return families.map(f => ({ code: f.code }));
}

export async function generateMetadata({ params }) {
  const { code } = await params;
  const f = families.find(x => x.code === code);
  return f ? { title: `${f.code} — ${f.title}`, description: f.cause } : {};
}

export default async function ErrorCodePage({ params }) {
  const { code } = await params;
  const f = families.find(x => x.code === code);
  if (!f) notFound();
  return (
    <article className="doc-article">
      <div className="article-title">
        <span className="eyebrow">{f.family.toUpperCase()} FAMILY</span>
        <h1>{f.code}<span className="title-period">.</span></h1>
        <p className="article-description">{f.title}</p>
      </div>
      <div className="markdown">
        <section>
          <h2>Cause</h2>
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
        <section>
          <h2>Applies to</h2>
          {f.members.length ? (
            <ul>{f.members.map(m => <li key={m}><code>{m}</code></li>)}</ul>
          ) : (
            <p><code>{f.code}</code> is emitted directly.</p>
          )}
        </section>
        <section>
          <h2>See also</h2>
          <p><Link href="/errors/">All error codes</Link> · run <code>mz explain {f.code}</code> in your terminal.</p>
        </section>
      </div>
    </article>
  );
}
