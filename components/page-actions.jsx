'use client';
import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
export default function PageActions({ content }) {
 const [copied, setCopied] = useState(false);
 const [failed, setFailed] = useState(false);
 async function copy() { try { await navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setFailed(true); } }
 return <><button className="copy-page" onClick={copy}>{copied ? <Check size={13} /> : <Copy size={13} />}<span>{copied ? 'Copied!' : 'Copy page'}</span></button><span className="sr-only" role="status">{failed ? 'Clipboard unavailable. Please select and copy the page text.' : copied ? 'Markdown copied' : ''}</span></>;
}
