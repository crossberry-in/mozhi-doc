'use client';
import { useState } from 'react';
import { Check, Copy, Terminal, Code2 } from 'lucide-react';

function Highlight({ code, language }) {
  if (!['mozhi', 'bash', 'sh'].includes(language)) return code;
  const pattern = /("(?:[^"\\]|\\.)*"|'[^']*'|#[^\n]*|\b(?:let|fn|return|if|else|true|false|echo|mz|mozhi|npm|cat)\b|\b\d+(?:\.\d+)?\b)/g;
  return code.split(pattern).map((part, i) => {
    let type = '';
    if (/^#/.test(part)) type = 'comment';
    else if (/^["']/.test(part)) type = 'string';
    else if (/^\d/.test(part)) type = 'number';
    else if (/^(echo|mz|mozhi|npm|cat)$/.test(part)) type = 'function';
    else if (/^(let|fn|return|if|else|true|false)$/.test(part)) type = 'keyword';
    return type ? <span key={i} className={`token-${type}`}>{part}</span> : part;
  });
}
export default function CodeBlock({ children, className = '' }) {
  const language = className.replace('language-', '') || 'text';
  const code = String(children).replace(/\n$/, '');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(code); setCopied(true); setError(false); setTimeout(() => setCopied(false), 2000); } catch { setError(true); } }
  return <div className="code-block"><div className="code-header"><span>{['bash', 'sh'].includes(language) ? <Terminal size={14} /> : <Code2 size={14} />}{language === 'mozhi' ? 'hello.mz' : language === 'bash' ? 'Terminal' : language}</span><button onClick={copy} className="copy-button" aria-label={copied ? 'Copied code' : 'Copy code'}>{copied ? <Check size={14} /> : <Copy size={14} />}</button></div><pre><code><Highlight code={code} language={language} /></code></pre><span className="sr-only" role="status">{copied ? 'Code copied to clipboard' : error ? 'Could not copy. Select and copy the code manually.' : ''}</span></div>;
}
