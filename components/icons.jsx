import { BookOpen, Download, Zap, Variable, Code2, Terminal, GitBranch, Route, CircleHelp } from 'lucide-react';
const icons = { book: BookOpen, download: Download, zap: Zap, variable: Variable, code: Code2, terminal: Terminal, git: GitBranch, route: Route, help: CircleHelp };
export function DocIcon({ name, ...props }) { const Icon = icons[name] || BookOpen; return <Icon size={16} strokeWidth={1.7} {...props} />; }
export function Mark({ small = false }) { return <span className={`brand-mark ${small ? 'small' : ''}`} aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 23V12.5C6 9 11 9 11 12.5V23M11 14C11 10.5 16 10.5 16 14V23M21 10V23H27M20 10H27L20 23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>; }
