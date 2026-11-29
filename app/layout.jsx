import './globals.css';
import DocsShell from '../components/docs-shell';
import { getNavigation, sections } from '../lib/docs.mjs';

export const metadata = {
  title: { default: 'Introduction · Mozhi Docs', template: '%s · Mozhi Docs' },
  description: 'A small language. A world of possibilities. Explore Mozhi with clear guides, practical examples, and the experimental native toolchain roadmap.',
  icons: { icon: '/icon.svg' },
};
export default function RootLayout({ children }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('mozhi-theme')||'dark'}catch{}` }} /></head><body><DocsShell docs={getNavigation()} sections={sections}>{children}</DocsShell></body></html>;
}
