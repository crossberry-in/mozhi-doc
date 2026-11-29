import Link from 'next/link';
export default function NotFound() { return <article className="doc-article not-found"><span className="eyebrow">A SMALL DETOUR</span><h1>Page not found<span className="title-period">.</span></h1><p>This page may have moved. Let’s get you back to familiar ground.</p><Link href="/" className="back-home">Back to the introduction →</Link></article>; }
