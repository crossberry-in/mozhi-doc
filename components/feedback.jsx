'use client';
import { useEffect, useState } from 'react';
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react';
export default function Feedback({ slug }) {
  const [vote, setVote] = useState(null);
  useEffect(() => { try { setVote(localStorage.getItem(`mozhi-feedback-${slug}`)); } catch {} }, [slug]);
  function choose(value) { setVote(value); try { localStorage.setItem(`mozhi-feedback-${slug}`, value); } catch {} }
  return <div className="feedback"><span>{vote ? <><Check size={14} /> {vote === 'yes' ? 'Glad this helped. Thanks for letting us know!' : 'Thanks. Tell us what we can improve.'}</> : 'Was this page helpful?'}</span><div>{vote === 'no' && <a href="https://github.com/crossberry-in/mozhi-doc/issues/new" target="_blank" rel="noreferrer">Share feedback ↗</a>}<button className={vote === 'yes' ? 'chosen' : ''} aria-label="This page was helpful" aria-pressed={vote === 'yes'} onClick={() => choose('yes')}><ThumbsUp size={14} /></button><button className={vote === 'no' ? 'chosen' : ''} aria-label="This page needs improvement" aria-pressed={vote === 'no'} onClick={() => choose('no')}><ThumbsDown size={14} /></button></div></div>;
}
