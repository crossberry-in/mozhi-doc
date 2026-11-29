export function searchDocs(docs, query, limit = 30) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return docs.slice(0, 12);
  return docs.map(doc => {
    const title = doc.title.toLowerCase();
    const description = doc.description.toLowerCase();
    const body = doc.text.toLowerCase();
    const haystack = `${title} ${description} ${body}`;
    if (!terms.every(term => haystack.includes(term))) return null;
    const score = terms.reduce((total, term) => total + (title.includes(term) ? 20 : 0) + (description.includes(term) ? 5 : 0) + (body.includes(term) ? 1 : 0), 0);
    return { ...doc, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, limit);
}
