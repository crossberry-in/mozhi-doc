import Link from 'next/link';
import { families, specific } from '../../lib/error-codes.mjs';

export const metadata = { title: 'Error codes', description: 'Every Mozhi diagnostic code, what it means and how to fix it.' };

export default function Errors() {
  return (
    <article className="doc-article">
      <div className="article-title">
        <span className="eyebrow">ERROR INTELLIGENCE</span>
        <h1>Error codes<span className="title-period">.</span></h1>
        <p className="article-description">Every diagnostic Mozhi emits carries a stable code, a position, a cause and a suggested fix. This page lists the unified families and every registered code.</p>
      </div>
      <div className="markdown">
        <section>
          <h2>Unified families</h2>
          <p>Each diagnostic maps to one unified family code. Run <code>mz explain &lt;CODE&gt;</code> locally for the full knowledge-base entry.</p>
          <div className="start-cards">
            {families.map(f => (
              <Link className="start-card" key={f.code} href={`/errors/${f.code}/`}>
                <h3>{f.code} ↗</h3>
                <p>{f.title}</p>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>All registered codes</h2>
          <p>Every specific code has its own page — the same pages the <code>docs:</code> line in a diagnostic links to.</p>
          <div className="table-wrap"><table>
            <thead><tr><th>Code</th><th>Title</th><th>Family</th></tr></thead>
            <tbody>
              {families.flatMap(f => (f.members.length ? f.members : [f.code]).map(m => (
                <tr key={m}>
                  <td><Link href={`/errors/${m}/`}><code>{m}</code></Link></td>
                  <td>{specific[m] || f.title}</td>
                  <td>{f.code}</td>
                </tr>
              ))).flat()}
            </tbody>
          </table></div>
        </section>
        <section>
          <h2>How codes work</h2>
          <ul>
            <li>Codes are stable public API: a code never changes meaning.</li>
            <li>The registry is append-only — new codes can be added without breaking anything.</li>
            <li>Every diagnostic in <code>--json</code> mode carries <code>code</code> (specific) and <code>unifiedCode</code> (family).</li>
            <li>History: <code>mz errors</code>, <code>mz errors --last | --history | --json | --clear</code>.</li>
          </ul>
        </section>
      </div>
    </article>
  );
}
