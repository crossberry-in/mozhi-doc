import { notFound } from 'next/navigation';
import DocArticle from '../../../components/doc-article';
import { getDocs, getDoc } from '../../../lib/docs.mjs';
export const dynamicParams = false;
export function generateStaticParams() { return getDocs().map(doc => ({ slug: doc.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const doc = getDoc(slug); return doc ? { title: doc.title, description: doc.description } : {}; }
export default async function DocPage({ params }) { const { slug } = await params; const docs = getDocs(); const index = docs.findIndex(d => d.slug === slug); if (index === -1) notFound(); return <DocArticle doc={docs[index]} previous={docs[index - 1]} next={docs[index + 1]} />; }
